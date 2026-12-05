"use client";

import * as React from "react";
import Cropper, { type Area } from "react-easy-crop";
import {
  Camera,
  Eye,
  EyeOff,
  RotateCw,
  Trash2,
  Upload,
  ZoomIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import type { PhotoShapeType } from "@/lib/schema";
import { cn } from "@/lib/utils";

interface PhotoManagerProps {
  dataUrl: string;
  visible: boolean;
  shape: PhotoShapeType;
  onChange: (next: {
    dataUrl: string;
    visible: boolean;
    shape: PhotoShapeType;
  }) => void;
}

const PHOTO_SHAPES: { id: PhotoShapeType; label: string }[] = [
  { id: "arch", label: "Arch" },
  { id: "rounded", label: "Rounded" },
  { id: "circle", label: "Circle" },
  { id: "square", label: "Classic Square" },
];

async function getCroppedImageDataUrl(
  imageSrc: string,
  pixelCrop: Area,
  rotation = 0
): Promise<string> {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.addEventListener("load", () => resolve(img));
    img.addEventListener("error", (err) => reject(err));
    img.src = imageSrc;
  });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  const rad = (rotation * Math.PI) / 180;
  const sin = Math.abs(Math.sin(rad));
  const cos = Math.abs(Math.cos(rad));
  const bBoxWidth = image.width * cos + image.height * sin;
  const bBoxHeight = image.width * sin + image.height * cos;

  canvas.width = bBoxWidth;
  canvas.height = bBoxHeight;

  ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
  ctx.rotate(rad);
  ctx.translate(-image.width / 2, -image.height / 2);
  ctx.drawImage(image, 0, 0);

  // Extract cropped region into high-DPI target canvas (max 600px wide)
  const outCanvas = document.createElement("canvas");
  const targetWidth = Math.min(600, Math.max(320, pixelCrop.width));
  const scaleRatio = targetWidth / pixelCrop.width;
  const targetHeight = Math.round(pixelCrop.height * scaleRatio);

  outCanvas.width = targetWidth;
  outCanvas.height = targetHeight;
  const outCtx = outCanvas.getContext("2d");
  if (!outCtx) throw new Error("Output canvas unavailable");

  outCtx.drawImage(
    canvas,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    targetWidth,
    targetHeight
  );

  return outCanvas.toDataURL("image/jpeg", 0.9);
}

export function PhotoManager({
  dataUrl,
  visible,
  shape,
  onChange,
}: PhotoManagerProps) {
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [rawImageSrc, setRawImageSrc] = React.useState<string | null>(null);
  const [cropOpen, setCropOpen] = React.useState(false);
  const [crop, setCrop] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(1);
  const [rotation, setRotation] = React.useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = React.useState<Area | null>(
    null
  );
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please choose a JPG, PNG, or WebP portrait image.");
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setErrorMsg("Photo must be under 12 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setRawImageSrc(reader.result);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setRotation(0);
        setCropOpen(true);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleApplyCrop = async () => {
    if (!rawImageSrc || !croppedAreaPixels) return;
    setSaving(true);
    try {
      const croppedUrl = await getCroppedImageDataUrl(
        rawImageSrc,
        croppedAreaPixels,
        rotation
      );
      onChange({ dataUrl: croppedUrl, visible: true, shape });
      setCropOpen(false);
    } catch {
      setErrorMsg("Could not crop image. Please try another photo.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border/80 bg-surface/50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Label className="text-sm font-semibold">Profile Portrait Photo</Label>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Use a clear, well-lit portrait photo. Stays 100% private in your browser.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange({ dataUrl, visible: !visible, shape })}
          aria-label={visible ? "Hide photo on biodata" : "Show photo on biodata"}
        >
          {visible ? (
            <>
              <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Photo Shown</span>
            </>
          ) : (
            <>
              <EyeOff className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span>Photo Hidden</span>
            </>
          )}
        </Button>
      </div>

      {visible && (
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* Thumbnail Preview */}
          <div className="flex h-28 w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gold/40 bg-background shadow-sm">
            {dataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={dataUrl}
                alt="Selected portrait preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center px-3 text-center text-muted-foreground">
                <Camera className="h-6 w-6 opacity-60" aria-hidden="true" />
                <span className="mt-1 text-[11px]">No photo yet</span>
              </div>
            )}
          </div>

          <div className="flex-1 space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
              className="sr-only"
              id="biodata-photo-upload"
            />

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant={dataUrl ? "outline" : "default"}
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                {dataUrl ? "Change Photo" : "Upload & Crop Photo"}
              </Button>

              {dataUrl && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setRawImageSrc(dataUrl);
                      setCrop({ x: 0, y: 0 });
                      setZoom(1);
                      setRotation(0);
                      setCropOpen(true);
                    }}
                  >
                    Adjust Crop
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onChange({ dataUrl: "", visible, shape })}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Remove
                  </Button>
                </>
              )}
            </div>

            {/* Frame Shape Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-muted-foreground">
                Frame Shape:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PHOTO_SHAPES.map((item) => {
                  const selected = shape === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChange({ dataUrl, visible, shape: item.id })}
                      className={cn(
                        "min-h-[36px] rounded-lg border px-3 text-xs font-medium transition-colors",
                        selected
                          ? "border-primary bg-primary/10 text-primary font-semibold"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {errorMsg && (
        <p role="alert" className="mt-2 text-xs font-medium text-destructive">
          {errorMsg}
        </p>
      )}

      {/* Interactive Crop Dialog */}
      <Dialog open={cropOpen} onOpenChange={setCropOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Crop Portrait Photo</DialogTitle>
            <DialogDescription>
              Drag to center the face and use the slider to zoom in cleanly.
            </DialogDescription>
          </DialogHeader>

          <div className="relative h-72 w-full overflow-hidden rounded-xl bg-stone-900">
            {rawImageSrc && (
              <Cropper
                image={rawImageSrc}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={shape === "circle" ? 1 : 3 / 4}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, areaPixels) => setCroppedAreaPixels(areaPixels)}
              />
            )}
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <ZoomIn
                className="h-4 w-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <Label htmlFor="crop-zoom-slider" className="w-12 text-xs">
                Zoom
              </Label>
              <Slider
                id="crop-zoom-slider"
                min={1}
                max={3}
                step={0.05}
                value={[zoom]}
                onValueChange={(vals) => setZoom(vals[0] ?? 1)}
                aria-label="Photo zoom"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setRotation((r) => (r + 90) % 360)}
                aria-label="Rotate photo 90 degrees"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                Rotate
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setCropOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleApplyCrop}
              disabled={saving}
            >
              {saving ? "Applying..." : "Apply Photo"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
