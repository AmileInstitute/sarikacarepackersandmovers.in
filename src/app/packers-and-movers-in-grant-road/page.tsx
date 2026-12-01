import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { grantRoad as page } from "@/content/areas/grant-road";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
