import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { khopoli as page } from "@/content/areas/khopoli";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
