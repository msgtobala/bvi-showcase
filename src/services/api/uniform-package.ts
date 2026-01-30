import { apiClient } from "./client";
import type { UniformPackageRequest, UniformPackageResponse } from "../types";
import { getApiKey } from "@/config/env";

const UNIFORM_PACKAGE_PATH = "/api/V2/linear-measurement-services/uniform-package";

export async function submitUniformPackage(
  request: UniformPackageRequest
): Promise<UniformPackageResponse> {
  const apiKey = getApiKey();

  const formData = new FormData();
  formData.append("imageFront", request.imageFront);
  formData.append("imageSide", request.imageSide);
  formData.append("heightInCms", String(request.heightInCms));
  formData.append("weightInKgs", String(request.weightInKgs));
  formData.append("gender", request.gender);
  formData.append("testMode", String(request.testMode));

  const { data } = await apiClient.post<UniformPackageResponse>(
    UNIFORM_PACKAGE_PATH,
    formData,
    {
      headers: {
        "X-API-KEY": apiKey,
      },
    }
  );

  return data;
}
