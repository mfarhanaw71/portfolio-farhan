// Simulasi tali + kartu sederhana (verlet integration), tanpa library.
// Satuan: piksel. Satu step = 1/60 detik.

const GRAVITY = 0.9; // px per step^2 (sekitar 3200 px/s^2)
const ITERATIONS = 24; // makin banyak, tali makin kaku
const MAX_SPEED = 45; // batas kecepatan per step supaya tidak meledak
const FOLLOW = 0.35; // seberapa cepat kartu mengikuti kursor saat ditarik

const ROPE_W = 1; // inverse mass tali
const ATTACH_W = 0.6; // titik klip
const BODY_W = 0.12; // badan kartu (berat)

function satisfy(a, b, rest) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 0.0001;
  const wsum = a.w + b.w;
  if (wsum === 0) return;
  const diff = (dist - rest) / dist;
  const ca = (diff * a.w) / wsum;
  const cb = (diff * b.w) / wsum;
  a.x += dx * ca;
  a.y += dy * ca;
  b.x -= dx * cb;
  b.y -= dy * cb;
}

export function createLanyard({ anchorX, anchorY, ropeLength, linkLength, segments = 7 }) {
  const segLen = ropeLength / segments;

  const points = [];
  for (let i = 0; i <= segments; i++) {
    const y = anchorY + segLen * i;
    points.push({ x: anchorX, y, px: anchorX, py: y, w: i === 0 ? 0 : ROPE_W, damp: 0.992 });
  }
  const anchor = points[0];
  const attach = points[segments];
  attach.w = ATTACH_W;

  const bodyY = attach.y + linkLength;
  const body = { x: anchorX, y: bodyY, px: anchorX, py: bodyY, w: BODY_W, damp: 0.996 };

  let grabbed = false;
  let offX = 0;
  let offY = 0;
  const target = { x: body.x, y: body.y };

  const integrate = (p) => {
    const vx = (p.x - p.px) * p.damp;
    const vy = (p.y - p.py) * p.damp;
    p.px = p.x;
    p.py = p.y;
    p.x += vx;
    p.y += vy + GRAVITY;
  };

  const limitSpeed = (p) => {
    const vx = p.x - p.px;
    const vy = p.y - p.py;
    const speed = Math.hypot(vx, vy);
    if (speed > MAX_SPEED) {
      const k = MAX_SPEED / speed;
      p.px = p.x - vx * k;
      p.py = p.y - vy * k;
    }
  };

  return {
    points,
    attach,
    body,

    step() {
      for (let i = 1; i < points.length; i++) integrate(points[i]);

      if (grabbed) {
        // Jangkauan maksimum = tali + sambungan ke badan kartu.
        const reach = ropeLength + linkLength - 2;
        let dx = target.x - anchor.x;
        let dy = target.y - anchor.y;
        const d = Math.hypot(dx, dy);
        if (d > reach) {
          dx *= reach / d;
          dy *= reach / d;
        }
        body.px = body.x;
        body.py = body.y;
        body.x += (anchor.x + dx - body.x) * FOLLOW;
        body.y += (anchor.y + dy - body.y) * FOLLOW;
        body.w = 0;
      } else {
        integrate(body);
        body.w = BODY_W;
      }

      for (let it = 0; it < ITERATIONS; it++) {
        for (let i = 0; i < segments; i++) satisfy(points[i], points[i + 1], segLen);
        satisfy(attach, body, linkLength);
      }

      for (let i = 1; i < points.length; i++) limitSpeed(points[i]);
      if (!grabbed) limitSpeed(body);
    },

    grab(x, y) {
      grabbed = true;
      offX = body.x - x;
      offY = body.y - y;
      target.x = body.x;
      target.y = body.y;
    },

    drag(x, y) {
      target.x = x + offX;
      target.y = y + offY;
    },

    release() {
      grabbed = false;
      body.w = BODY_W;
    },

    // Dorong kartu sedikit ke samping (px per step).
    nudge(vx) {
      body.px -= vx;
    },

    // Sudut kartu (radian) searah putaran CSS rotate().
    angle() {
      return Math.atan2(-(body.x - attach.x), body.y - attach.y);
    },
  };
}