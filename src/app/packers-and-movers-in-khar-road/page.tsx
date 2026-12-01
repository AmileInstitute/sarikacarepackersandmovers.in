import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kharRoad as page } from "@/content/areas/khar-road";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
