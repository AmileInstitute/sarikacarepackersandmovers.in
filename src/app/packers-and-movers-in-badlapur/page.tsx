import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { badlapur as page } from "@/content/areas/badlapur";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
