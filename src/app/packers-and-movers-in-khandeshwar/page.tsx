import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { khandeshwar as page } from "@/content/areas/khandeshwar";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
