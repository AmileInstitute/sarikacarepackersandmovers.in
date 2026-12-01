import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { curreyRoad as page } from "@/content/areas/currey-road";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
