import Link from "next/link";
import { ReferenceManager } from "@/components/cms/references/ReferenceManager";
import { NEWS_TYPE_FIELDS } from "@/components/cms/news/model";

export default function NewsTypesPage() {
  return (
    <div>
      <div className="mb-4">
        <Link href="/admin/news" className="text-[12px] text-brass-deep hover:underline">
          ← სიახლეები
        </Link>
      </div>
      <ReferenceManager
        title="სიახლეების ტიპები"
        description="ტიპები გამოიყენება სიახლეების ფილტრაციაში. დასახელება სავალდებულოა სამივე ენაზე."
        endpoint="admin/news-types"
        fields={NEWS_TYPE_FIELDS}
        codeHint="ლათინურად, უნიკალური"
      />
    </div>
  );
}
