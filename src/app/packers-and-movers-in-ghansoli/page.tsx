import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { ghansoli as page } from "@/content/areas/ghansoli";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
