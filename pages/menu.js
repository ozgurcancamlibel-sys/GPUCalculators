import { useEffect, useMemo, useRef, useState } from "react";

export default function Menu() {
  const tools = useMemo(
    () => [
      {
        key: "gpu.html",
        title: "GPU LLM Vram Calculator",
        path: "/tools/llmvramcalculator.html",
        desc: "Büyük dil modelleri (LLM) için gereken GPU belleğini (VRAM) kolayca hesaplayın.",
      },
      {
        key: "GPU Product Selector",
        title: "GPU Product Selector",
        path: "/tools/gpuproductselector.html",
        desc: "Yapay zeka, render veya HPC projelerinize en uygun GPU’yu seçin. Performans, VRAM, güç tüketimi ve fiyat dengesini tek ekranda karşılaştırın.",
      },
      {
        key: "network.html",
        title: "GPU Electricity Consumption Calculator",
        path: "/tools/gpuenerjicalculator.html",
        desc: "GPU’nuzun enerji tüketimini ve aylık elektrik maliyetini kolayca hesaplayın. Güç, kullanım süresi ve kWh fiyatına göre detaylı analiz yapın.",
      },
    ],
    []
  );

  const logoSrc =
    "data:image/png;base64, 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";

  const [sel, setSel] = useState(tools[0].key);
  const [menuHidden, setMenuHidden] = useState(false);

  const current = tools.find((x) => x.key === sel) || tools[0];

  // tıklanınca menüyü yukarı kaydır
  const handleSelect = (key) => {
    setSel(key);
    setMenuHidden(true);
  };

  // ESC ile geri menüye dön
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") setMenuHidden(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // arka plan animasyonu
  const canvasRef = useRef(null);
  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d", { alpha: true });
    let w = (c.width = window.innerWidth);
    let h = (c.height = window.innerHeight);
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    c.width = w * DPR;
    c.height = h * DPR;
    ctx.scale(DPR, DPR);

    const N = Math.floor((w * h) / 24000);
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));

    function step() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < N; i++) {
        const a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (let j = i + 1; j < N; j++) {
          const b = pts[j];
          const dx = a.x - b.x,
            dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 12000) {
            const alpha = Math.max(0, 1 - d2 / 12000);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(127,159,255,${0.25 * alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        ctx.beginPath();
        ctx.fillStyle = "rgba(79,127,255,.85)";
        ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="bg-canvas" />
      <div className={`shell fullscreen ${menuHidden ? "menu-hidden" : ""}`}>
        <header className="header">
          <img className="logo" src={logoSrc} alt="logo" />
          <h1 className="title">GPU Hesaplama Araçları</h1>
          <div className="spacer" />
          {menuHidden && (
            <button className="btn" onClick={() => setMenuHidden(false)}>
              ← Geri
            </button>
          )}
        </header>

        <section className="tools">
          {tools.map((t) => (
            <article
              key={t.key}
              className={`card ${sel === t.key ? "active" : ""}`}
              onClick={() => handleSelect(t.key)}
            >
              <h3 className="name">{t.title}</h3>
              <p className="desc">{t.desc}</p>
            </article>
          ))}
        </section>

        <section className="viewer">
          <iframe key={current.key} src={current.path} title={current.title} />
        </section>
      </div>
    </>
  );
}
