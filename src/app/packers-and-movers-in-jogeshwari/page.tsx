import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { jogeshwari as page } from "@/content/areas/jogeshwari";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
