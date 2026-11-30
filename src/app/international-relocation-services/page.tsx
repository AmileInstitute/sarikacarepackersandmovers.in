import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { internationalRelocation as page } from "@/content/services/international-relocation";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
