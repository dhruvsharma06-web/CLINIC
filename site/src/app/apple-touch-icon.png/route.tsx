import { appleTouchIcon } from "@/lib/images";

export const dynamic = "force-static";

/** iOS home-screen icon → out/apple-touch-icon.png */
export function GET() {
  return appleTouchIcon();
}
