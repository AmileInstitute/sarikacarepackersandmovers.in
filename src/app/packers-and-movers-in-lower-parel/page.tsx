import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { lowerParel as page } from "@/content/areas/lower-parel";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
