import type { ApiErrorResponse } from "@/services/types";

export function parseApiError(error: unknown): string {
  if (typeof error === "string") {
    return error;
  }

  if (error instanceof Error) {
    if (error.message.includes("Network Error")) {
      return "Network error. Please check your connection and try again.";
    }
    if (error.message.includes("timeout")) {
      return "Request timed out. Please try again.";
    }
    return error.message;
  }

  if (error && typeof error === "object" && "response" in error) {
    const axiosError = error as { response?: { data?: unknown; status?: number } };
    const data = axiosError.response?.data;
    const status = axiosError.response?.status;

    if (data && typeof data === "object") {
      const apiError = data as ApiErrorResponse;

      if (Array.isArray(apiError)) {
        const messages = apiError
          .filter((e) => e.errorMessage)
          .map((e) => `${e.propertyName ?? "Field"}: ${e.errorMessage}`)
          .join(". ");
        return messages || "Validation failed. Please check your input.";
      }

      if ("error" in apiError && typeof apiError.error === "string") {
        return apiError.error;
      }
    }

    if (status === 401) {
      return "API key could not be authenticated. Please check your .env file.";
    }
    if (status === 403) {
      return "Daily API limit reached. Please try again tomorrow.";
    }
    if (status === 406) {
      return "Insufficient credit on your account.";
    }
    if (status === 503) {
      return "Service temporarily unavailable. Please try again later.";
    }
    if (status === 400) {
      return "Invalid request. Please check your input and try again.";
    }
  }

  return "An unexpected error occurred. Please try again.";
}
