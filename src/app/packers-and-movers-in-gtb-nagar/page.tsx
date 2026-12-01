import { AreaPage, areaMetadata } from "@/components/area/AreaPage";
import { gtbNagar as page } from "@/content/areas/gtb-nagar";

export const metadata = areaMetadata(page);

export default function Page() {
  return <AreaPage p={page} />;
}
