import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kurla as page } from "@/content/areas/kurla";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
