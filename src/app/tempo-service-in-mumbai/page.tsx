import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { tempoService as page } from "@/content/services/tempo-service";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
