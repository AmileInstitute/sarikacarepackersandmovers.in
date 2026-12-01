import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { santacruz as page } from "@/content/areas/santacruz";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
