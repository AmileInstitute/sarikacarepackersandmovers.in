import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { homeShifting as page } from "@/content/services/home-shifting";

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePage p={page} />;
}
