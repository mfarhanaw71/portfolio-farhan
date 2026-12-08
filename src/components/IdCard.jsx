import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { createLanyard } from '../lib/lanyardPhysics';

// Isi QR. Ganti ke link yang mau dibuka saat discan (misal Linktree / Instagram).
const QR_URL = 'https://portfolio-farhan-phi4qvaqq-mfarhanaw71-6207.vercel.app/';

// Ukuran desain kartu (di layar kecil di-scale turun).
const DESIGN_W = 300;
const DESIGN_H = 440;
const CLIP_H = 30; // tinggi klip logam di atas kartu
const STRAP_W = 34; // lebar tali lanyard

function getDims() {
  const vw = window.innerWidth;
  const compact = vw < 640;
  const scale = compact ? 0.62 : 0.78;
  return {
    W: Math.max(280, Math.min(440, vw - 48)),
    scale,
    cardW: DESIGN_W * scale,
    cardH: DESIGN_H * scale,
    rope: compact ? 120 : 220, // jarak titik gantung klip dari atas area
    anchorY: compact ? 6 : -30, // di desktop tali mulai dari luar layar
  };
}

const sameDims = (a, b) =>
  a.W === b.W && a.scale === b.scale && a.rope === b.rope && a.anchorY === b.anchorY;

export default function IdCard() {
  const [dims, setDims] = useState(getDims);
  const [flipped, setFlipped] = useState(false);

  const worldRef = useRef(null);
  const cardRef = useRef(null);
  const edgeRef = useRef(null);
  const fillRef = useRef(null);
  const guideRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      const next = getDims();
      setDims((prev) => (sameDims(prev, next) ? prev : next));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const world = worldRef.current;
    const card = cardRef.current;
    const pathEls = [edgeRef.current, fillRef.current, guideRef.current];
    const { W, cardH, rope, anchorY } = dims;

    const sim = createLanyard({
      anchorX: W / 2,
      anchorY,
      ropeLength: rope - anchorY,
      linkLength: CLIP_H + cardH / 2,
      segments: 7,
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) sim.nudge(7); // goyang sedikit saat muncul

    const render = () => {
      const pts = sim.points;
      const n = pts.length - 1;
      const att = sim.attach;
      const vx = sim.body.x - att.x;
      const vy = sim.body.y - att.y;
      const len = Math.hypot(vx, vy) || 1;

      card.style.transform = `translate(${att.x}px, ${att.y}px) rotate(${sim.angle()}rad)`;

      // Ujung tali masuk sedikit ke dalam klip supaya sambungannya tertutup.
      const endX = att.x + (vx / len) * 8;
      const endY = att.y + (vy / len) * 8;

      let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < n; i++) {
        const c = pts[i];
        const ex = i === n - 1 ? endX : (c.x + pts[i + 1].x) / 2;
        const ey = i === n - 1 ? endY : (c.y + pts[i + 1].y) / 2;
        d += ` Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      }
      for (const el of pathEls) el.setAttribute('d', d);
    };

    // Loop animasi dengan timestep tetap (60 Hz), berhenti saat di luar layar.
    const STEP = 1000 / 60;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let visible = true;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      acc += Math.min(now - last, 100);
      last = now;
      while (acc >= STEP) {
        sim.step();
        acc -= STEP;
      }
      render();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(world);

    // Tarik & lepas.
    let down = null;
    const toWorld = (e) => {
      const r = world.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const p = toWorld(e);
      sim.grab(p.x, p.y);
      down = { id: e.pointerId, cx: e.clientX, cy: e.clientY, t: performance.now(), moved: false };
      card.style.cursor = 'grabbing';
    };
    const onMove = (e) => {
      if (!down || e.pointerId !== down.id) return;
      const p = toWorld(e);
      sim.drag(p.x, p.y);
      if (Math.hypot(e.clientX - down.cx, e.clientY - down.cy) > 6) down.moved = true;
    };
    const onUp = (e) => {
      if (!down || e.pointerId !== down.id) return;
      const wasTap = !down.moved && performance.now() - down.t < 500;
      down = null;
      sim.release();
      card.style.cursor = 'grab';
      if (wasTap) setFlipped((f) => !f);
    };

    card.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    render();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      card.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [dims]);

  const { W, scale, cardW, cardH, rope, anchorY } = dims;
  const worldH = rope + CLIP_H + cardH + 30;

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div ref={worldRef} className="relative" style={{ width: W, height: worldH }}>
        {/* Tali lanyard (digambar ulang setiap frame) */}
        <svg
          className="pointer-events-none absolute left-0 top-0 overflow-visible"
          width={W}
          height={worldH}
          aria-hidden="true"
        >
          <path ref={edgeRef} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={STRAP_W + 2} />
          <path ref={fillRef} fill="none" stroke="#0a0a10" strokeWidth={STRAP_W} />
          <path ref={guideRef} id="lanyard-guide" fill="none" stroke="none" />
          <text fontSize="11" fontWeight="800" letterSpacing="3" fill="rgba(255,255,255,0.8)">
            <textPath href="#lanyard-guide" startOffset="4%" dy="4">
              FARHAN WIBOWO • FARHAN WIBOWO • FARHAN WIBOWO • FARHAN WIBOWO
            </textPath>
          </text>
          <circle cx={W / 2} cy={anchorY} r="5" fill="#9ca3af" />
        </svg>

        {/* Klip + kartu: posisinya diatur oleh simulasi fisika */}
        <div
          ref={cardRef}
          role="button"
          tabIndex={0}
          aria-label="Kartu ID. Tarik untuk mengayun, klik untuk membalik dan melihat QR"
          onKeyDown={onKeyDown}
          className="absolute left-0 top-0 cursor-grab select-none outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          style={{
            width: cardW,
            marginLeft: -cardW / 2,
            transformOrigin: '50% 0',
            touchAction: 'none',
            perspective: 1400,
          }}
        >
          {/* Klip logam */}
          <div className="relative z-10 mx-auto h-[18px] w-12 rounded-sm bg-linear-to-b from-neutral-200 to-neutral-500" />
          <div className="absolute left-1/2 top-3 z-10 h-6 w-3.5 -translate-x-1/2 rounded-full border-2 border-neutral-300" />

          {/* Kartu dua sisi */}
          <div
            className="absolute left-1/2"
            style={{
              top: CLIP_H,
              width: DESIGN_W,
              height: DESIGN_H,
              marginLeft: -DESIGN_W / 2,
              transformOrigin: '50% 0',
              transformStyle: 'preserve-3d',
              transform: `scale(${scale}) rotateY(${flipped ? 180 : 0}deg)`,
              transition: 'transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)',
            }}
          >
            <Front />
            <Back />
          </div>
        </div>
      </div>

      <p className="mt-2 text-xs text-slate-500">Tarik kartunya, klik untuk membalik dan scan QR</p>
    </div>
  );
}

const faceStyle = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' };

function Front() {
  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-black/20 bg-[#e9e1cc] p-4 text-[#0c1a4b] shadow-2xl shadow-blue-500/25"
      style={faceStyle}
    >
      <div className="mx-auto mb-3 h-2 w-14 rounded-full bg-[#0c1a4b]/80" />

      <div className="mb-2 flex items-center justify-between text-[10px] font-bold">
        <span className="rounded-sm bg-[#0c1a4b] px-2 py-0.5 text-[#e9e1cc]">STUDENT</span>
        <span>UNIVERSITAS SRIWIJAYA</span>
      </div>

      <p className="mb-3 text-[40px] font-black leading-none tracking-tight">DEVELOPER</p>

      <div className="flex min-h-0 flex-1 gap-2">
        <div className="relative min-w-0 flex-1 overflow-hidden rounded-md">
          <img
            src="/farhanboy.jpeg"
            alt=""
            className="h-full w-full object-cover object-top"
            draggable={false}
          />
          <span className="absolute bottom-2 left-2 rounded-sm border border-[#0c1a4b] bg-[#e9e1cc] px-1.5 py-0.5 text-[10px] font-extrabold">
            MUHAMMAD FARHAN ARTA WIBOWO
          </span>
        </div>
        <span className="text-lg font-black tracking-wide [writing-mode:vertical-rl]">MANAJEMEN INFORMATIKA</span>
      </div>

      <div className="mt-3 flex items-end justify-between">
        <span className="text-3xl font-black leading-none">PORTFOLIO</span>
        <span className="text-[9px] font-semibold leading-tight">
          Don&apos;t repeat
          <br />
          yourself
        </span>
      </div>
    </div>
  );
}

function Back() {
  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-black/20 bg-[#e9e1cc] p-4 text-[#0c1a4b] shadow-2xl shadow-blue-500/25"
      style={{ ...faceStyle, transform: 'rotateY(180deg)' }}
    >
      <div className="mx-auto mb-3 h-2 w-14 rounded-full bg-[#0c1a4b]/80" />

      <div className="mb-3 flex items-center justify-between">
        <span className="-rotate-3 text-xl font-black italic leading-none">SCAN HERE</span>
        <span className="text-right text-[10px] font-extrabold leading-tight">
          UNIVERSITAS SRIWIJAYA
          <br />
          PALEMBANG
        </span>
      </div>

      <div className="flex min-h-0 flex-1 gap-2">
        <div className="flex flex-1 flex-col items-center rounded-lg bg-[#0c1f4d] p-4 text-center text-[#efe7d1]">
          <p className="text-lg font-extrabold leading-tight">CONNECT OUR</p>
          <p className="mb-3 text-sm font-semibold tracking-[0.25em]">&mdash; SOSMED &mdash;</p>
          <div className="rounded-md bg-[#efe7d1] p-2.5">
            <QRCodeSVG
              value={QR_URL}
              size={150}
              level="M"
              bgColor="#efe7d1"
              fgColor="#0a1640"
              title="QR code menuju portofolio Farhan"
            />
          </div>
        </div>
        <span className="text-[15px] font-black tracking-wide [writing-mode:vertical-rl]">
          MANAJEMEN INFORMATIKA
        </span>
      </div>

      <div className="mt-3 text-center">
        <p className="text-[15px] font-black leading-tight">MUHAMMAD FARHAN ARTA WIBOWO</p>
        <p className="mt-0.5 text-xs font-semibold">&mdash; Student Developer &mdash;</p>
      </div>
    </div>
  );
}