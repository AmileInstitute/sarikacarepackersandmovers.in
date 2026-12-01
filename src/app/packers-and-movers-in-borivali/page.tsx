import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { borivali as page } from "@/content/areas/borivali";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
