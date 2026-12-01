import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { charniRoad as page } from "@/content/areas/charni-road";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
