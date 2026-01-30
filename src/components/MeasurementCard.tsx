import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  getMeasurementLabel,
  getMeasurementRows,
  formatMeasurementValue,
  type MeasurementRow,
} from "@/utils/measurementLabels";
import { Copy, Check } from "lucide-react";
import { useState, useCallback } from "react";
import { toast } from "sonner";

interface MeasurementCardProps {
  title: string;
  entries: [string, string][];
  isScanInfo?: boolean;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-green-600" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          Copy
        </>
      )}
    </button>
  );
}

function MeasurementRowDisplay({ row }: { row: MeasurementRow }) {
  if (row.type === "single") {
    const formatted = formatMeasurementValue(row.key, row.value);
    const isScanId = row.key === "scanID";
    return (
      <div className="flex items-center justify-between gap-4 border-b border-border/40 py-3 last:border-0">
        <dt className="text-sm text-muted-foreground">
          {getMeasurementLabel(row.key)}
        </dt>
        <dd className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span className={isScanId ? "font-mono text-xs" : ""}>{formatted}</span>
          {isScanId && <CopyButton text={row.value} />}
        </dd>
      </div>
    );
  }

  const formatVal = (v: string) =>
    v !== "—" && /^\d/.test(v) ? `${v} cm` : v;
  const leftFormatted = formatVal(row.left);
  const rightFormatted = formatVal(row.right);

  return (
    <div className="border-b border-border/40 py-3 last:border-0">
      <dt className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {row.label}
      </dt>
      <dd className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex justify-between rounded-md bg-muted/30 px-3 py-2">
          <span className="text-muted-foreground">Left</span>
          <span className="font-medium text-foreground">{leftFormatted}</span>
        </div>
        <div className="flex justify-between rounded-md bg-muted/30 px-3 py-2">
          <span className="text-muted-foreground">Right</span>
          <span className="font-medium text-foreground">{rightFormatted}</span>
        </div>
      </dd>
    </div>
  );
}

export function MeasurementCard({
  title,
  entries,
  isScanInfo = false,
}: MeasurementCardProps) {
  const rows = getMeasurementRows(entries);

  return (
    <Card className="rounded-xl border-border/50 shadow-md dark:shadow-black/20">
      <CardHeader className="pb-2">
        <h3 className="text-base font-semibold text-primary">{title}</h3>
      </CardHeader>
      <CardContent>
        <dl className={isScanInfo ? "space-y-0" : "space-y-0"}>
          {rows.map((row) =>
            row.type === "single" ? (
              <MeasurementRowDisplay key={row.key} row={row} />
            ) : (
              <MeasurementRowDisplay key={row.label} row={row} />
            )
          )}
        </dl>
      </CardContent>
    </Card>
  );
}
