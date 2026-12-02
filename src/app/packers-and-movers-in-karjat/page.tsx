import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { karjat as page } from "@/content/areas/karjat";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
