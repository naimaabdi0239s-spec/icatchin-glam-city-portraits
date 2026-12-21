import { Pause, Play } from "lucide-react";
import { useState } from "react";

import compact from "@/assets/icon-compact.png.asset.json";
import kiss from "@/assets/icon-kiss.png.asset.json";
import lash from "@/assets/icon-lash.png.asset.json";
import lipstick from "@/assets/icon-lipstick.png.asset.json";

const items = [
  { text: "A little extra never hurt.", icon: kiss.url },
  { text: "Your glam era starts here.", icon: lash.url },
  { text: "Good makeup. Better entrances.", icon: compact.url },
  { text: "Caught looking fabulous.", icon: lipstick.url },
  { text: "Don’t blend in. Be iCatchin.", icon: kiss.url },
  { text: "Lashes first, questions later.", icon: lash.url },
  { text: "Your iCatchin glam awaits.", icon: compact.url },
  { text: "Blush now, blush forever.", icon: lipstick.url },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((item) => (
        <li key={item.text} className="flex items-center gap-8 pr-8">
          <span className="whitespace-nowrap font-display text-lg italic tracking-wide md:text-xl">
            {item.text}
          </span>
          <span
            aria-hidden
            className="icon-mask h-8 w-8 text-orchid"
            style={{ maskImage: `url(${item.icon})` }}
          />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="iCatchin Glam mottos" className="group relative overflow-hidden bg-plum py-5 text-cream">
      <div
        className="marquee-track group-hover:[animation-play-state:paused]"
        style={paused ? { animationPlayState: "paused" } : undefined}
      >
        <Row />
        <Row hidden />
      </div>
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? "Play scrolling text" : "Pause scrolling text"}
        className="absolute right-0 top-0 flex h-full w-12 items-center justify-center bg-plum text-cream/70 transition-colors hover:text-orchid"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </section>
  );
}
