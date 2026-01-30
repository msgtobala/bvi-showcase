import { useService } from "@/contexts/ServiceContext";
import { UniformPackageForm } from "@/components/uniform-package/UniformPackageForm";
import { ServiceSelector } from "@/components/layout/ServiceSelector";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BVI_SERVICES } from "@/config/services";
import { Label } from "@/components/ui/label";

export function ServicePage() {
  const { currentService } = useService();

  return (
    <>
      <div className="mb-6 flex items-center gap-3">
        <Label htmlFor="service-selector" className="text-sm font-medium text-muted-foreground">
          Select API Service
        </Label>
        <ServiceSelector id="service-selector" className="w-[220px]" />
      </div>

      {currentService === "uniform-package" ? (
        <UniformPackageForm />
      ) : (
        <ComingSoonCard currentService={currentService} />
      )}
    </>
  );
}

function ComingSoonCard({ currentService }: { currentService: string }) {
  const service = BVI_SERVICES.find((s) => s.id === currentService);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
          {service?.label ?? currentService}
        </CardTitle>
        <CardDescription className="leading-relaxed">
          This service is coming soon. Check back later or explore the Uniform
          Package in the meantime.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-dashed border-border/60 bg-muted/20 py-12 text-center text-muted-foreground">
          Coming soon
        </div>
      </CardContent>
    </Card>
  );
}

