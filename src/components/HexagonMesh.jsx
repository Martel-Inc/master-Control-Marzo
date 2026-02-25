import React, { useMemo } from 'react';

export const HexagonMesh = () => {
  const hexes = useMemo(() => {
    const radius = 55; // Tamaño mediano
    const width = radius * Math.sqrt(3);
    const height = radius * 2;
    const xOffset = width;
    const yOffset = height * 0.75;

    // Cubrir un área grande para asegurar que llene la pantalla
    const cols = 28;
    const rows = 20;

    const items = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * xOffset + (row % 2 === 1 ? xOffset / 2 : 0);
        const y = row * yOffset;
        
        // Tiempos aleatorios para que aparezcan y desaparezcan de forma orgánica
        const colorDelay = -(Math.random() * 15);
        const fadeDelay = -(Math.random() * 6);
        const fadeDuration = 3 + Math.random() * 5; // Entre 3 y 8 segundos

        items.push({
          id: `${row}-${col}`,
          x,
          y,
          colorDelay,
          fadeDelay,
          fadeDuration
        });
      }
    }
    return items;
  }, []);

  return (
    <div className="fixed inset-0 z-[-2] bg-black overflow-hidden flex items-center justify-center pointer-events-none"
         style={{ 
           maskImage: 'radial-gradient(circle at center, transparent 15%, black 70%)',
           WebkitMaskImage: 'radial-gradient(circle at center, transparent 15%, black 70%)'
         }}>
      <svg width="2700" height="1600" viewBox="0 0 2700 1600" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80">
        {hexes.map(hex => (
          <path
            key={hex.id}
            d="M 0 -55 L 47.63 -27.5 L 47.63 27.5 L 0 55 L -47.63 27.5 L -47.63 -27.5 Z"
            transform={`translate(${hex.x}, ${hex.y})`}
            className="hex-path"
            style={{
              animationDelay: `${hex.colorDelay}s, ${hex.fadeDelay}s`,
              animationDuration: `15s, ${hex.fadeDuration}s`
            }}
          />
        ))}
      </svg>
    </div>
  );
};
