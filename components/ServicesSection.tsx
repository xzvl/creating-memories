export default function ServicesSection() {
  return (
    <section id="services" className="bg-surface-container-low py-24">
      <div className="max-w-container-max mx-auto lg:px-margin-desktop px-margin-mobile flex flex-col lg:flex-row gap-16 lg:items-center">
        <div className="lg:w-1/3">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Services
          </span>
          <h2 className="text-4xl font-serif mt-4">
            Photography for
            <br />
            <span className="text-primary italic">Every Chapter</span>
          </h2>
        </div>
        <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-surface p-6 text-center border border-outline-variant/30 hover:border-primary transition-colors">
            <svg className="w-8 h-8 mx-auto text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
            <h5 className="font-serif text-lg">Portraits</h5>
            <p className="text-[10px] text-on-surface-variant mt-2 leading-relaxed">
              Authentic portraits that reflect you.
            </p>
          </div>

          <div className="bg-surface p-6 text-center border border-outline-variant/30 hover:border-primary transition-colors">
            <svg className="w-8 h-8 mx-auto text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
            <h5 className="font-serif text-lg">Weddings</h5>
            <p className="text-[10px] text-on-surface-variant mt-2 leading-relaxed">
              Timeless memories of your big day.
            </p>
          </div>

          <div className="bg-surface p-6 text-center border border-outline-variant/30 hover:border-primary transition-colors">
            <svg className="w-8 h-8 mx-auto text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
            <h5 className="font-serif text-lg">Lifestyle</h5>
            <p className="text-[10px] text-on-surface-variant mt-2 leading-relaxed">
              Candid moments of your everyday life.
            </p>
          </div>

          <div className="bg-surface p-6 text-center border border-outline-variant/30 hover:border-primary transition-colors">
            <svg className="w-8 h-8 mx-auto text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
            <h5 className="font-serif text-lg">Travel</h5>
            <p className="text-[10px] text-on-surface-variant mt-2 leading-relaxed">
              Documenting the beauty of places.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
