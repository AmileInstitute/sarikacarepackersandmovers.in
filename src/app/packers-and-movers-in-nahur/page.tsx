import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { nahur as page } from "@/content/areas/nahur";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
