import Link from "next/link";

// Inline Doodle Components (matches About page aesthetic)
const DoodleArrow = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 50 Q 30 20, 50 50 T 90 50" strokeLinecap="round" />
    <path d="M80 40 L 90 50 L 80 60" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const DoodleCircle = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="50" cy="50" r="40" strokeLinecap="round" strokeDasharray="4 4" />
  </svg>
);
const DoodleLine = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 200 50" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 25 Q 50 5, 100 25 T 190 25" strokeLinecap="round" />
  </svg>
);

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-cream overflow-x-hidden">
      
      {/* 1. HEADER: Warm Invitation */}
      <header className="relative pt-32 pb-16 px-6 md:px-12 lg:px-24 border-b-2 border-charcoal">
        <div className="max-w-4xl">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-charcoal leading-tight">
            Let's <span className="text-lime">Connect</span>
          </h1>
          <div className="mt-6 h-1 w-32 bg-orange"></div>
          <p className="mt-6 font-sans text-lg text-charcoal/80 leading-relaxed max-w-2xl">
            This platform is built for conversation. Whether you're a researcher, advocate, artist, or ally, your voice matters here. Let's shape the future of linguistic human rights together.
          </p>
        </div>
        {/* Doodle Accents */}
        <DoodleArrow className="absolute top-28 right-32 w-24 h-24 text-lime/40 hidden lg:block" />
        <DoodleCircle className="absolute bottom-10 left-20 w-32 h-32 text-orange/30 hidden lg:block" />
      </header>

      {/* 2. DIRECT CONTACT: Editorial Cards */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email */}
          <a 
            href="mailto:info@thesidelinedgem.org" 
            className="group relative bg-cream border-2 border-charcoal p-8 hover:border-lime transition-colors duration-300"
          >
            <h3 className="font-serif text-2xl text-charcoal mb-2">Email</h3>
            <p className="font-sans text-charcoal/70 group-hover:text-lime transition-colors break-all">info@thesidelinedgem.org</p>
            <DoodleLine className="absolute top-4 right-4 w-12 h-6 text-charcoal/20" />
          </a>

          {/* Phone */}
          <a 
            href="tel:+254715332313" 
            className="group relative bg-cream border-2 border-charcoal p-8 hover:border-lime transition-colors duration-300"
          >
            <h3 className="font-serif text-2xl text-charcoal mb-2">Phone</h3>
            <p className="font-sans text-charcoal/70 group-hover:text-lime transition-colors">+254 715 332 313</p>
            <DoodleCircle className="absolute top-4 right-4 w-8 h-8 text-orange/30" />
          </a>

          {/* Location */}
          <div className="group relative bg-cream border-2 border-charcoal p-8 hover:border-lime transition-colors duration-300">
            <h3 className="font-serif text-2xl text-charcoal mb-2">Location</h3>
            <p className="font-sans text-charcoal/70">Nairobi, Kenya</p>
            <p className="font-sans text-xs text-charcoal-muted mt-2">Available for collaborations, field visits & speaking engagements</p>
            <DoodleArrow className="absolute top-4 right-4 w-10 h-10 text-lime/30" />
          </div>
        </div>
      </section>

      {/* 3. WAYS TO COLLABORATE (Replaces Socials/Donate to avoid footer clash) */}
      <section className="border-t-2 border-charcoal bg-cream-dark py-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl text-charcoal mb-10 text-center">
            Ways to <span className="text-lime">Engage</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Research & Academia */}
            <div className="bg-cream border-2 border-charcoal p-6 hover:border-lime transition-colors duration-300 flex flex-col">
              <div className="w-10 h-10 border-2 border-orange flex items-center justify-center mb-4">
                <span className="font-serif text-xl text-orange">01</span>
              </div>
              <h3 className="font-serif text-xl text-charcoal mb-3">Research & Academia</h3>
              <p className="font-sans text-sm text-charcoal/70 leading-relaxed mb-4 flex-grow">
                Co-authoring papers, peer reviews, or exploring partnerships within the AFRIAK fellowship and indigenous knowledge systems.
              </p>
              <a href="mailto:info@thesidelinedgem.org?subject=Research%20Collaboration" className="text-xs uppercase tracking-widest text-lime hover:text-orange transition-colors">
                Inquire →
              </a>
            </div>

            {/* Speaking & Advocacy */}
            <div className="bg-cream border-2 border-charcoal p-6 hover:border-lime transition-colors duration-300 flex flex-col">
              <div className="w-10 h-10 border-2 border-orange flex items-center justify-center mb-4">
                <span className="font-serif text-xl text-orange">02</span>
              </div>
              <h3 className="font-serif text-xl text-charcoal mb-3">Speaking & Advocacy</h3>
              <p className="font-sans text-sm text-charcoal/70 leading-relaxed mb-4 flex-grow">
                Keynotes, panel discussions, KSL Bill advocacy, and workshops on disability inclusion and linguistic human rights.
              </p>
              <a href="mailto:info@thesidelinedgem.org?subject=Speaking%20Inquiry" className="text-xs uppercase tracking-widest text-lime hover:text-orange transition-colors">
                Invite Dziri →
              </a>
            </div>

            {/* Media & Press */}
            <div className="bg-cream border-2 border-charcoal p-6 hover:border-lime transition-colors duration-300 flex flex-col">
              <div className="w-10 h-10 border-2 border-orange flex items-center justify-center mb-4">
                <span className="font-serif text-xl text-orange">03</span>
              </div>
              <h3 className="font-serif text-xl text-charcoal mb-3">Media & Press</h3>
              <p className="font-sans text-sm text-charcoal/70 leading-relaxed mb-4 flex-grow">
                Interviews, podcast features, documentary collaborations, and press inquiries regarding CODA identity and Deaf culture.
              </p>
              <a href="mailto:info@thesidelinedgem.org?subject=Media%20Inquiry" className="text-xs uppercase tracking-widest text-lime hover:text-orange transition-colors">
                Request Interview →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FINAL COLLABORATION CTA */}
      <section className="py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto text-center border-2 border-dashed border-charcoal/30 p-10 md:p-16 relative">
          <DoodleCircle className="absolute -top-6 -left-6 w-12 h-12 text-lime/40" />
          <DoodleArrow className="absolute -bottom-6 -right-6 w-16 h-16 text-orange/40" />
          
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
            Let's <span className="text-orange">Build Together</span>
          </h2>
          <p className="font-sans text-charcoal/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Research collaborations, artistic partnerships, advocacy campaigns, or simply sharing this work with someone who needs to hear it. Every connection matters.
          </p>
          <a
            href="mailto:info@thesidelinedgem.org?subject=General%20Inquiry"
            className="inline-block px-8 py-4 bg-charcoal text-cream text-sm uppercase tracking-widest hover:bg-lime hover:text-charcoal transition-colors"
          >
            Start a Conversation
          </a>
        </div>
      </section>

      {/* Bottom Theme Strip */}
      <div className="h-2 w-full bg-gradient-to-r from-lime via-orange to-lime"></div>
    </main>
  );
}