import { ogImage } from "@/lib/images";

export const dynamic = "force-static";

/** Social share card → out/og.png */
export function GET() {
  return ogImage();
}
