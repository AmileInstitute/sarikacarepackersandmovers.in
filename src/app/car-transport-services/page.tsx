import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { carTransport as page } from "@/content/services/car-transport";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
