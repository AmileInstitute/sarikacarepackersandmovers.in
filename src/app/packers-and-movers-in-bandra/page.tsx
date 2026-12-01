import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { bandra as page } from "@/content/areas/bandra";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
