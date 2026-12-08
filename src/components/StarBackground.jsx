import { useEffect, useRef } from 'react';

export default function StarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let stars = [];
    let shooting = [];
    let nextShot = 0;
    let raf = 0;

    const init = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.floor((w * h) / (w < 640 ? 14000 : 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3,
        a: Math.random() * 0.6 + 0.25,
        speed: Math.random() * 0.002 + 0.0005,
        phase: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.03 + 0.005,
      }));
    };

    const spawnShot = (now) => {
      shooting.push({
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.4,
        vx: 7,
        vy: 4.5,
        life: 1,
      });
      nextShot = now + 4000 + Math.random() * 5000;
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const twinkle = reduceMotion ? 1 : 0.6 + 0.4 * Math.sin(now * s.speed + s.phase);
        ctx.globalAlpha = s.a * twinkle;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduceMotion) {
          s.y += s.drift;
          if (s.y > h + 2) s.y = -2;
        }
      }
      ctx.globalAlpha = 1;

      if (!reduceMotion) {
        if (now > nextShot) spawnShot(now);

        shooting = shooting.filter((s) => s.life > 0 && s.x < w + 100 && s.y < h + 100);
        for (const s of shooting) {
          const tx = s.x - s.vx * 9;
          const ty = s.y - s.vy * 9;
          const g = ctx.createLinearGradient(s.x, s.y, tx, ty);
          g.addColorStop(0, `rgba(255,255,255,${s.life})`);
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.012;
        }
        raf = requestAnimationFrame(draw);
      }
    };

    init();
    nextShot = performance.now() + 2500;
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', init);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 48% 40% at 14% 20%, rgba(124,58,237,0.14), transparent 72%), radial-gradient(ellipse 44% 38% at 88% 72%, rgba(109,40,217,0.10), transparent 72%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}