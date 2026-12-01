import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { sion as page } from "@/content/areas/sion";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
