"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CustomField } from "@/lib/schema";
import { cn } from "@/lib/utils";

interface CustomFieldsManagerProps {
  sectionTitle: string;
  fields: CustomField[];
  onChange: (next: CustomField[]) => void;
}

export function CustomFieldsManager({
  sectionTitle,
  fields,
  onChange,
}: CustomFieldsManagerProps) {
  const handleAdd = () => {
    const newField: CustomField = {
      id: `cf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label: "",
      value: "",
      visible: true,
    };
    onChange([...fields, newField]);
  };

  const handleUpdate = (index: number, patch: Partial<CustomField>) => {
    const next = fields.map((item, idx) =>
      idx === index ? { ...item, ...patch } : item
    );
    onChange(next);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= fields.length) return;
    const next = [...fields];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  const handleDelete = (index: number) => {
    onChange(fields.filter((_, idx) => idx !== index));
  };

  return (
    <div className="mt-4 space-y-3 border-t border-border/70 pt-4">
      {fields.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Custom Fields ({fields.length})
          </p>
          {fields.map((field, idx) => (
            <div
              key={field.id}
              className={cn(
                "rounded-xl border border-gold/35 bg-surface/50 p-3 space-y-2.5",
                !field.visible && "opacity-65"
              )}
            >
              <div className="grid gap-2 sm:grid-cols-2">
                <Input
                  value={field.label}
                  onChange={(e) => handleUpdate(idx, { label: e.target.value })}
                  placeholder="Field label (e.g. Sub-Caste / Diet / Visa)"
                  aria-label={`Custom field ${idx + 1} label`}
                />
                <Input
                  value={field.value}
                  onChange={(e) => handleUpdate(idx, { value: e.target.value })}
                  placeholder="Value (e.g. Pure Vegetarian)"
                  aria-label={`Custom field ${idx + 1} value`}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label={`Move custom field ${field.label || idx + 1} up`}
                    className="h-9 min-h-[36px] px-2.5"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={idx === fields.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label={`Move custom field ${field.label || idx + 1} down`}
                    className="h-9 min-h-[36px] px-2.5"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      handleUpdate(idx, { visible: !field.visible })
                    }
                    className="h-9 min-h-[36px] px-2.5"
                    aria-label={
                      field.visible
                        ? "Hide custom field"
                        : "Show custom field"
                    }
                  >
                    {field.visible ? (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Shown</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hidden</span>
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(idx)}
                    aria-label={`Delete custom field ${field.label || idx + 1}`}
                    className="h-9 min-h-[36px] px-2.5 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleAdd}
        className="border-dashed border-gold/60 text-foreground hover:border-primary hover:text-primary"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add Custom Field to {sectionTitle}
      </Button>
    </div>
  );
}
