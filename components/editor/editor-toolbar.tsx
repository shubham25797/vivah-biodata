"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Trash2,
  Undo2,
  Redo2,
  X,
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

interface EditorToolbarProps {
  overallProgress: { filled: number; total: number };
  canUndo: boolean;
  canRedo: boolean;
  lastSavedAt: number | null;
  showResumeBanner: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onLoadSample: () => void;
  onResetForm: () => void;
  onClearAllData: () => void;
  onDismissResumeBanner: () => void;
}

export function EditorToolbar({
  overallProgress,
  canUndo,
  canRedo,
  lastSavedAt,
  showResumeBanner,
  onUndo,
  onRedo,
  onLoadSample,
  onResetForm,
  onClearAllData,
  onDismissResumeBanner,
}: EditorToolbarProps) {
  const tUi = useTranslations("ui");
  const [confirmMode, setConfirmMode] = React.useState<
    null | "reset" | "clear"
  >(null);

  const savedTimeText = React.useMemo(() => {
    if (!lastSavedAt) return tUi("privateMode");
    try {
      return `${tUi("autosaved")} ${new Date(lastSavedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    } catch {
      return tUi("privateMode");
    }
  }, [lastSavedAt, tUi]);

  const pct =
    overallProgress.total > 0
      ? Math.round((overallProgress.filled / overallProgress.total) * 100)
      : 0;

  return (
    <div className="space-y-3">
      {/* Draft Resume Banner */}
      {showResumeBanner && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-gold-soft px-4 py-3 text-xs text-foreground shadow-sm"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald"
              aria-hidden="true"
            />
            <span>{tUi("autosaved")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-[36px] h-9 px-3 text-xs"
              onClick={() => setConfirmMode("clear")}
            >
              {tUi("reset")}
            </Button>
            <button
              type="button"
              onClick={onDismissResumeBanner}
              aria-label="Dismiss notice"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-background/70 hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-border/80 bg-card px-3.5 py-2.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={!canUndo}
            onClick={onUndo}
            aria-label={`${tUi("undo")} (Ctrl+Z)`}
            title={`${tUi("undo")} (Ctrl+Z)`}
            className="min-h-[40px] px-2.5 text-xs"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{tUi("undo")}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={!canRedo}
            onClick={onRedo}
            aria-label={`${tUi("redo")} (Ctrl+Y)`}
            title={`${tUi("redo")} (Ctrl+Y)`}
            className="min-h-[40px] px-2.5 text-xs"
          >
            <Redo2 className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{tUi("redo")}</span>
          </Button>

          <span
            className="ms-1 hidden items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-muted-foreground md:inline-flex"
            aria-live="polite"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald"
              aria-hidden="true"
            />
            {savedTimeText} • {overallProgress.filled}/{overallProgress.total} ({pct}%)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onLoadSample}
            className="min-h-[40px] px-3 text-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{tUi("fillSample")}</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setConfirmMode("reset")}
            className="min-h-[40px] px-2.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{tUi("reset")}</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setConfirmMode("clear")}
            className="min-h-[40px] px-2.5 text-xs text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">{tUi("clearAll")}</span>
          </Button>
        </div>
      </div>

      {/* Destructive Reset / Clear Confirmation Dialog */}
      <Dialog
        open={confirmMode !== null}
        onOpenChange={(open) => !open && setConfirmMode(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {confirmMode === "clear" ? tUi("clearAll") : tUi("reset")}?
            </DialogTitle>
            <DialogDescription>
              {confirmMode === "clear"
                ? "This will permanently delete your saved biodata draft from this browser and restore default settings."
                : "This will clear all entered fields and your uploaded photo so you can start fresh."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmMode(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="default"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (confirmMode === "clear") {
                  onClearAllData();
                } else {
                  onResetForm();
                }
                setConfirmMode(null);
              }}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              {confirmMode === "clear" ? tUi("clearAll") : tUi("reset")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
