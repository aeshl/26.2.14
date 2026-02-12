"use client";

import { useEffect, useState } from 'react';

type CelebrationItem = {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  shape: 'heart' | 'star' | 'circle' | 'flower' | 'balloon';
};

type ShapeProps = {
  shape: CelebrationItem['shape'];
}

const CelebrationShape = ({ shape }: ShapeProps) => {
  switch (shape) {
    case 'heart':
      return <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>;
    case 'star':
      return <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>;
    case 'circle':
      return <circle cx="12" cy="12" r="11" />;
    case 'flower':
      return <path d="M12 24c-3.31 0-6-2.69-6-6v-6h12v6c0 3.31-2.69 6-6 6zM17 9a5 5 0 0 0-5-5a5 5 0 0 0-5 5c0 2.21 1.49 4.07 3.5 4.75V12h3v1.75c2-.68 3.5-2.54 3.5-4.75z"/>;
    case 'balloon':
      return (
        <g>
          <ellipse cx="12" cy="10" rx="6" ry="8" />
          <path d="M11 18l1-2 1 2z" />
        </g>
      );
    default:
      return null;
  }
};


const Celebration = () => {
  const [items, setItems] = useState<CelebrationItem[]>([]);

  useEffect(() => {
    const generateItems = () => {
      const shapes: ('heart' | 'star' | 'circle' | 'flower' | 'balloon')[] = ['heart', 'star', 'circle', 'flower', 'balloon'];
      const newItems = Array.from({ length: 200 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 20 + 10,
        duration: Math.random() * 4 + 5,
        delay: Math.random() * 5,
        color: `hsl(${300 + Math.random() * 60}, 90%, ${60 + Math.random() * 20}%)`,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      }));
      setItems(newItems);
    };
    generateItems();
  }, []);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
      {items.map((item) => (
        <svg
          key={item.id}
          className="absolute celebration-item"
          style={{
            left: `${item.x}vw`,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            color: item.color,
            top: '-10vh'
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <CelebrationShape shape={item.shape} />
        </svg>
      ))}
    </div>
  );
};

export default Celebration;
