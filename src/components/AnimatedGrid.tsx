import { useEffect, useRef } from 'react';
export function AnimatedGrid({ className = '' }: {className?: string;}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dots: {
      x: number;
      y: number;
      baseAlpha: number;
      offset: number;
    }[] = [];
    let mouseX = -1000;
    let mouseY = -1000;
    const spacing = 40; // Distance between dots
    const init = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
      dots = [];
      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          dots.push({
            x,
            y,
            baseAlpha: Math.random() * 0.2 + 0.1,
            offset: Math.random() * Math.PI * 2
          });
        }
      }
    };
    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      dots.forEach((dot) => {
        const dx = mouseX - dot.x;
        const dy = mouseY - dot.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 150;
        // Base breathing animation
        let alpha = dot.baseAlpha + Math.sin(time * 0.001 + dot.offset) * 0.1;
        let radius = 1.5;
        // Proximity effect
        if (dist < maxDist) {
          const intensity = 1 - dist / maxDist;
          alpha += intensity * 0.6;
          radius += intensity * 1.5;
        }
        // Use brand-cyan color for dots
        ctx.fillStyle = `rgba(6, 182, 212, ${Math.max(0, Math.min(1, alpha))})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(draw);
    };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };
    window.addEventListener('resize', init);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    init();
    draw(0);
    return () => {
      window.removeEventListener('resize', init);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`} />);


}