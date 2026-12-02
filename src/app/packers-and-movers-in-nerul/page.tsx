import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { nerul as page } from "@/content/areas/nerul";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
