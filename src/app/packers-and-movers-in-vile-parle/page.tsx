import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { vileParle as page } from "@/content/areas/vile-parle";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
