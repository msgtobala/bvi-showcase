import { useState, useCallback } from "react";
import { submitUniformPackage } from "@/services/api/uniform-package";
import type { UniformPackageRequest, UniformPackageResponse } from "@/services/types";

interface UseUniformPackageResult {
  data: UniformPackageResponse | null;
  isLoading: boolean;
  error: string | null;
  submit: (request: UniformPackageRequest) => Promise<void>;
  reset: () => void;
}

export function useUniformPackage(): UseUniformPackageResult {
  const [data, setData] = useState<UniformPackageResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (request: UniformPackageRequest) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await submitUniformPackage(request);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { data, isLoading, error, submit, reset };
}
