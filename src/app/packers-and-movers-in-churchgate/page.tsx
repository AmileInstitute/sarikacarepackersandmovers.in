import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { churchgate as page } from "@/content/areas/churchgate";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
