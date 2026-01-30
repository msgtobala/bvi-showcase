import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type Gender = "Male" | "Female" | "Other";

interface SubjectInputsProps {
  heightInCms: string;
  weightInKgs: string;
  gender: Gender | "";
  onHeightChange: (value: string) => void;
  onWeightChange: (value: string) => void;
  onGenderChange: (value: Gender) => void;
  heightError?: string;
  weightError?: string;
  genderError?: string;
  disabled?: boolean;
  className?: string;
}

export function SubjectInputs({
  heightInCms,
  weightInKgs,
  gender,
  onHeightChange,
  onWeightChange,
  onGenderChange,
  heightError,
  weightError,
  genderError,
  disabled,
  className,
}: SubjectInputsProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-3", className)}>
      <div className="space-y-2">
        <Label htmlFor="height">Height (cm) *</Label>
        <Input
          id="height"
          type="number"
          min={100}
          max={250}
          step={0.1}
          placeholder="e.g. 170"
          value={heightInCms}
          onChange={(e) => onHeightChange(e.target.value)}
          disabled={disabled}
          className={heightError ? "border-destructive" : ""}
        />
        {heightError && (
          <p className="text-sm text-destructive">{heightError}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="weight">Weight (kg) *</Label>
        <Input
          id="weight"
          type="number"
          min={30}
          max={300}
          step={0.1}
          placeholder="e.g. 70"
          value={weightInKgs}
          onChange={(e) => onWeightChange(e.target.value)}
          disabled={disabled}
          className={weightError ? "border-destructive" : ""}
        />
        {weightError && (
          <p className="text-sm text-destructive">{weightError}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="gender">Gender *</Label>
        <Select
          value={gender}
          onValueChange={(v) => onGenderChange(v as Gender)}
          disabled={disabled}
        >
          <SelectTrigger
            id="gender"
            className={genderError ? "border-destructive" : ""}
          >
            <SelectValue placeholder="Select gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Male">Male</SelectItem>
            <SelectItem value="Female">Female</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
        {genderError && (
          <p className="text-sm text-destructive">{genderError}</p>
        )}
      </div>
    </div>
  );
}
