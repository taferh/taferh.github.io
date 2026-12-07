import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { about, blog, home, person, work } from "@/resources";
import { getPosts } from "@/utils/utils";
import { MOTIF_STRUCTURE } from "@/resources/motif";
import { arcGeometry, arcSvg } from "@/utils/arcs";

// Runs once per key at build time; the export writes out/og/<key>.png.
export const dynamic = "force-static";
export const dynamicParams = false;

function titles(): Record<string, string> {
  const t: Record<string, string> = {
    home: home.title,
    about: about.title,
    blog: blog.title,
    work: work.title,
  };
  for (const p of getPosts(["src", "app", "blog", "posts"])) t[`blog-${p.slug}`] = p.metadata.title;
  for (const p of getPosts(["src", "app", "work", "projects"])) t[`work-${p.slug}`] = p.metadata.title;
  return t;
}

export function generateStaticParams() {
  return Object.keys(titles()).map((key) => ({ image: `${key}.png` }));
}

// Fonts come from Google Fonts at build time; without network the image
// falls back to the renderer's built-in font instead of failing.
async function loadFont(family: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`)).text();
    const url = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

// The site's lab-notebook colours: paper, ink, and indigo for the arcs.
const PAPER = "#F5F1E8";
const INK = "#1D1B17";
const MUTED = "#6E6758";
const INDIGO = "#3B46A0";

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  const title = titles()[image.replace(/\.png$/, "")] ?? home.title;

  // Read the avatar from disk: the live site does not exist during the build.
  const avatarFile = await readFile(path.join(process.cwd(), "public", person.avatar));
  const ext = path.extname(person.avatar).slice(1).replace("jpg", "jpeg");
  const avatar = `data:image/${ext};base64,${avatarFile.toString("base64")}`;
  const [serif, sans] = await Promise.all([
    loadFont("Source+Serif+4:wght@500"),
    loadFont("Geist:wght@400"),
  ]);
  const fonts = [
    ...(serif ? [{ name: "Serif", data: serif, style: "normal" as const }] : []),
    ...(sans ? [{ name: "Sans", data: sans, style: "normal" as const }] : []),
  ];
  const motif = arcGeometry(MOTIF_STRUCTURE);
  const arcs = `data:image/svg+xml;utf8,${encodeURIComponent(arcSvg(MOTIF_STRUCTURE, INDIGO, 7))}`;
  // Long post titles get a smaller font so they fit in three lines.
  const titleSize = title.length > 60 ? 60 : title.length > 35 ? 76 : 92;

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "56px 80px", background: PAPER, color: INK, fontFamily: "Sans" }}>
      <img src={arcs} style={{ height: 88, width: (88 * motif.width) / motif.height, opacity: 0.85 }} />
      <span style={{ fontFamily: "Serif", fontSize: titleSize, lineHeight: 1.12, letterSpacing: "-0.02em", textWrap: "balance" }}>
        {title}
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <img src={avatar} style={{ width: 112, height: 112, objectFit: "cover", borderRadius: "100%" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 44, lineHeight: 1 }}>{person.name}</span>
          <span style={{ fontSize: 28, lineHeight: 1, color: MUTED }}>{person.role}</span>
        </div>
      </div>
    </div>,
    {
      // 1200x627 is the size LinkedIn shows without cropping.
      width: 1200,
      height: 627,
      fonts: fonts.length ? fonts : undefined,
    },
  );
}
