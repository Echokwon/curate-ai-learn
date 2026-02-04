import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { Shield, Eye, Lock, BarChart3, UserX } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>개인정보처리방침 - KAEC</title>
        <meta name="description" content="KAEC의 개인정보 처리 및 데이터 활용 방침을 안내합니다." />
      </Helmet>
      
      <Layout>
        <div className="container-kaec py-12">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">
                개인정보처리방침
              </h1>
              <p className="text-muted-foreground">
                KAEC는 사용자의 개인정보를 소중히 여기며,<br />
                투명한 데이터 활용 정책을 운영합니다.
              </p>
            </div>

            {/* Key Points */}
            <div className="grid gap-4 md:grid-cols-2 mb-12">
              <div className="p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20">
                <UserX className="w-6 h-6 text-green-600 mb-3" />
                <h3 className="font-semibold text-foreground mb-2">개인정보 판매 금지</h3>
                <p className="text-sm text-muted-foreground">
                  사용자의 이름, 연락처 등 개인 식별 정보는 절대 판매하지 않습니다.
                </p>
              </div>
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20">
                <Eye className="w-6 h-6 text-blue-600 mb-3" />
                <h3 className="font-semibold text-foreground mb-2">익명화된 데이터만 활용</h3>
                <p className="text-sm text-muted-foreground">
                  개인을 식별할 수 없는 행동 데이터만 분석에 활용합니다.
                </p>
              </div>
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20">
                <BarChart3 className="w-6 h-6 text-purple-600 mb-3" />
                <h3 className="font-semibold text-foreground mb-2">더 나은 추천을 위해</h3>
                <p className="text-sm text-muted-foreground">
                  수집된 데이터는 맞춤형 콘텐츠 추천 품질 향상에만 사용됩니다.
                </p>
              </div>
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20">
                <Lock className="w-6 h-6 text-orange-600 mb-3" />
                <h3 className="font-semibold text-foreground mb-2">안전한 데이터 보관</h3>
                <p className="text-sm text-muted-foreground">
                  모든 데이터는 암호화되어 안전하게 보관됩니다.
                </p>
              </div>
            </div>

            {/* Detailed Policy */}
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <div className="mt-8">
                <h2>1. 수집하는 데이터</h2>
              </div>
              <p>
                KAEC는 더 나은 서비스 제공을 위해 다음의 익명화된 행동 데이터를 수집합니다:
              </p>
              <ul>
                <li>방문 페이지 기록</li>
                <li>클릭한 콘텐츠</li>
                <li>콘텐츠 체류 시간</li>
                <li>선택한 관심 카테고리</li>
                <li>학습 단계 (입문/초급/중급 등)</li>
              </ul>
              <p className="text-sm bg-muted/50 p-4 rounded-lg border-l-4 border-primary">
                <strong>중요:</strong> 위 데이터는 개인을 식별할 수 없는 형태로만 수집되며, 
                이름, 이메일, 연락처 등 개인정보와 연결되지 않습니다.
              </p>

              <div className="mt-8">
                <h2>2. 데이터 활용 목적</h2>
              </div>
              
              <div className="mt-6">
                <h3>2.1 맞춤형 콘텐츠 추천</h3>
              </div>
              <p>
                사용자의 관심 분야와 학습 단계에 맞는 콘텐츠를 추천하기 위해 활용됩니다.
                이를 통해 사용자는 자신에게 적합한 교육 콘텐츠를 더 쉽게 찾을 수 있습니다.
              </p>

              <div className="mt-6">
                <h3>2.2 서비스 품질 개선</h3>
              </div>
              <p>
                콘텐츠 이용 패턴을 분석하여 서비스 품질을 지속적으로 개선합니다.
                예: 인기 주제 파악, 콘텐츠 구성 최적화 등
              </p>

              <div className="mt-6">
                <h3>2.3 스폰서 콘텐츠 노출</h3>
              </div>
              <p>
                사용자의 관심사에 맞는 스폰서 콘텐츠를 '추천' 형태로 제공합니다.
                스폰서 콘텐츠는 항상 명확하게 표시되며, 배너 광고 형태는 사용하지 않습니다.
              </p>

              <div className="mt-8">
                <h2>3. 데이터 보관 및 보안</h2>
              </div>
              <ul>
                <li>모든 데이터는 암호화된 데이터베이스에 안전하게 보관됩니다.</li>
                <li>익명 세션 데이터는 90일 후 자동 삭제됩니다.</li>
                <li>제3자에게 개인 식별 가능한 데이터는 제공하지 않습니다.</li>
              </ul>

              <div className="mt-8">
                <h2>4. 사용자의 권리</h2>
              </div>
              <ul>
                <li>언제든지 브라우저 데이터를 삭제하여 추적을 중단할 수 있습니다.</li>
                <li>회원가입 없이도 핵심 서비스를 이용할 수 있습니다.</li>
                <li>데이터 활용에 관한 문의는 contact@kaec.ai로 연락주세요.</li>
              </ul>

              <div className="mt-8">
                <h2>5. 정책 변경</h2>
              </div>
              <p>
                본 개인정보처리방침은 관련 법령 및 서비스 변경에 따라 수정될 수 있으며,
                변경 시 웹사이트를 통해 공지합니다.
              </p>

              <p className="text-sm text-muted-foreground mt-8">
                최종 수정일: 2024년 1월
              </p>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default PrivacyPolicy;
