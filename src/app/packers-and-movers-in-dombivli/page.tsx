import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { dombivli as page } from "@/content/areas/dombivli";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
