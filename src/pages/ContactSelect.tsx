import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { MessageSquare, List } from "lucide-react";

const ContactSelect = () => {
  return (
    <Layout>
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              문의하기
            </h1>
            <p className="text-xl text-muted-foreground">
              원하시는 문의 방식을 선택해주세요.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* 1:1 문의 */}
            <Link
              to="/contact"
              className="group bg-card rounded-2xl border border-border p-8 hover:border-primary/50 hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">
                1:1 문의
              </h2>
              <p className="text-muted-foreground mb-4">
                비공개로 개인 문의를 남기실 수 있습니다.
                <br />
                담당자가 이메일로 답변드립니다.
              </p>
              <span className="text-primary font-medium group-hover:underline">
                1:1 문의하기 →
              </span>
            </Link>

            {/* 게시판 문의 */}
            <Link
              to="/inquiry-board"
              className="group bg-card rounded-2xl border border-border p-8 hover:border-primary/50 hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <List className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">
                문의 게시판
              </h2>
              <p className="text-muted-foreground mb-4">
                공개 게시판에 질문을 남기실 수 있습니다.
                <br />
                다른 사용자들의 Q&A도 확인할 수 있습니다.
              </p>
              <span className="text-accent font-medium group-hover:underline">
                게시판으로 이동 →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactSelect;