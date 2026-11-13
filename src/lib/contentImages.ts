import aiBasics from "@/assets/optimized/education-ai-basics.webp";
import aiCareer from "@/assets/optimized/education-ai-career.webp";

// Preserve database/original URLs; only the displayed, known local photos change.
const optimizedPhotos: Record<string, string> = {
  "/content-assets/record-images/education/1768905607926-9lqckq.jpg": aiBasics,
  "/content-assets/record-images/education/1768961129887-vu4amo.jpg": aiCareer,
};

export function contentImage(url: string | null | undefined): string {
  if (!url) return "/placeholder.svg";
  const localPath = url.replace(/^https:\/\/(?:www\.)?kaec\.kr(?=\/)/, "");
  return optimizedPhotos[localPath] ?? url;
}
