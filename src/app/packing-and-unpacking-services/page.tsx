import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { packingUnpacking as page } from "@/content/services/packing-unpacking";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
