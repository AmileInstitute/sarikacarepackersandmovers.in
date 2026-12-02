import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { belapur as page } from "@/content/areas/belapur";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
