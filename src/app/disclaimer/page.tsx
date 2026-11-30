import { LegalPage, legalMetadata } from "@/components/page/LegalPage";
import { legalDocs } from "@/content/legal";

export const metadata = legalMetadata(legalDocs.disclaimer);

export default function DisclaimerPage() {
  return <LegalPage doc={legalDocs.disclaimer} />;
}
