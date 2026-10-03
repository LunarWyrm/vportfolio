import { useEffect, useRef } from 'react';

// Wireframe Cube Particles
function CubeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const BASE_VERTS = [
      [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
      [-1,-1, 1],[1,-1, 1],[1,1, 1],[-1,1, 1],
    ];
    const EDGES = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7],
    ];

    const GREEN = { r: 74, g: 222, b: 128 };

    const origin = () => ({ x: canvas.width / 2, y: canvas.height / 2 });

    class Cube {
      constructor() { this.reset(true); }

      reset(init = false) {
        const o = origin();

        // Emit within narrow cone pointing left
        const spread = (Math.PI / 180) * 50;
        this.angle = (Math.PI) + (Math.random() - 0.5) * spread * 2;

        const speed = 0.6 + Math.random() * 0.9;
        this.vx = Math.cos(this.angle) * speed;
        this.vy = Math.sin(this.angle) * speed;

        this.x = o.x + (Math.random() - 0.5) * 8;
        this.y = o.y + (Math.random() - 0.5) * 8;

        if (init) {
          const t = Math.random();
          this.x = o.x - t * o.x;
          this.y = o.y + Math.sin(this.angle) * (t * o.x / Math.abs(this.vx || 1)) * speed;
        }

        // Rotation
        this.rx = Math.random() * Math.PI * 2;
        this.ry = Math.random() * Math.PI * 2;
        this.rz = Math.random() * Math.PI * 2;
        this.drx = (Math.random() - 0.5) * 0.012;
        this.dry = (Math.random() - 0.5) * 0.018;
        this.drz = (Math.random() - 0.5) * 0.008;
      }

      get progress() {
        const o = origin();
        return Math.max(0, Math.min(1, (o.x - this.x) / o.x));
      }

      get size() {
        return 8 + this.progress * 44;
      }

      get alpha() {
        const p = this.progress;
        if (p < 0.08) return p / 0.08 * 0.7;
        if (p > 0.85) return (1 - (p - 0.85) / 0.15) * 0.7;
        return 0.7 - p * 0.35; // slight fade as they grow
      }

      rotateVert(v) {
        let [x, y, z] = v;
        let y1 = y * Math.cos(this.rx) - z * Math.sin(this.rx);
        let z1 = y * Math.sin(this.rx) + z * Math.cos(this.rx);
        let x2 = x * Math.cos(this.ry) + z1 * Math.sin(this.ry);
        let z2 = -x * Math.sin(this.ry) + z1 * Math.cos(this.ry);
        let x3 = x2 * Math.cos(this.rz) - y1 * Math.sin(this.rz);
        let y3 = x2 * Math.sin(this.rz) + y1 * Math.cos(this.rz);
        return [x3 * this.size, y3 * this.size, z2 * this.size];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.rx += this.drx;
        this.ry += this.dry;
        this.rz += this.drz;
        if (this.x < -this.size * 3 || this.y < -this.size * 3 || this.y > canvas.height + this.size * 3) {
          this.reset(false);
        }
      }

      draw(ctx) {
        const a = this.alpha;
        if (a <= 0) return;
        const verts2d = BASE_VERTS.map(v => {
          const [rx, ry, rz] = this.rotateVert(v);
          return { x: this.x + rx, y: this.y + ry };
        });

        ctx.save();
        ctx.strokeStyle = `rgba(${GREEN.r},${GREEN.g},${GREEN.b},${a})`;
        ctx.lineWidth = 0.8 + this.progress * 1.4;
        ctx.shadowColor = `rgba(${GREEN.r},${GREEN.g},${GREEN.b},${a * 0.5})`;
        ctx.shadowBlur = 4 + this.progress * 10;
        ctx.beginPath();
        for (const [ai, bi] of EDGES) {
          ctx.moveTo(verts2d[ai].x, verts2d[ai].y);
          ctx.lineTo(verts2d[bi].x, verts2d[bi].y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    const cubes = Array.from({ length: 55 }, () => new Cube());

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cubes.sort((a, b) => a.progress - b.progress);
      for (const c of cubes) { c.update(); c.draw(ctx); }
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}

// NavTabs
const CLIP_NORMAL  = 'polygon(26px 0%, 100% 0%, calc(100% - 26px) 100%, 0% 100%)';
const CLIP_REVERSE = 'polygon(0% 0%, calc(100% - 26px) 0%, 100% 100%, 26px 100%)';

function NavTabs({ currentPage, handlePageChange }) {
  const pages = ['Home', 'Story', 'Art', 'Projects', 'Contact'];
  
  const tabRefs = useRef({});
  
  useEffect(() => {
            if (!onFocusTargetChange) return;

            const el = tabRefs.current[currentPage];
            if (!el) return;

            const rect = el.getBoundingClientRect();
            const target = {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
            };

            onFocusTargetChange(target);
          }, [currentPage]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
      zIndex: 10,
    }}>
      <CubeCanvas />

      <nav style={{
        position: 'relative',
        zIndex: 20,
        pointerEvents: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}>
        {pages.map((page, i) => {
          const active = currentPage === page;
          const flipped = i % 2 !== 0;
          const clip = flipped ? CLIP_REVERSE : CLIP_NORMAL;
          const rotate = flipped ? 'rotate(4deg)' : 'rotate(-4deg)';
          const offset = flipped ? 'translateX(32px)' : 'translateX(-32px)';

          return (
            <div
              key={page}
              ref={el => (tabRefs.current[page] = el)}
              style={{
                position: 'relative',
                transform: `${offset} ${rotate}`,
              }}
            >
              {/* Glow layer */}
              {active && (
                <div style={{
                  position: 'absolute',
                  inset: '-4px',
                  clipPath: clip,
                  background: 'linear-gradient(90deg, #22d3ee, #4ade80)',
                  filter: 'blur(7px)',
                  opacity: 1,
                  zIndex: 0,
                }} />
              )}

              {/* Tab */}
              <a
                href={`#${page.toLowerCase()}`}
                onClick={() => handlePageChange(page)}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'block',
                  width: '340px',
                  padding: '20px 60px',
                  clipPath: clip,
                  background: '#ffffff',
                  textDecoration: 'none',
                  textAlign: 'center',
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: '35px',
                  fontWeight: active ? 800 : 700,
                  letterSpacing: '-0.01em',
                  cursor: 'pointer',
                  filter: active
                    ? 'drop-shadow(0 0 18px rgba(34,211,238,0.7)) drop-shadow(0 0 32px rgba(74,222,128,0.45))'
                    : 'drop-shadow(0 3px 8px rgba(0,0,0,0.6))',
                  transition: 'filter 0.2s ease',
                }}
                onMouseEnter={e => {
                  if (!active) e.currentTarget.style.filter = 'drop-shadow(0 3px 14px rgba(34,211,238,0.3)) drop-shadow(0 3px 8px rgba(0,0,0,0.5))';
                }}
                onMouseLeave={e => {
                  if (!active) e.currentTarget.style.filter = 'drop-shadow(0 3px 8px rgba(0,0,0,0.6))';
                }}
              >
                <span
                  style={
                    active
                      ? {
                          background: "linear-gradient(90deg, #4ade80, #22d3ee)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                          textTransform: "uppercase",
                        }
                      : {
                          color: "#111111",
                          textTransform: "uppercase",
                        }
                  }
                >
                  {page}
                </span>

              </a>
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export default NavTabs;