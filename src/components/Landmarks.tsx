import Image from "next/image";
import { landmarks, localities, type Landmark } from "@/data/landmarks";

function fmt(n: number) {
  return n.toFixed(1).replace(/\.0$/, "");
}

function figure(l: Landmark) {
  if (l.minutes !== undefined) {
    const small =
      l.roadKm !== undefined
        ? `${fmt(l.roadKm)} km by road`
        : l.straightKm !== undefined
          ? `${fmt(l.straightKm)} km straight-line`
          : "";
    return { big: `${l.minutes} min`, small };
  }
  if (l.straightKm !== undefined) {
    return { big: `${fmt(l.straightKm)} km`, small: "straight-line" };
  }
  if (l.roadKm !== undefined) {
    return {
      big: `${fmt(l.roadKm)} km`,
      small: l.approx ? "by road · approx." : "by road",
    };
  }
  return null;
}

export default function Landmarks() {
  return (
    <section id="location" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <p className="text-xs tracking-[0.45em] text-gold">NEARBY</p>
      <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light text-ivory md:text-6xl">
        Localities &amp; amenities
      </h2>
      <p className="mt-5 max-w-xl leading-relaxed text-mist">
        Road distances from the plot, verified on Google Maps.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {localities.map((place) => (
          <span
            key={place}
            className="hairline border px-4 py-2 text-[0.6rem] uppercase tracking-[0.25em] text-mist"
          >
            {place}
          </span>
        ))}
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {landmarks.map((l) => {
          const fig = figure(l);
          return (
            <article key={l.slug} className="group hairline border bg-obsidian">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={l.image}
                  alt={l.name}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
                {l.imageNote && (
                  <span className="absolute left-3 top-3 bg-obsidian/70 px-2 py-1 text-[0.58rem] tracking-[0.25em] text-ivory/80 uppercase">
                    {l.imageNote}
                  </span>
                )}
              </div>
              <div className="flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="font-serif text-xl leading-snug text-ivory md:text-2xl">{l.name}</p>
                  <p className="mt-2 text-[0.65rem] tracking-[0.2em] text-mist uppercase">{l.place}</p>
                </div>
                {fig && (
                  <div className="shrink-0 text-right">
                    <p className="font-serif text-4xl font-light text-gold">{fig.big}</p>
                    <p className="mt-1 text-[0.6rem] tracking-[0.2em] text-mist uppercase">
                      {fig.small}
                    </p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
