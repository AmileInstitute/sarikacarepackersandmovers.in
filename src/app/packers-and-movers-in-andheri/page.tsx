import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { andheri as page } from "@/content/areas/andheri";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
