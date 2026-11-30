import { LegalPage, legalMetadata } from "@/components/page/LegalPage";
import { legalDocs } from "@/content/legal";

export const metadata = legalMetadata(legalDocs.cancellation);

export default function CancellationRefundPage() {
  return <LegalPage doc={legalDocs.cancellation} />;
}
