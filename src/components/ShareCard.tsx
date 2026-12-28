import { company } from "@/data/siteData";

/**
 * The 1200x630 picture shown when a page is shared on WhatsApp, LinkedIn or Facebook.
 * Takumi draws it during the build (scripts/prerender-site.mjs). It never runs in the browser,
 * so it uses inline styles and image names that the build script maps to files.
 */
export interface ShareCardProps {
  title: string;
  /** Short facts under the title. */
  facts?: string[];
  /** One dish: a product. Several: the home page, first one in the middle. */
  dishes?: string[];
  /** Photo for every page that is not about a product. */
  photo?: string;
}

const cloth = "#035A2C";
const haldi = "#F4B81C";
const leaf = "#A3C636";
const mist = "#F3F6F1";

const titleSize = (length: number) => {
  if (length <= 16) return 104;
  if (length <= 34) return 82;
  if (length <= 52) return 68;
  if (length <= 75) return 57;
  return 49;
};

/** The site font has no lowered digits (P₂O₅), so draw them as small ordinary ones. */
const Formula = ({ text }: { text: string }) => (
  <>
    {text.split(/([₀-₉]+)/).map((part, i) => (i % 2
      ? <span key={i} style={{ position: "relative", top: 6, fontSize: 20 }}>{part.normalize("NFKD")}</span>
      : part))}
  </>
);

/** Hollow tied dots, evenly spaced around a circle. */
const Ring = ({ center, radius, color }: { center: number; radius: number; color: string }) => {
  const count = Math.round((2 * Math.PI * radius) / 23);
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * 2 * Math.PI;
        return <circle key={i} cx={center + radius * Math.cos(angle)} cy={center + radius * Math.sin(angle)} r="5.5" fill="none" stroke={color} strokeWidth="3.5" />;
      })}
    </>
  );
};

const Round = ({ src, size, x, y }: { src: string; size: number; x: number; y: number }) => (
  <img src={src} width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, objectFit: "cover" }} />
);

const Dishes = ({ dishes }: { dishes: string[] }) => {
  const [main, ...others] = dishes;
  const box = 640;
  const center = box / 2;
  const mainSize = others.length ? 264 : 400;
  const rings = others.length ? [262, 285, 308] : [220, 244, 268];
  return (
    <div style={{ position: "absolute", right: others.length ? -72 : -40, top: -5, width: box, height: box, display: "flex" }}>
      <svg width={box} height={box} viewBox={`0 0 ${box} ${box}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {rings.map((radius, i) => <Ring key={radius} center={center} radius={radius} color={[mist, leaf, haldi][i]} />)}
      </svg>
      <Round src={main} size={mainSize} x={center} y={center} />
      {others.map((dish, i) => {
        const angle = (i / others.length) * 2 * Math.PI - Math.PI / 2;
        return <Round key={dish} src={dish} size={72} x={center + 198 * Math.cos(angle)} y={center + 198 * Math.sin(angle)} />;
      })}
    </div>
  );
};

/** The photo beside a strip of dots, like the page heroes. */
const PhotoSide = ({ photo }: { photo: string }) => (
  <div style={{ position: "absolute", right: 0, top: 0, width: 520, height: 630, display: "flex" }}>
    <svg width="66" height="630" viewBox="0 0 66 630">
      {Array.from({ length: 29 }, (_, i) => (i % 2 ? [33] : [11, 55]).map((x) => (
        <circle key={`${i}-${x}`} cx={x} cy={7 + i * 22} r="4.5" fill="none" stroke={haldi} strokeWidth="3" />
      )))}
    </svg>
    <img src={photo} width={454} height={630} style={{ width: 454, height: 630, objectFit: "cover" }} />
  </div>
);

export const ShareCard = ({ title, facts = [], dishes, photo }: ShareCardProps) => (
  <div style={{ position: "relative", display: "flex", width: 1200, height: 630, overflow: "hidden", backgroundColor: cloth, color: "#ffffff", fontFamily: "Hind Vadodara" }}>
    {dishes ? <Dishes dishes={dishes} /> : photo && <PhotoSide photo={photo} />}
    <div style={{ position: "absolute", left: 56, top: 48, width: 574, height: 534, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 68, height: 68, borderRadius: 68, backgroundColor: "#ffffff" }}>
          <img src="logo" width={48} height={48} style={{ width: 48, height: 48, objectFit: "contain" }} />
        </div>
        <span style={{ fontFamily: "'Baloo Bhai 2'", fontWeight: 800, fontSize: 38, lineHeight: 1 }}>{company.name}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontFamily: "'Baloo Bhai 2'", fontWeight: 800, fontSize: dishes && dishes.length > 1 ? 62 : titleSize(title.length), lineHeight: 1.02, letterSpacing: "-0.02em", textWrapStyle: "balance" } as React.CSSProperties}>{title}</div>
        {facts.map((fact) => <div key={fact} style={{ fontWeight: 600, fontSize: 32, lineHeight: 1.15 }}><Formula text={fact} /></div>)}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
        <span style={{ fontFamily: "'Baloo Bhai 2'", fontWeight: 800, fontSize: 46, lineHeight: 1, color: haldi }}>{company.phoneDisplay}</span>
        <span style={{ fontWeight: 600, fontSize: 28, lineHeight: 1 }}>jkfertilizers.com</span>
      </div>
    </div>
  </div>
);
