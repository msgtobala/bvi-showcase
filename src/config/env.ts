const apiKey = import.meta.env.VITE_API_KEY;
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "https://api.bodyvolume.com";

export const env = {
  apiKey: apiKey as string | undefined,
  apiBaseUrl: apiBaseUrl as string,
} as const;

export function getApiKey(): string {
  const key = env.apiKey;
  if (!key || key === "your_api_key") {
    throw new Error(
      "VITE_API_KEY is not set. Please add it to your .env file. See .env.example for reference."
    );
  }
  return key;
}
