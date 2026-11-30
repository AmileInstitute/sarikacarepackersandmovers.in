import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { partLoad as page } from "@/content/services/part-load";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
