import Link from "next/link";
import { ReferenceManager } from "@/components/cms/references/ReferenceManager";
import { CATEGORY_FIELDS } from "@/components/cms/blog/model";

export default function BlogCategoriesPage() {
  return (
    <div>
      <div className="mb-4">
        <Link href="/admin/blog" className="text-[12px] text-brass-deep hover:underline">
          ← ბლოგი
        </Link>
      </div>
      <ReferenceManager
        title="ბლოგის კატეგორიები"
        description="კატეგორიები გამოიყენება ბლოგის ფილტრაციაში. დასახელება და URL სეგმენტი სავალდებულოა სამივე ენაზე."
        endpoint="admin/categories"
        fields={CATEGORY_FIELDS}
        codeHint="ლათინურად, უნიკალური"
      />
    </div>
  );
}
