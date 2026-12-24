import { useEffect, useRef } from 'react';
import { siteUrl } from '../sitePaths';
import { fundusImages } from '../content/fundusImages';

// Decorative rendering only. The comparison below uses the unaltered images.
export default function RetinaArt() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const photo = new Image();
    photo.onload = () => {
      const size = 1000;
      ctx.drawImage(photo, 0, 0, size, size);
      const pixels = ctx.getImageData(0, 0, size, size).data;
      ctx.filter = 'blur(10px)';
      ctx.drawImage(photo, 0, 0, size, size);
      const blurred = ctx.getImageData(0, 0, size, size).data;
      ctx.filter = 'none';
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = '#78fff1';
      // Local contrast in the green channel traces the vessel network.
      for (let y = 0; y < size; y += 2) {
        for (let x = 0; x < size; x += 2) {
          const i = 4 * (y * size + x);
          if (pixels[i] < 35) continue;
          const radius = Math.hypot(x - 500, y - 500) / 500;
          const contrast = (blurred[i + 1] - pixels[i + 1]) / 28;
          const scatter = Math.max(0, (x - 470) / 530) ** 3;
          const drift = scatter * Math.random() * 230;
          const light = Math.max(0, 0.06 + radius ** 5 * .35 + contrast + pixels[i + 1] / 850);
          ctx.globalAlpha = Math.min(1, light * (1 - scatter * .6));
          const dot = 1.4 + Math.random() * (1 + scatter * 4);
          ctx.fillRect(x + 150 + drift, y + 100 + drift * Math.sin(y / 65), dot, dot);
        }
      }
    };
    photo.src = siteUrl(fundusImages.original.src);
    return () => { photo.onload = null; };
  }, []);
  return <div className="retina-art" aria-hidden="true">
    <canvas ref={ref} width="1400" height="1200" />
    <div className="retina-orbit" />
  </div>;
}
