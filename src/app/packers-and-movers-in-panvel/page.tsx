import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { panvel as page } from "@/content/areas/panvel";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
