import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { goregaon as page } from "@/content/areas/goregaon";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
