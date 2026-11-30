import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { fullTruckLoad as page } from "@/content/services/full-truck-load";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
