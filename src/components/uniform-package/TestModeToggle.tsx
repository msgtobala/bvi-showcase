import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface TestModeToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
}

export function TestModeToggle({
  checked,
  onCheckedChange,
  className,
}: TestModeToggleProps) {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <Switch
        id="test-mode"
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
      <Label htmlFor="test-mode" className="cursor-pointer text-sm">
        Test Mode (no credit deduction)
      </Label>
    </div>
  );
}
