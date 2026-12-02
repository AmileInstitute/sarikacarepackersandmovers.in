import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kalyanWest as page } from "@/content/areas/kalyan-west";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
