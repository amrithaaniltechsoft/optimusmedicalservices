import { fetchAdminJson } from "@/lib/admin-api";
import { About, type AboutStoryData } from "@/components/home/About";

interface OptimusStoryResponse {
  story?: {
    eyebrow?: string | null;
    title?: string | null;
    description?: string | null;
    image_1_url?: string | null;
    image_2_url?: string | null;
    image_3_url?: string | null;
    foundation_year?: string | null;
    foundation_title?: string | null;
    foundation_subtitle?: string | null;
    values?: string[] | null;
  } | null;
}

async function getOptimusStory(): Promise<AboutStoryData | null> {
  const data = await fetchAdminJson<OptimusStoryResponse>("/api/optimus-story");
  const story = data?.story;

  if (!story) {
    return null;
  }

  return {
    eyebrow: story.eyebrow?.trim() || "",
    title: story.title?.trim() || "",
    description: story.description?.trim() || "",
    image1Src: story.image_1_url?.trim() || "",
    image2Src: story.image_2_url?.trim() || "",
    image3Src: story.image_3_url?.trim() || "",
    foundationYear: story.foundation_year?.trim() || "",
    foundationTitle: story.foundation_title?.trim() || "",
    foundationSubtitle: story.foundation_subtitle?.trim() || "",
    values: (story.values ?? []).map((item) => item.trim()).filter(Boolean),
  };
}

export async function HomeAbout({
  showReadMore = true,
}: {
  showReadMore?: boolean;
}) {
  const story = await getOptimusStory();

  if (!story) {
    return null;
  }

  return <About {...story} showReadMore={showReadMore} />;
}
