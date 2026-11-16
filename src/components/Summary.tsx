const MAPS_URL =
  "https://www.google.com/maps/place/13%C2%B014'44.8%22N+77%C2%B035'27.6%22E/@13.2457767,77.5884168,848m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d13.2457767!4d77.5909917?hl=en&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D";

const land = [
  "3 acres of revenue land near Devanahalli, Karnataka.",
  "100% general property, held as one parcel.",
  "Suitable for planning villas, apartments or a gated layout, subject to statutory approvals and land-use conversion.",
  "GPS 13.2458° N · 77.5910° E.",
  "The gold outline on the map is an owner reference.",
];

// Ordered nearest first, so the list reads as a proximity ladder.
const stops = [
  { name: "IVC Road", km: "3 km", time: "6 min" },
  { name: "Amity University Bengaluru", km: "5.9 km", time: "10 min" },
  { name: "DC Office, Bengaluru Rural", km: "6.9 km", time: "13 min" },
  { name: "Foxconn campus", km: "12.6 km", time: "22 min" },
  { name: "Kempegowda International Airport", km: "13.6 km straight-line", time: "28 min" },
  { name: "Presidency University", km: "19 km", time: "33 min" },
  { name: "Chanakya University", km: "approx. 20 km" },
];

const reasons = [
  ["Airport corridor", "13.6 km straight-line to Kempegowda International Airport."],
  ["Industry next door", "Foxconn is 12.6 km by road; KIADB Aerospace Park sits at Doddaballapura in the same corridor."],
  ["Education cluster", "Amity at 5.9 km, with Presidency and Chanakya inside about 20 km."],
  ["Civic access", "The district headquarters for Bengaluru Rural is 6.9 km away."],
];

export default function Summary() {
  return (
    <section id="summary" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <p className="text-xs tracking-[0.45em] text-gold">THE BRIEF</p>
      <h2 className="mt-4 max-w-4xl font-serif text-4xl font-light text-ivory md:text-6xl">
        Three acres in North Bengaluru&apos;s airport corridor
      </h2>
      <p className="mt-6 max-w-2xl leading-relaxed text-mist">
        Revenue land near Devanahalli at ₹24 Cr for three acres — ₹8 Cr per
        acre. The airport, three universities, the district
        headquarters and an industrial campus are all within a short drive — the
        ingredients that have pulled North Bengaluru outward.
      </p>

      <div className="hairline mt-12 flex flex-wrap items-end justify-between gap-8 border bg-coal/40 px-7 py-8 md:px-10">
        <div>
          <p className="text-[0.55rem] uppercase tracking-[0.4em] text-gold">
            Quoted price
          </p>
          <p className="mt-2 font-serif text-5xl font-light text-ivory md:text-6xl">
            ₹8 Cr
          </p>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-gold">
            Per acre
          </p>
        </div>
        <div className="flex flex-wrap gap-10">
          <div>
            <p className="font-serif text-2xl font-light text-gold">₹24 Cr</p>
            <p className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-mist">
              For 3 acres
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-light text-gold">3 acres</p>
            <p className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-mist">
              One holding
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-light text-gold">100%</p>
            <p className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-mist">
              General property
            </p>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className="font-serif text-2xl text-ivory md:text-3xl">The land</h3>
          <ul className="mt-6 space-y-4">
            {land.map((item) => (
              <li key={item} className="hairline flex gap-4 border-b pb-4 text-sm leading-relaxed text-mist">
                <span className="mt-2 h-px w-6 shrink-0 bg-gold/60" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-2xl text-ivory md:text-3xl">
            How close everything is
          </h3>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-mist">
            Nearest first
          </p>
          <ol className="mt-5">
            {stops.map((s) => (
              <li
                key={s.name}
                className="relative flex items-center justify-between gap-4 border-l border-gold/25 py-3 pl-5 last:border-l-transparent"
              >
                <span
                  className="absolute -left-[3px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-gold"
                  aria-hidden
                />
                <span className="text-sm text-ivory">{s.name}</span>
                <span className="shrink-0 text-right">
                  <span
                    aria-hidden={!s.time}
                    className="block font-serif text-base text-gold"
                  >
                    {s.time ?? "\u00A0"}
                  </span>
                  <span className="block text-[0.55rem] uppercase tracking-[0.16em] text-mist">
                    {s.km}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-16">
        <h3 className="font-serif text-2xl text-ivory md:text-3xl">Why this land</h3>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {reasons.map(([title, body]) => (
            <div key={title} className="hairline border bg-coal/40 p-6">
              <p className="text-[0.58rem] uppercase tracking-[0.28em] text-gold">{title}</p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-3">
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gold px-6 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-obsidian transition hover:bg-gold-soft"
        >
          Open in Google Maps
        </a>
        <a
          href="#concept"
          className="hairline border px-6 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-ivory transition hover:border-gold hover:text-gold"
        >
          See the concept
        </a>
      </div>

      <p className="mt-8 max-w-2xl text-xs leading-relaxed text-mist">
        Road distances verified on Google Maps.
      </p>
    </section>
  );
}
