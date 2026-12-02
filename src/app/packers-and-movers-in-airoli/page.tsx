import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { airoli as page } from "@/content/areas/airoli";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
