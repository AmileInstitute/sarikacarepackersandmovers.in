import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { matunga as page } from "@/content/areas/matunga";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
