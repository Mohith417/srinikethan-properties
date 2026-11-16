import Image from "next/image";

type FrameProps = {
  src: string;
  alt: string;
  caption: string;
  sizes: string;
  className?: string;
};

function Frame({ src, alt, caption, sizes, className = "" }: FrameProps) {
  return (
    <figure
      className={`group hairline relative overflow-hidden border bg-coal ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition duration-[900ms] group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent" />
      <span className="absolute left-4 top-4 border border-gold/40 bg-obsidian/60 px-2 py-1 text-[0.55rem] tracking-[0.28em] text-gold-soft uppercase">
        Concept
      </span>
      <figcaption className="absolute inset-x-4 bottom-4">
        <p className="font-serif text-lg leading-snug text-ivory md:text-xl">
          {caption}
        </p>
        <p className="mt-1.5 text-[0.58rem] tracking-[0.14em] text-mist uppercase">
          Illustrative concept only.
        </p>
      </figcaption>
    </figure>
  );
}

export default function Concept() {
  return (
    <section
      id="concept"
      className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32"
    >
      <p className="text-xs tracking-[0.45em] text-gold">CONCEPT</p>
      <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light text-ivory md:text-6xl">
        Planning three acres
      </h2>
      <p className="mt-5 max-w-xl leading-relaxed text-mist">
        Three acres is enough room to plan properly. These renders sketch how a
        holding this size could be organised — a layout that keeps a shared green
        at its centre, and a lane running along
        the boundary with fields beyond. They are concepts, not commitments: the
        land is revenue land, and any development depends on statutory
        approvals.
      </p>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <Frame
          src="/concept/concept-villas-aerial.webp"
          alt="Illustrative concept render of villas with terraced roofs around a shared green"
          caption="Terraced villas around a shared green"
          sizes="(min-width:768px) 66vw, 100vw"
          className="aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:h-full"
        />
        <Frame
          src="/concept/concept-layout.webp"
          alt="Illustrative concept render of a possible villa layout seen from above"
          caption="A possible internal layout"
          sizes="(min-width:768px) 33vw, 100vw"
          className="aspect-[4/3]"
        />
        <Frame
          src="/concept/concept-neighbourhood.webp"
          alt="Illustrative concept render of an arrival court and gate"
          caption="Arrival court and frontage"
          sizes="(min-width:768px) 33vw, 100vw"
          className="aspect-[4/3]"
        />
        <Frame
          src="/concept/concept-surroundings.webp"
          alt="Illustrative concept render of a lane between fields and a boundary wall"
          caption="Fields and a village lane"
          sizes="(min-width:768px) 100vw, 100vw"
          className="aspect-[16/9] md:col-span-3 md:aspect-[21/9]"
        />
      </div>

      <p className="mt-6 max-w-2xl text-xs leading-relaxed text-mist">
        These images are illustrative concepts only. They are not a commitment,
        and no villa, road or gate shown here exists on the land today.
      </p>
    </section>
  );
}
