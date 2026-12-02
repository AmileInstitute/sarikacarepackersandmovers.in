import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { wadala as page } from "@/content/areas/wadala";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
