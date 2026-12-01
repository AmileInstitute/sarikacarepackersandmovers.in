import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { mahim as page } from "@/content/areas/mahim";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
