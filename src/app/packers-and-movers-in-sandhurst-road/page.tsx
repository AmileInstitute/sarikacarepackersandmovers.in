import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { sandhurstRoad as page } from "@/content/areas/sandhurst-road";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
