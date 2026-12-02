import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { kamothe as page } from "@/content/areas/kamothe";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
