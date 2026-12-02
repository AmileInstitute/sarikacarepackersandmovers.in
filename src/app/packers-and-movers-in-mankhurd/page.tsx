import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { mankhurd as page } from "@/content/areas/mankhurd";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
