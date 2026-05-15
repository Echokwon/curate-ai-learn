import { ReviewsList } from "@/components/reviews/ReviewsList";

interface Props {
  branch: "yongin" | "ulsan";
  branchLabel: string;
}

export const ReviewsSection = ({ branch, branchLabel }: Props) => (
  <section id="reviews" className="py-16 md:py-24 bg-secondary/30">
    <div className="container-kaec">
      <ReviewsList
        branch={branch}
        title="수강 후기"
        description={`${branchLabel} 수강생들이 직접 남긴 후기입니다`}
      />
    </div>
  </section>
);
