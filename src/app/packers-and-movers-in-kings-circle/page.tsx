import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kingsCircle as page } from "@/content/areas/kings-circle";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
