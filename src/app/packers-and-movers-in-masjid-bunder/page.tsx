import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { masjidBunder as page } from "@/content/areas/masjid-bunder";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
