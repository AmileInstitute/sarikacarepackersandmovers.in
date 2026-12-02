import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kalyanEast as page } from "@/content/areas/kalyan-east";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
