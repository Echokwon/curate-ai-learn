export const CompanyVideoSection = () => {
  return (
    <section className="bg-secondary">
      <div className="max-w-5xl mx-auto">
        <video
          className="w-full aspect-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/kaec-intro.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
};
