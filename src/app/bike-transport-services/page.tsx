import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { bikeTransport as page } from "@/content/services/bike-transport";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
