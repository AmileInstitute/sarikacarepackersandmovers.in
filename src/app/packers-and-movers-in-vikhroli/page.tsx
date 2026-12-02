import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { vikhroli as page } from "@/content/areas/vikhroli";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
