import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kanjurmarg as page } from "@/content/areas/kanjurmarg";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
