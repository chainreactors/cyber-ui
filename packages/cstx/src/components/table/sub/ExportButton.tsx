import { Download, Loader2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@cyber/ui";
import { cn } from "../../../lib/cn";

export interface ExportButtonProps {
  compact?: boolean;
  onExport: (format: string) => void;
  formats?: string[];
  label?: string;
  formatLabels?: Record<string, string>;
  busy?: boolean;
  busyLabel?: string;
}

const FORMAT_LABELS: Record<string, string> = {
  xlsx: "Export XLSX",
  csv: "Export CSV",
  report: "Generate Report",
};

export function ExportButton({ compact, onExport, formats = ["xlsx", "csv"], label = "Export", formatLabels = FORMAT_LABELS, busy = false, busyLabel = label }: ExportButtonProps) {
  const triggerClass = cn(
    "flex shrink-0 items-center gap-1.5 rounded-md border text-xs font-medium transition-colors",
    compact ? "h-7 px-2" : "h-8 px-2.5",
    "border-[var(--c-line,#e2e8f0)] text-[var(--c-muted,#475569)] hover:bg-[var(--c-surface-2,#f8fafc)]",
    "dark:border-[var(--c-line,#475569)] dark:text-[var(--c-muted,#94a3b8)] dark:hover:bg-[var(--c-surface-2,#1e293b)]",
    "data-[state=open]:bg-[var(--c-surface-2,#f1f5f9)]",
  );
  const icon = busy
    ? <Loader2 aria-hidden="true" className="h-3.5 w-3.5 motion-safe:animate-spin" />
    : <Download aria-hidden="true" className="h-3.5 w-3.5" />;

  if (formats.length === 1) {
    return (
      <button
        type="button"
        aria-busy={busy || undefined}
        aria-disabled={busy || undefined}
        onClick={() => { if (!busy) onExport(formats[0]); }}
        className={triggerClass}
      >
        {icon}
        {busy ? busyLabel : formatLabels[formats[0]] ?? FORMAT_LABELS[formats[0]] ?? label}
      </button>
    );
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        title={busy ? busyLabel : label}
        aria-label={busy ? busyLabel : label}
        aria-busy={busy || undefined}
        aria-disabled={busy || undefined}
        onPointerDown={(event) => { if (busy) event.preventDefault(); }}
        onKeyDown={(event) => { if (busy && ["Enter", " ", "ArrowDown"].includes(event.key)) event.preventDefault(); }}
        className={triggerClass}
      >
        {icon}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        collisionPadding={12}
        className="w-48 min-w-0 max-w-[var(--radix-dropdown-menu-content-available-width)] max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto rounded-lg border-[var(--c-line,#e2e8f0)] bg-[var(--c-raise,#fff)] shadow-lg dark:border-[var(--c-line,#334155)] dark:bg-[var(--c-raise,#0f172a)]"
      >
        {formats.map((format) => (
          <DropdownMenuItem
            key={format}
            onSelect={() => { if (!busy) onExport(format); }}
            className="cursor-pointer rounded px-2.5 text-xs text-[var(--c-fg,#334155)] focus:bg-[var(--c-surface-2,#f8fafc)] focus:text-[var(--c-fg,#334155)] dark:text-[var(--c-fg,#cbd5e1)] dark:focus:bg-[var(--c-surface-2,#1e293b)] dark:focus:text-[var(--c-fg,#cbd5e1)]"
          >
            {formatLabels[format] ?? FORMAT_LABELS[format] ?? format}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
