import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { chinchpokli as page } from "@/content/areas/chinchpokli";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
