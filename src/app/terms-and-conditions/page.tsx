import { LegalPage, legalMetadata } from "@/components/page/LegalPage";
import { legalDocs } from "@/content/legal";

export const metadata = legalMetadata(legalDocs.terms);

export default function TermsPage() {
  return <LegalPage doc={legalDocs.terms} />;
}
