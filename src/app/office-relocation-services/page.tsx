import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { officeRelocation as page } from "@/content/services/office-relocation";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
