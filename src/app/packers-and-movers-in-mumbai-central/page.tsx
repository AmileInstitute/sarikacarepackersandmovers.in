import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { mumbaiCentral as page } from "@/content/areas/mumbai-central";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
