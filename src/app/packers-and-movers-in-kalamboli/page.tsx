import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kalamboli as page } from "@/content/areas/kalamboli";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
