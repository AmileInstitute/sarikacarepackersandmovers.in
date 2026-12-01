import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kandivali as page } from "@/content/areas/kandivali";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
