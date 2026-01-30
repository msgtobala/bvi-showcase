export interface UniformPackageRequest {
  imageFront: File;
  imageSide: File;
  heightInCms: number;
  weightInKgs: number;
  gender: "Male" | "Female" | "Other";
  testMode: boolean;
}

export interface UniformPackageResponse {
  results: Record<string, string>;
}

export interface ApiError {
  error?: string;
  propertyName?: string;
  errorMessage?: string;
  attemptedValue?: unknown;
  severity?: string;
  errorCode?: string;
}

export type ApiErrorResponse = { error: string } | ApiError[];
