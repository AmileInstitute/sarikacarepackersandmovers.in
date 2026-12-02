import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { thane as page } from "@/content/areas/thane";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
