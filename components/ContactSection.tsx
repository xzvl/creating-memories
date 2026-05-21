import Link from "next/link";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-surface-container-low py-24 mb-24 lg:px-margin-desktop px-margin-mobile max-w-container-max mx-auto overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Left: contact details */}
        <div className="space-y-12">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">
              Let&apos;s start a <br />
              <span className="text-primary italic">Conversation</span>
            </h2>
            <p className="mt-6 text-on-surface-variant text-sm leading-relaxed max-w-sm">
              Whether you have a question about a session, want to discuss a
              project, or just want to say hi, I&apos;d love to hear from you.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="text-primary mt-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-lg text-on-surface">Our Studio</h4>
                <p className="text-xs text-on-surface-variant mt-1 uppercase tracking-wider">
                  Villa Lourdes Subdivision, Alasas
                  <br />
                  San Fernando, Pampanga, Philippines
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-primary mt-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-lg text-on-surface">Call or Text</h4>
                <Link href="tel:+639053005032" className="text-xs text-on-surface-variant mt-1 uppercase tracking-wider">
                  +63 (905) 300-5032
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-primary mt-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-lg text-on-surface">Email</h4>
                <Link href="mailto:lani.carre@gmail.com" className="text-xs text-on-surface-variant mt-1 uppercase tracking-wider">
                  lani.carre@gmail.com
                </Link>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Link
              href="https://www.facebook.com/profile.php?id=100091521438253"
              className="w-10 h-10 border border-primary/20 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right: contact form */}
        <div className="bg-surface p-8 md:p-12 border border-outline-variant/30 shadow-sm">
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant"
                  htmlFor="full-name"
                >
                  Full Name
                </label>
                <input
                  className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-primary/40 p-4 text-xs tracking-wide"
                  id="full-name"
                  name="full-name"
                  placeholder="Jane Doe"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant"
                  htmlFor="email-address"
                >
                  Email Address
                </label>
                <input
                  className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-primary/40 p-4 text-xs tracking-wide"
                  id="email-address"
                  name="email-address"
                  placeholder="jane@example.com"
                  type="email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label
                className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant"
                htmlFor="subject"
              >
                Subject
              </label>
              <input
                className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-primary/40 p-4 text-xs tracking-wide"
                id="subject"
                name="subject"
                placeholder="Inquiry about..."
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label
                className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-primary/40 p-4 text-xs tracking-wide resize-none"
                id="message"
                name="message"
                placeholder="Tell me more about your vision..."
                rows={4}
              />
            </div>
            <button
              className="w-full bg-primary text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:brightness-110 transition-all shadow-md"
              type="submit"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
