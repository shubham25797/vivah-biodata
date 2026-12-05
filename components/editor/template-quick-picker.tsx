"use client";

import * as React from "react";
import { Check, Maximize2, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getTemplateById, TEMPLATES } from "@/templates/registry";
import type { TemplateStyleConfig } from "@/lib/schema";
import { cn } from "@/lib/utils";

interface TemplateQuickPickerProps {
  selectedTemplateId: string;
  style: TemplateStyleConfig;
  onSelectTemplate: (id: string) => void;
  onUpdateStyle: (patch: Partial<TemplateStyleConfig>) => void;
  onOpenStudio: () => void;
}

export function TemplateQuickPicker({
  selectedTemplateId,
  style,
  onSelectTemplate,
  onUpdateStyle,
  onOpenStudio,
}: TemplateQuickPickerProps) {
  // Always include the currently active template in the 4 quick-access slots
  const quickTemplates = React.useMemo(() => {
    const base = TEMPLATES.slice(0, 4);
    if (base.some((t) => t.id === selectedTemplateId)) {
      return base;
    }
    return [getTemplateById(selectedTemplateId), ...TEMPLATES.slice(0, 3)];
  }, [selectedTemplateId]);

  return (
    <section
      aria-label="Quick template selector"
      className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-heirloom space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-serif text-lg font-bold text-foreground">
            Active Template:{" "}
            <span className="text-primary">
              {getTemplateById(selectedTemplateId).name}
            </span>
          </h2>
          <p className="text-xs text-muted-foreground">
            Switch among 12 vector designs anytime — your data stays intact.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onOpenStudio}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>All 12 Templates &amp; Studio</span>
          </Button>
        </div>
      </div>

      {/* Quick 4 Template Pills */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {quickTemplates.map((tpl) => {
          const active = tpl.id === selectedTemplateId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelectTemplate(tpl.id)}
              aria-pressed={active}
              className={cn(
                "flex min-h-[68px] flex-col justify-between rounded-xl border p-3 text-left transition-all",
                active
                  ? "border-primary bg-primary/[0.06] ring-2 ring-primary/25"
                  : "border-border/80 bg-background hover:border-gold/60 hover:bg-surface/60"
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1">
                  {tpl.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-3 rounded-full border border-stone-400/40"
                      style={{ backgroundColor: hex }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                {active && (
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                )}
              </div>

              <p className="mt-2 truncate font-serif text-sm font-bold text-foreground">
                {tpl.name}
              </p>
            </button>
          );
        })}
      </div>

      {/* Fit to 1 page quick toggle */}
      <div className="flex items-center justify-between border-t border-border/60 pt-3">
        <span className="text-xs text-muted-foreground">
          Need different colors, fonts, or no-photo frame?{" "}
          <button
            type="button"
            onClick={onOpenStudio}
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            Open Design Studio
          </button>
        </span>

        <div className="flex items-center gap-2">
          <Maximize2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <Label
            htmlFor="quick-fit-switch"
            className="cursor-pointer text-xs font-semibold"
          >
            Fit 1 Page
          </Label>
          <Switch
            id="quick-fit-switch"
            checked={style.fitToOnePage}
            onCheckedChange={(checked) =>
              onUpdateStyle({ fitToOnePage: checked })
            }
          />
        </div>
      </div>
    </section>
  );
}
