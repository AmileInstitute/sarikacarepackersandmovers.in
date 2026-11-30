import { LegalPage, legalMetadata } from "@/components/page/LegalPage";
import { legalDocs } from "@/content/legal";

export const metadata = legalMetadata(legalDocs.privacy);

export default function PrivacyPolicyPage() {
  return <LegalPage doc={legalDocs.privacy} />;
}
