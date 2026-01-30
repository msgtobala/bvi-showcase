import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageUpload } from "./ImageUpload";
import { SubjectInputs } from "./SubjectInputs";
import { TestModeToggle } from "./TestModeToggle";
import { ResultsDisplay } from "./ResultsDisplay";
import { useUniformPackage } from "@/hooks/useUniformPackage";
import type { UniformPackageRequest } from "@/services/types";
import type { Gender } from "./SubjectInputs";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export function UniformPackageForm() {
  const { data, isLoading, submit, reset } = useUniformPackage();

  const [frontFile, setFrontFile] = useState<File | null>(null);
  const [sideFile, setSideFile] = useState<File | null>(null);
  const [heightInCms, setHeightInCms] = useState("");
  const [weightInKgs, setWeightInKgs] = useState("");
  const [gender, setGender] = useState<Gender | "">("");
  const [testMode, setTestMode] = useState(true);

  const [frontError, setFrontError] = useState<string | undefined>();
  const [sideError, setSideError] = useState<string | undefined>();
  const [heightError, setHeightError] = useState<string | undefined>();
  const [weightError, setWeightError] = useState<string | undefined>();
  const [genderError, setGenderError] = useState<string | undefined>();

  const clearErrors = useCallback(() => {
    setFrontError(undefined);
    setSideError(undefined);
    setHeightError(undefined);
    setWeightError(undefined);
    setGenderError(undefined);
  }, []);

  const validate = useCallback((): boolean => {
    clearErrors();
    let valid = true;

    if (!frontFile) {
      setFrontError("Front image is required");
      valid = false;
    }
    if (!sideFile) {
      setSideError("Side image is required");
      valid = false;
    }

    const height = parseFloat(heightInCms);
    if (!heightInCms || isNaN(height) || height < 100 || height > 250) {
      setHeightError("Enter a valid height (100-250 cm)");
      valid = false;
    }

    const weight = parseFloat(weightInKgs);
    if (!weightInKgs || isNaN(weight) || weight < 30 || weight > 300) {
      setWeightError("Enter a valid weight (30-300 kg)");
      valid = false;
    }

    if (!gender) {
      setGenderError("Please select a gender");
      valid = false;
    }

    return valid;
  }, [
    frontFile,
    sideFile,
    heightInCms,
    weightInKgs,
    gender,
    clearErrors,
  ]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate() || !frontFile || !sideFile || !gender) return;

      const toastId = toast.loading("Processing your scan...");

      try {
        const request: UniformPackageRequest = {
          imageFront: frontFile,
          imageSide: sideFile,
          heightInCms: parseFloat(heightInCms),
          weightInKgs: parseFloat(weightInKgs),
          gender: gender as "Male" | "Female" | "Other",
          testMode,
        };
        await submit(request);
        toast.success("Scan completed successfully!", { id: toastId });
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Request failed", {
          id: toastId,
        });
      }
    },
    [
      validate,
      frontFile,
      sideFile,
      heightInCms,
      weightInKgs,
      gender,
      testMode,
      submit,
    ]
  );

  const handleReset = useCallback(() => {
    setFrontFile(null);
    setSideFile(null);
    setHeightInCms("");
    setWeightInKgs("");
    setGender("");
    setTestMode(true);
    clearErrors();
    reset();
  }, [clearErrors, reset]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
          Uniform Package
        </CardTitle>
        <CardDescription className="leading-relaxed">
          Upload front and side images, enter subject details, and get body
          measurements. Use Test Mode to try without deducting credits.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <ImageUpload
            frontFile={frontFile}
            sideFile={sideFile}
            onFrontChange={(f) => {
              setFrontFile(f);
              setFrontError(undefined);
            }}
            onSideChange={(f) => {
              setSideFile(f);
              setSideError(undefined);
            }}
            frontError={frontError}
            sideError={sideError}
            disabled={isLoading}
          />

          <SubjectInputs
            heightInCms={heightInCms}
            weightInKgs={weightInKgs}
            gender={gender}
            onHeightChange={(v) => {
              setHeightInCms(v);
              setHeightError(undefined);
            }}
            onWeightChange={(v) => {
              setWeightInKgs(v);
              setWeightError(undefined);
            }}
            onGenderChange={(v) => {
              setGender(v);
              setGenderError(undefined);
            }}
            heightError={heightError}
            weightError={weightError}
            genderError={genderError}
            disabled={isLoading}
          />

          <TestModeToggle
            checked={testMode}
            onCheckedChange={setTestMode}
          />

          <div className="flex gap-3">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Get Measurements"
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isLoading}
            >
              Reset
            </Button>
          </div>
        </form>

        {data && (
          <div className="mt-8 border-t border-border/50 pt-6">
            <ResultsDisplay data={data} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
