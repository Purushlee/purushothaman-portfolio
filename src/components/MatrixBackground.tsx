import React, { useEffect, useRef } from 'react';

export function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions to window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Characters for Matrix effect
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%""\'#&_(),.;:?!\\|{}<>[]^~ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ';
    const charArray = chars.split('');
    const fontSize = 14;
    
    // Calculate columns based on width
    let columns = canvas.width / fontSize;
    let drops: number[] = [];
    let speeds: number[] = [];

    // Initialize drops
    const initDrops = () => {
      columns = canvas.width / fontSize;
      drops = [];
      speeds = [];
      for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * -100; // Start at random negative y positions
        speeds[x] = Math.random() * 0.5 + 0.5; // Random speed multiplier
      }
    };
    initDrops();

    let animationFrameId: number;

    const draw = () => {
      // Semi-transparent black to create fade effect
      ctx.fillStyle = 'rgba(10, 15, 10, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      // Draw the Hex Grid overlay faintly
      drawHexGrid(ctx, canvas.width, canvas.height);

      // Matrix Rain
      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        
        // Random glitch flickers (white or very bright green)
        const isGlitch = Math.random() > 0.99;
        if (isGlitch) {
          ctx.fillStyle = '#ffffff';
        } else {
          // Color gradient from bright green to dark green
          const yRatio = drops[i] * fontSize / canvas.height;
          // Top of screen is brighter, bottom is darker
          if (Math.random() > 0.95) {
            ctx.fillStyle = '#00ff41'; // Bright green for leader
          } else {
            ctx.fillStyle = `rgba(0, ${Math.max(50, 255 - yRatio * 150)}, ${Math.max(20, 65 - yRatio * 40)}, 0.8)`;
          }
        }

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly when it hits bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
          speeds[i] = Math.random() * 0.5 + 0.5;
        }

        drops[i] += speeds[i];
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-40"
    />
  );
}

function drawHexGrid(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const hexRadius = 40;
  const hexHeight = Math.sqrt(3) * hexRadius;
  const hexWidth = 2 * hexRadius;
  const xOffset = hexWidth * 0.75;
  const yOffset = hexHeight;

  ctx.strokeStyle = 'rgba(0, 255, 65, 0.03)';
  ctx.lineWidth = 1;

  // Only draw roughly once every few frames to save performance, or just draw faintly
  // Actually, drawing hex grid every frame on top of fade out is expensive and fades out.
  // Better approach for hex grid: static CSS background or drawn once.
  // We'll draw it faintly occasionally.
  if (Math.random() > 0.1) return;

  for (let x = 0; x < width + hexWidth; x += xOffset) {
    for (let y = 0; y < height + hexHeight; y += yOffset) {
      const isOffset = (x / xOffset) % 2 === 1;
      const actualY = isOffset ? y + yOffset / 2 : y;
      
      if (Math.random() > 0.95) {
        drawHexagon(ctx, x, actualY, hexRadius);
      }
    }
  }
}

function drawHexagon(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle_deg = 60 * i - 30;
    const angle_rad = Math.PI / 180 * angle_deg;
    const px = x + radius * Math.cos(angle_rad);
    const py = y + radius * Math.sin(angle_rad);
    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
  ctx.stroke();
}
