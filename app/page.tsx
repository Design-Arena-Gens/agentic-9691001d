"use client";

import { LandZoneLogo } from "@/components/LandZoneLogo";

export default function HomePage() {
  return (
    <main>
      <div className="content">
        <span className="highlight">LandZone Minecraft</span>
        <h1>
          Modern, lebegő embléma egy prémium szerverélményhez
        </h1>
        <p>
          A LandZone logó egyszerre idézi meg a Minecraft blokkjait és egy futurisztikus
          neon hangulatot. Tökéletes választás egy egyedi, közösségbarát szerver márka
          kiemeléséhez.
        </p>
        <div className="logo-wrap">
          <LandZoneLogo />
        </div>
        <a className="cta" href="https://agentic-9691001d.vercel.app" target="_blank">
          Új LandZone identitás letöltése
        </a>
        <div className="badge">
          <span>
            #kreatív #modern #minecraft
          </span>
        </div>
      </div>
    </main>
  );
}
