import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { malad as page } from "@/content/areas/malad";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
