import { fetchAdminJson } from "@/lib/admin-api";

export interface ClientLogoItem {
  id: number;
  name: string;
  imageUrl: string;
}

interface ClientLogosResponse {
  logos?: Array<{
    id?: number;
    name?: string | null;
    image_url?: string | null;
  }> | null;
}

export async function getClientLogos(): Promise<ClientLogoItem[]> {
  const data = await fetchAdminJson<ClientLogosResponse>("/api/client-logos");

  return (data?.logos ?? [])
    .filter((item) => item?.id && item?.image_url?.trim())
    .map((item) => ({
      id: item.id!,
      name: item.name?.trim() || "Client logo",
      imageUrl: item.image_url!.trim(),
    }));
}
