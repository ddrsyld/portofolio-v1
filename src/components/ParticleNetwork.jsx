import React, { useEffect, useRef } from 'react';

export default function ParticleNetwork({ isDark: propIsDark }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const isDarkCurrent = () => {
      if (typeof propIsDark === 'boolean') return propIsDark;
      return document.documentElement.classList.contains('dark');
    };

    let isDark = isDarkCurrent();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const observer = new MutationObserver(() => {
      isDark = isDarkCurrent();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    let animationFrameId;
    let width = 0;
    let height = 0;

    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      normX: 0,
      normY: 0,
      smoothNormX: 0,
      smoothNormY: 0,
      radius: 165,
      active: false
    };

    let particles = [];

    const initParticles = () => {
      const count = Math.floor(Math.min(72, Math.max(32, (width * height) / 16500)));
      particles = [];

      for (let i = 0; i < count; i++) {
        const depth = Math.random() * 0.95 + 0.4; // 0.4 (far) to 1.35 (near)
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42 * depth,
          vy: (Math.random() - 0.5) * 0.42 * depth,
          depth,
          size: (Math.random() * 1.4 + 1.1) * depth,
          baseAlpha: (Math.random() * 0.35 + 0.25) * Math.min(1, depth),
          isDiamond: i % 5 === 0
        });
      }
    };

    const handleResize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initParticles();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        mouse.targetX = e.clientX - rect.left;
        mouse.targetY = e.clientY - rect.top;
        mouse.normX = (mouse.targetX / Math.max(1, width) - 0.5) * 2;
        mouse.normY = (mouse.targetY / Math.max(1, height) - 0.5) * 2;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const maxLineDist = 140;

    const render = () => {
      const nodeColor = isDark ? '255, 255, 255' : '18, 18, 18';
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.14;
        mouse.y += (mouse.targetY - mouse.y) * 0.14;
        mouse.smoothNormX += (mouse.normX - mouse.smoothNormX) * 0.08;
        mouse.smoothNormY += (mouse.normY - mouse.smoothNormY) * 0.08;

        const glowGrad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius * 1.5
        );
        glowGrad.addColorStop(0, isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.035)');
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(0, 0, width, height);
      } else {
        mouse.smoothNormX *= 0.96;
        mouse.smoothNormY *= 0.96;
      }

      // Subtle Perspective Tactical Horizon Lines reacting to mouse parallax
      const horizonY = height * 0.78 + mouse.smoothNormY * 18;
      const vanishX = width * 0.5 + mouse.smoothNormX * 55;
      ctx.strokeStyle = `rgba(${nodeColor}, ${isDark ? 0.05 : 0.04})`;
      ctx.lineWidth = 0.8;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 24, horizonY - 110);
        ctx.lineTo(width * 0.5 + i * 220 + mouse.smoothNormX * -30, height);
        ctx.stroke();
      }

      const pCount = particles.length;
      const projected = new Array(pCount);

      for (let i = 0; i < pCount; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Depth-layered mouse parallax offset
        const px = p.x - mouse.smoothNormX * 26 * p.depth;
        const py = p.y - mouse.smoothNormY * 20 * p.depth;

        if (mouse.active) {
          const dx = px - mouse.x;
          const dy = py - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 1) {
            const force = (mouse.radius - dist) / mouse.radius;
            p.x += (dx / dist) * force * 1.35;
            p.y += (dy / dist) * force * 1.35;
          }
        }

        projected[i] = { x: px, y: py, p };
      }

      // Connecting vector lines
      for (let i = 0; i < pCount; i++) {
        const a = projected[i];
        for (let j = i + 1; j < pCount; j++) {
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxLineDist * maxLineDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxLineDist) * (isDark ? 0.14 : 0.09);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${nodeColor}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < mouse.radius * mouse.radius) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / mouse.radius) * (isDark ? 0.25 : 0.16);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${nodeColor}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles & tactical diamond nodes
      for (let i = 0; i < pCount; i++) {
        const { x, y, p } = projected[i];
        const alpha = p.baseAlpha * (isDark ? 0.85 : 0.65);

        if (p.isDiamond) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.PI / 4);
          ctx.strokeStyle = `rgba(${nodeColor}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(-p.size * 1.4, -p.size * 1.4, p.size * 2.8, p.size * 2.8);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${nodeColor}, ${alpha})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, [propIsDark]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gpt-lightBg dark:from-gpt-darkBg to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gpt-lightBg dark:from-gpt-darkBg to-transparent pointer-events-none" />
    </div>
  );
}
