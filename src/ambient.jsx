// Ambient background — a slow, low-opacity orbital/neural visual that suggests
// a "cortex" without being a literal brain. Intensity: off | subtle | lively.

function Ambient({ intensity, theme, accent }) {
  const canvasRef = React.useRef(null);
  const rafRef = React.useRef(null);

  React.useEffect(() => {
    if (intensity === 'off') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Node field — points arranged in concentric rings that drift slowly.
    const ringCount = intensity === 'lively' ? 5 : 4;
    const perRing = intensity === 'lively' ? 22 : 16;
    const nodes = [];
    for (let r = 0; r < ringCount; r++) {
      for (let i = 0; i < perRing; i++) {
        const t = (i / perRing) * Math.PI * 2;
        nodes.push({
          ring: r,
          baseAngle: t,
          radiusFactor: 0.18 + r * 0.13,
          speed: (0.00018 + r * 0.00008) * (r % 2 === 0 ? 1 : -1),
          phase: Math.random() * Math.PI * 2,
          twinkle: 0.6 + Math.random() * 0.4
        });
      }
    }

    const start = performance.now();
    const draw = (now) => {
      const elapsed = (now - start);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const baseR = Math.min(w, h);

      // Faint concentric rings
      const ringAlpha = theme === 'dark' ? 0.045 : 0.06;
      ctx.lineWidth = 1;
      for (let r = 0; r < ringCount; r++) {
        ctx.beginPath();
        const rad = baseR * (0.18 + r * 0.13);
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = theme === 'dark'
          ? `rgba(170,180,210,${ringAlpha})`
          : `rgba(40,40,50,${ringAlpha})`;
        ctx.stroke();
      }

      // Connect close nodes within a ring (cobweb-y)
      ctx.lineWidth = 0.6;
      const positions = nodes.map(n => {
        const a = n.baseAngle + elapsed * n.speed + n.phase * 0.0001;
        const r = baseR * n.radiusFactor;
        return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, n };
      });

      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          if (positions[i].n.ring !== positions[j].n.ring) continue;
          const dx = positions[i].x - positions[j].x;
          const dy = positions[i].y - positions[j].y;
          const d = Math.hypot(dx, dy);
          const maxD = baseR * 0.09;
          if (d < maxD) {
            const a = (1 - d / maxD) * (theme === 'dark' ? 0.18 : 0.14);
            ctx.strokeStyle = hexToRgba(accent, a * 0.45);
            ctx.beginPath();
            ctx.moveTo(positions[i].x, positions[i].y);
            ctx.lineTo(positions[j].x, positions[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const p of positions) {
        const tw = 0.5 + 0.5 * Math.sin(elapsed * 0.0008 + p.n.phase);
        const alpha = (theme === 'dark' ? 0.6 : 0.45) * p.n.twinkle * (0.6 + tw * 0.4);
        ctx.fillStyle = hexToRgba(accent, alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [intensity, theme, accent]);

  if (intensity === 'off') {
    return null;
  }

  return (
    <div className="ambient" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-canvas" />
      <div className="ambient-vignette" />
    </div>
  );
}

function hexToRgba(hex, a) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

window.Ambient = Ambient;
