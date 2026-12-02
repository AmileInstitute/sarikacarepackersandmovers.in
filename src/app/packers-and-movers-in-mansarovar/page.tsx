import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { mansarovar as page } from "@/content/areas/mansarovar";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
