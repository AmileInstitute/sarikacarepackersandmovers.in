import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { csmt as page } from "@/content/areas/csmt";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
