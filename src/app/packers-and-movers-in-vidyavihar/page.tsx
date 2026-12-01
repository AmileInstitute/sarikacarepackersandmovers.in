import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { vidyavihar as page } from "@/content/areas/vidyavihar";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
