import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { bhandup as page } from "@/content/areas/bhandup";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
