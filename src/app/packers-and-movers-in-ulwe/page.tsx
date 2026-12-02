import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { ulwe as page } from "@/content/areas/ulwe";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
