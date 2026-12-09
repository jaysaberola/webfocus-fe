import { axiosInstance } from "@/services/axios";

export type CmsGuideProgressStatus = "not_started" | "in_progress" | "completed";

export type CmsGuideProgress = {
  guideId: string;
  status: CmsGuideProgressStatus;
  stepIndex: number;
  completedAt?: string | null;
};

const silentHeaders = { "X-No-Loading": true, "X-Silent-Error": true };

export async function fetchCmsGuideProgress(): Promise<CmsGuideProgress[]> {
  const res = await axiosInstance.get("/cms-help/progress", {
    headers: silentHeaders,
  });
  const rows = Array.isArray(res.data?.data) ? res.data.data : [];
  return rows as CmsGuideProgress[];
}

export async function saveCmsGuideProgress(
  guideId: string,
  payload: { status: CmsGuideProgressStatus; stepIndex: number },
): Promise<CmsGuideProgress | null> {
  const res = await axiosInstance.put(
    `/cms-help/progress/${encodeURIComponent(guideId)}`,
    {
      status: payload.status,
      step_index: payload.stepIndex,
    },
    { headers: silentHeaders }
  );
  return (res.data?.data as CmsGuideProgress) ?? null;
}
