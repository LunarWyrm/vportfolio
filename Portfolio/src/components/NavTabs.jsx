import { useEffect, useRef } from 'react';

// Wireframe Cube Particles
function CubeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const mobileQuery = window.matchMedia('(max-width: 700px)');
    let cubes = [];
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      if (cubes.length) {
        const cubeCount = mobileQuery.matches ? 28 : 55;
        if (cubes.length !== cubeCount) {
          cubes = Array.from({ length: cubeCount }, () => new Cube());
        } else {
          cubes.forEach((cube) => cube.reset(true));
        }
      }
    };
    resize();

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

        if (mobileQuery.matches) {
          this.vx = (Math.random() - 0.5) * 0.16;
          this.vy = 0.35 + Math.random() * 0.4;
          this.x = Math.random() * canvas.width;
          this.y = init ? Math.random() * canvas.height : -24;
          this.rx = Math.random() * Math.PI * 2;
          this.ry = Math.random() * Math.PI * 2;
          this.rz = Math.random() * Math.PI * 2;
          this.drx = (Math.random() - 0.5) * 0.004;
          this.dry = (Math.random() - 0.5) * 0.006;
          this.drz = (Math.random() - 0.5) * 0.003;
          return;
        }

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
        if (mobileQuery.matches) {
          return Math.max(0, Math.min(1, this.y / canvas.height));
        }

        const o = origin();
        return Math.max(0, Math.min(1, (o.x - this.x) / o.x));
      }

      get size() {
        if (mobileQuery.matches) return 16 + this.progress * 20;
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
        if (mobileQuery.matches) {
          if (this.y > canvas.height + this.size * 3) this.reset(false);
          if (this.x < -this.size * 3) this.x = canvas.width + this.size * 3;
          if (this.x > canvas.width + this.size * 3) this.x = -this.size * 3;
        } else if (this.x < -this.size * 3 || this.y < -this.size * 3 || this.y > canvas.height + this.size * 3) {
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

    cubes = Array.from({ length: mobileQuery.matches ? 28 : 55 }, () => new Cube());
    window.addEventListener('resize', resize);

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

  return (
    <>
      {currentPage === 'Home' && (
        <div className="home-cube-overlay">
          <CubeCanvas />
        </div>
      )}
      <div className={`portfolio-nav-overlay${currentPage === 'Home' ? ' home-nav-overlay' : ''}`}>

      <nav className="portfolio-nav">
        {pages.map((page, index) => {
          const active = currentPage === page;
          const flipped = index % 2 !== 0;
          const clip = flipped ? CLIP_REVERSE : CLIP_NORMAL;

          return (
            <div
              key={page}
              className={`portfolio-nav-item${currentPage === 'Home' ? ` home-nav-item home-nav-item-${index}` : ''}`}
            >
              {/* Glow layer */}
              {active && (
                <div
                  className="portfolio-nav-glow"
                  style={{ clipPath: clip }}
                />
              )}

              {/* Tab */}
              <a
                href={`#${page.toLowerCase()}`}
                onClick={(event) => {
                  event.preventDefault();
                  handlePageChange(page);
                  window.history.replaceState(null, '', `#${page.toLowerCase()}`);
                }}
                className={`portfolio-nav-link${active ? ' active' : ''}`}
                style={{ clipPath: clip }}
              >
                <span>
                  {page}
                </span>

              </a>
            </div>
          );
        })}
      </nav>
      </div>
    </>
  );
}

export default NavTabs;