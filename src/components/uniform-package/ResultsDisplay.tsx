import { MeasurementCard } from "@/components/MeasurementCard";
import { getGroupedMeasurements } from "@/utils/measurementLabels";
import type { UniformPackageResponse } from "@/services/types";

interface ResultsDisplayProps {
  data: UniformPackageResponse;
}

export function ResultsDisplay({ data }: ResultsDisplayProps) {
  const groups = getGroupedMeasurements(data.results);

  if (groups.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-6 text-center text-muted-foreground">
        No measurement data to display.
      </div>
    );
  }

  const bodyShapeGroup = groups.find((g) => g.category === "bodyShape");
  const bodyShapeValue = bodyShapeGroup?.entries[0]?.[1];
  const measurementGroups = groups.filter(
    (g) => g.category !== "bodyShape" && g.category !== "scanInfo"
  );
  const scanInfoGroup = groups.find((g) => g.category === "scanInfo");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-foreground">
          Measurement Results
        </h2>
        {bodyShapeValue && (
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
            <span className="text-sm font-medium text-muted-foreground">
              Body Shape
            </span>
            <span className="text-base font-semibold text-primary">
              {bodyShapeValue}
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {measurementGroups.map(({ title, entries, category }) => (
          <MeasurementCard
            key={title}
            title={title}
            entries={entries}
            isScanInfo={category === "scanInfo"}
          />
        ))}
      </div>

      {scanInfoGroup && scanInfoGroup.entries.length > 0 && (
        <div className="mt-4">
          <MeasurementCard
            title={scanInfoGroup.title}
            entries={scanInfoGroup.entries}
            isScanInfo
          />
        </div>
      )}

      {groups.some((g) => g.category === "other") && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups
            .filter((g) => g.category === "other")
            .map(({ title, entries }) => (
              <MeasurementCard
                key={title}
                title={title}
                entries={entries}
              />
            ))}
        </div>
      )}
    </div>
  );
}
