import fs from "node:fs";
import path from "node:path";

// Home-page showcase modelled on greyorange.com/greymatter: a looping warehouse video
// in a rounded frame, then a "Trusted by leading brands" logo marquee.
//
// Assets live in /public and are optional — anything missing degrades gracefully:
//   public/showcase/hero.mp4 (and/or hero.webm)  background video
//   public/showcase/hero.jpg                      poster shown while the video loads
//   public/customers/<slug>.svg|png|webp           customer logo; without one the name is shown as a wordmark

// same order as the greymatter page; logos are white-on-transparent PNGs from greyorange.com
const CUSTOMERS = [
  { slug: "hm", name: "H&M" },
  { slug: "cos", name: "COS" },
  { slug: "nike", name: "Nike" },
  { slug: "plow-hearth", name: "Plow & Hearth" },
  { slug: "coupang", name: "Coupang" },
  { slug: "gxo", name: "GXO" },
  { slug: "walmart-canada", name: "Walmart Canada" },
  { slug: "farmacia-tei", name: "Farmacia Tei" },
  { slug: "apotek-hjartat", name: "Apotek Hjärtat" },
  { slug: "kenco", name: "Kenco" },
];

const pub = path.join(process.cwd(), "public");
const has = (p: string) => fs.existsSync(path.join(pub, p));
const firstOf = (dir: string, base: string, exts: string[]) =>
  exts.map((e) => `${dir}/${base}.${e}`).find(has);

export default function Showcase() {
  const mp4 = has("showcase/hero.mp4") ? "/showcase/hero.mp4" : undefined;
  const webm = has("showcase/hero.webm") ? "/showcase/hero.webm" : undefined;
  const poster = firstOf("showcase", "hero", ["jpg", "webp", "png"]);
  const logos = CUSTOMERS.map((c) => {
    const f = firstOf("customers", c.slug, ["svg", "png", "webp"]);
    return { ...c, src: f && `/${f}` };
  });
  // two copies back to back so the -50% translate loops seamlessly
  const track = [...logos, ...logos];

  return (
    <section className="showcase wrap">
      <div className="showcase-frame">
        {(mp4 || webm) && (
          <video className="showcase-video" autoPlay muted loop playsInline preload="metadata"
                 poster={poster ? `/${poster}` : undefined} aria-hidden>
            {webm && <source src={webm} type="video/webm" />}
            {mp4 && <source src={mp4} type="video/mp4" />}
          </video>
        )}
      </div>

      <div className="clients">
        <span className="clients-label">Trusted by leading brands</span>
        <div className="clients-marquee">
          <div className="clients-track">
            {track.map((c, i) => (
              <span key={i} className="client" aria-hidden={i >= logos.length || undefined}>
                {c.src
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={c.src} alt={c.name} loading="lazy" />
                  : <b>{c.name}</b>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
