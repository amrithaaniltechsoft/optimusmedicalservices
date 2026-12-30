import { fetchAdminJson } from "@/lib/admin-api";
import {
  About,
  DEFAULT_ABOUT_DATA,
  type AboutStoryData,
} from "@/components/home/About";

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

async function getOptimusStory(): Promise<AboutStoryData> {
  const data = await fetchAdminJson<OptimusStoryResponse>("/api/optimus-story");
  const story = data?.story;

  if (!story) {
    return DEFAULT_ABOUT_DATA;
  }

  const values =
    story.values?.map((item) => item.trim()).filter(Boolean) ?? [];

  return {
    eyebrow: story.eyebrow?.trim() || DEFAULT_ABOUT_DATA.eyebrow,
    title: story.title?.trim() || DEFAULT_ABOUT_DATA.title,
    description: story.description?.trim() || DEFAULT_ABOUT_DATA.description,
    image1Src: story.image_1_url?.trim() || DEFAULT_ABOUT_DATA.image1Src,
    image2Src: story.image_2_url?.trim() || DEFAULT_ABOUT_DATA.image2Src,
    image3Src: story.image_3_url?.trim() || DEFAULT_ABOUT_DATA.image3Src,
    foundationYear:
      story.foundation_year?.trim() || DEFAULT_ABOUT_DATA.foundationYear,
    foundationTitle:
      story.foundation_title?.trim() || DEFAULT_ABOUT_DATA.foundationTitle,
    foundationSubtitle:
      story.foundation_subtitle?.trim() || DEFAULT_ABOUT_DATA.foundationSubtitle,
    values: values.length > 0 ? values : DEFAULT_ABOUT_DATA.values,
  };
}

export async function HomeAbout({
  showReadMore = true,
}: {
  showReadMore?: boolean;
}) {
  const story = await getOptimusStory();

  return <About {...story} showReadMore={showReadMore} />;
}
