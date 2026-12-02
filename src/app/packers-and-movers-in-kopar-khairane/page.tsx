import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { koparKhairane as page } from "@/content/areas/kopar-khairane";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
