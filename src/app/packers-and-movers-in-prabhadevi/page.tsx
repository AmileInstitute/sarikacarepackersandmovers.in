import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { prabhadevi as page } from "@/content/areas/prabhadevi";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
