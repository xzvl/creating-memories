export default function ValueProps() {
  return (
    <section className="bg-surface-container-low py-16">
      <div className="max-w-container-max mx-auto lg:px-margin-desktop px-margin-mobile grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex gap-4 items-start">
          <div className="text-primary p-2 border border-primary/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
              <path d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
          </div>
          <div>
            <h4 className="font-serif text-lg">Timeless Style</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Elegant &amp; natural photography.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <div className="text-primary p-2 border border-primary/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
          </div>
          <div>
            <h4 className="font-serif text-lg">Personal Approach</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              We capture real emotions.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <div className="text-primary p-2 border border-primary/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
          </div>
          <div>
            <h4 className="font-serif text-lg">Golden Moments</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Perfect light, perfect memories.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <div className="text-primary p-2 border border-primary/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
            </svg>
          </div>
          <div>
            <h4 className="font-serif text-lg">Lasting Memories</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Photos you&apos;ll cherish forever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
