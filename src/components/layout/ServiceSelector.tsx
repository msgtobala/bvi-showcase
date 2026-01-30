import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useService } from "@/contexts/ServiceContext";
import { ENABLED_SERVICES } from "@/config/services";
import { cn } from "@/lib/utils";

interface ServiceSelectorProps {
  className?: string;
  id?: string;
}

export function ServiceSelector({ className, id }: ServiceSelectorProps) {
  const { currentService, setCurrentService } = useService();

  return (
    <Select value={currentService} onValueChange={setCurrentService}>
      <SelectTrigger
        id={id}
        className={cn("w-[200px]", className)}
        aria-label="Select API service"
      >
        <SelectValue placeholder="Select service" />
      </SelectTrigger>
      <SelectContent>
        {ENABLED_SERVICES.map((service) => (
          <SelectItem key={service.id} value={service.id}>
            {service.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
