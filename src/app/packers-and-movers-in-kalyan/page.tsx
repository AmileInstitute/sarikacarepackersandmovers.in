import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kalyan as page } from "@/content/areas/kalyan";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
