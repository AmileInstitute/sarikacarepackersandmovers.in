import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { warehouseStorage as page } from "@/content/services/warehouse-storage";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
