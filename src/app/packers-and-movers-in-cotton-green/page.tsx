import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { cottonGreen as page } from "@/content/areas/cotton-green";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
