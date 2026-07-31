const partners = [
  "서울산업진흥원", "경기콘텐츠진흥원", "한국정보화진흥원",
  "중소벤처기업부", "한국산업기술진흥원", "서울시교육청",
  "한국직업능력연구원", "스마트미디어센터", "AI 바우처사업단",
  "한국데이터산업진흥원", "서울창업허브", "디지털혁신센터",
];

export const PartnerLogosSection = () => {
  return (
    <section className="relative py-14 bg-muted/30 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="container-kaec mb-8">
        <h2 className="text-xl font-bold text-center text-foreground">협력 기관</h2>
      </div>
      <div className="relative fade-mask-x">
        <div className="flex animate-marquee gap-6 whitespace-nowrap">
          {[...partners, ...partners].map((name, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-5 py-2.5 glass rounded-lg text-sm font-medium text-muted-foreground"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
