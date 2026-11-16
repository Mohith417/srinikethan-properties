export default function Enquire() {
  return (
    <section id="enquire" className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32">
      <div className="hairline border bg-coal/40 p-8 md:p-12">
        <p className="text-xs tracking-[0.45em] text-gold">ENQUIRE</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light text-ivory md:text-5xl">
          Talk to us about the land
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-mist">
          Three acres of revenue land near Devanahalli, at ₹24 Cr — ₹8 Cr per
          acre. Call or write for the survey sketch, the boundary
          reference or to arrange a site visit.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <a
            href="tel:+919663719001"
            className="hairline group border p-6 transition hover:border-gold"
          >
            <p className="text-[0.55rem] uppercase tracking-[0.32em] text-gold">
              Phone
            </p>
            <p className="mt-2 font-serif text-2xl font-light text-ivory transition group-hover:text-gold">
              +91 96637 19001
            </p>
          </a>

          <a
            href="mailto:srinikethanproperties@gmail.com"
            className="hairline group border p-6 transition hover:border-gold"
          >
            <p className="text-[0.55rem] uppercase tracking-[0.32em] text-gold">
              Email
            </p>
            <p className="mt-2 break-all font-serif text-xl font-light text-ivory transition group-hover:text-gold md:text-2xl">
              srinikethanproperties@gmail.com
            </p>
          </a>
        </div>

        <a
          href="/survey/survey-sketch.png"
          target="_blank"
          rel="noopener noreferrer"
          className="hairline mt-8 inline-block border px-6 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-ivory transition hover:border-gold hover:text-gold"
        >
          View the survey sketch
        </a>
      </div>
    </section>
  );
}
