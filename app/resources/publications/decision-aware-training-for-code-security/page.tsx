import { ResearchNoteArticle } from "@/components/resources/research-note-article";
import { sentinelPublicationPath } from "@/content/sentinel";
import { metadataFor } from "@/lib/metadata";

export const metadata = metadataFor(sentinelPublicationPath);
export default function Page() {
  return (
    <ResearchNoteArticle
      slug="decision-aware-training-for-code-security"
      locale="en"
    />
  );
}
