"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface ToggleFieldRowProps {
  id: string;
  label: string;
  value: string;
  visible: boolean;
  placeholder?: string;
  hint?: string;
  error?: string;
  multiline?: boolean;
  suggestions?: string[];
  quickChip?: { label: string; value: string };
  onValueChange: (val: string) => void;
  onVisibilityChange: (visible: boolean) => void;
}

export function ToggleFieldRow({
  id,
  label,
  value,
  visible,
  placeholder,
  hint,
  error,
  multiline = false,
  suggestions,
  quickChip,
  onValueChange,
  onVisibilityChange,
}: ToggleFieldRowProps) {
  const listId = suggestions && suggestions.length > 0 ? `${id}-list` : undefined;

  return (
    <div
      className={cn(
        "rounded-xl border p-3 transition-colors",
        visible
          ? "border-border/70 bg-background/60"
          : "border-dashed border-border/60 bg-surface/40 opacity-75"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Label
          htmlFor={id}
          className={cn(
            "text-xs sm:text-sm font-semibold",
            !visible && "line-through text-muted-foreground"
          )}
        >
          {label}
        </Label>

        <div className="flex items-center gap-1.5">
          {visible && quickChip && value !== quickChip.value && (
            <button
              type="button"
              onClick={() => onValueChange(quickChip.value)}
              className="min-h-[32px] rounded-lg border border-gold/35 bg-gold-soft px-2.5 text-[11px] font-semibold text-gold-foreground transition-colors hover:border-gold"
            >
              + {quickChip.label}
            </button>
          )}

          <button
            type="button"
            onClick={() => onVisibilityChange(!visible)}
            aria-label={visible ? `Hide ${label}` : `Show ${label}`}
            aria-pressed={visible}
            className={cn(
              "inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium transition-colors",
              visible
                ? "text-muted-foreground hover:bg-surface hover:text-foreground"
                : "bg-surface text-primary font-semibold hover:bg-primary/10"
            )}
          >
            {visible ? (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Shown</span>
              </>
            ) : (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>Hidden — Show</span>
              </>
            )}
          </button>
        </div>
      </div>

      {visible && (
        <div className="mt-2">
          {multiline ? (
            <Textarea
              id={id}
              value={value}
              onChange={(e) => onValueChange(e.target.value)}
              placeholder={placeholder}
              aria-invalid={Boolean(error)}
              aria-describedby={
                error ? `${id}-error` : hint ? `${id}-hint` : undefined
              }
            />
          ) : (
            <>
              <Input
                id={id}
                list={listId}
                value={value}
                onChange={(e) => onValueChange(e.target.value)}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error ? `${id}-error` : hint ? `${id}-hint` : undefined
                }
              />
              {listId && suggestions && (
                <datalist id={listId}>
                  {suggestions.map((opt) => (
                    <option key={opt} value={opt} />
                  ))}
                </datalist>
              )}
            </>
          )}

          {error ? (
            <p
              id={`${id}-error`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {error}
            </p>
          ) : hint ? (
            <p id={`${id}-hint`} className="mt-1 text-xs text-muted-foreground">
              {hint}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
