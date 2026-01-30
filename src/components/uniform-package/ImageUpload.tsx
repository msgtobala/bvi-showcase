import { useCallback, useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Upload } from "lucide-react";

interface ImageUploadProps {
  frontFile: File | null;
  sideFile: File | null;
  onFrontChange: (file: File | null) => void;
  onSideChange: (file: File | null) => void;
  frontError?: string;
  sideError?: string;
  disabled?: boolean;
}

export function ImageUpload({
  frontFile,
  sideFile,
  onFrontChange,
  onSideChange,
  frontError,
  sideError,
  disabled,
}: ImageUploadProps) {
  const [frontPreview, setFrontPreview] = useState<string | null>(null);
  const [sidePreview, setSidePreview] = useState<string | null>(null);

  useEffect(() => {
    if (!frontFile && frontPreview) {
      URL.revokeObjectURL(frontPreview);
      setFrontPreview(null);
    }
  }, [frontFile, frontPreview]);

  useEffect(() => {
    if (!sideFile && sidePreview) {
      URL.revokeObjectURL(sidePreview);
      setSidePreview(null);
    }
  }, [sideFile, sidePreview]);

  const handleFrontChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] ?? null;
      if (frontPreview) URL.revokeObjectURL(frontPreview);
      if (file) {
        setFrontPreview(URL.createObjectURL(file));
        onFrontChange(file);
      } else {
        setFrontPreview(null);
        onFrontChange(null);
      }
    },
    [onFrontChange, frontPreview]
  );

  const handleSideChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] ?? null;
      if (sidePreview) URL.revokeObjectURL(sidePreview);
      if (file) {
        setSidePreview(URL.createObjectURL(file));
        onSideChange(file);
      } else {
        setSidePreview(null);
        onSideChange(null);
      }
    },
    [onSideChange, sidePreview]
  );

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="image-front mb-4">Front View Image *</Label>
        <div
          className={cn(
            "group relative flex min-h-[160px] flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 transition-all duration-200",
            frontError
              ? "border-destructive"
              : frontPreview
                ? "border-primary/40 bg-primary/5 dark:bg-primary/10 dark:border-primary/30"
                : "border-primary/20 bg-muted/30 hover:border-primary/50 hover:bg-primary/5 dark:bg-muted/40 dark:border-primary/25 dark:hover:border-primary/40 dark:hover:bg-primary/10",
            disabled && "opacity-50"
          )}
        >
          <input
            id="image-front"
            type="file"
            accept="image/*"
            onChange={handleFrontChange}
            disabled={disabled}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          {frontPreview ? (
            <img
              src={frontPreview}
              alt="Front preview"
              className="max-h-32 max-w-full rounded object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-primary">
              <Upload className="h-8 w-8" />
              <span className="text-sm">Click to upload front image</span>
            </div>
          )}
        </div>
        {frontError && (
          <p className="text-sm text-destructive">{frontError}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="image-side">Side View Image *</Label>
        <div
          className={cn(
            "group relative flex min-h-[160px] flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 transition-all duration-200",
            sideError
              ? "border-destructive"
              : sidePreview
                ? "border-primary/40 bg-primary/5 dark:bg-primary/10 dark:border-primary/30"
                : "border-primary/20 bg-muted/30 hover:border-primary/50 hover:bg-primary/5 dark:bg-muted/40 dark:border-primary/25 dark:hover:border-primary/40 dark:hover:bg-primary/10",
            disabled && "opacity-50"
          )}
        >
          <input
            id="image-side"
            type="file"
            accept="image/*"
            onChange={handleSideChange}
            disabled={disabled}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          {sidePreview ? (
            <img
              src={sidePreview}
              alt="Side preview"
              className="max-h-32 max-w-full rounded object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-primary">
              <Upload className="h-8 w-8" />
              <span className="text-sm">Click to upload side image</span>
            </div>
          )}
        </div>
        {sideError && (
          <p className="text-sm text-destructive">{sideError}</p>
        )}
      </div>
    </div>
  );
}
