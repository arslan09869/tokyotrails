import { useEffect, useRef, useCallback } from 'react';

function colorGrain(
  imageData: ImageData,
  width: number,
  _height: number,
  intensity: number
): ImageData {
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const pixelIndex = i / 4;
    const row = Math.floor(pixelIndex / width);
    if (row % 2 === 0) continue;

    const value = Math.random() * 255;
    data[i] = value * intensity;
    data[i + 1] = value * intensity * 0.9;
    data[i + 2] = value * intensity * 0.8;
    data[i + 3] = 255;
  }
  return imageData;
}

export default function GrainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const animRef = useRef<number>(0);
  const isVisibleRef = useRef(true);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    const w = hero.clientWidth;
    const h = hero.clientHeight;
    canvas.width = w;
    canvas.height = h;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    heroRef.current = canvas.parentElement as HTMLDivElement;
    resizeCanvas();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const intensity = 0.06;

    function renderFrame() {
      if (!isVisibleRef.current) {
        animRef.current = requestAnimationFrame(renderFrame);
        return;
      }

      const w = canvas!.width;
      const h = canvas!.height;

      if (w === 0 || h === 0) {
        animRef.current = requestAnimationFrame(renderFrame);
        return;
      }

      const imageData = ctx!.createImageData(w, h);
      colorGrain(imageData, w, h, intensity);
      ctx!.putImageData(imageData, 0, 0);

      animRef.current = requestAnimationFrame(renderFrame);
    }

    animRef.current = requestAnimationFrame(renderFrame);

    const handleResize = () => resizeCanvas();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [resizeCanvas]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10,
        opacity: 0.4,
        mixBlendMode: 'overlay',
      }}
    />
  );
}
