import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { chembur as page } from "@/content/areas/chembur";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
