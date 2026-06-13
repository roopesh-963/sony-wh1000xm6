const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

const FRAMES_COUNT = 120;
const WIDTH = 1920;
const HEIGHT = 1080;

const publicDir = path.join(__dirname, '../public');
const sequenceDir = path.join(publicDir, 'sequence');

if (!fs.existsSync(sequenceDir)) {
  fs.mkdirSync(sequenceDir, { recursive: true });
}

console.log('Generating 120 placeholder frames...');

for (let i = 1; i <= FRAMES_COUNT; i++) {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  // Background matching the Next.js dark theme (#050505)
  ctx.fillStyle = '#050505';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Animation logic: a circle that "explodes" as the frame increases
  const progress = i / FRAMES_COUNT; // 0.0 to 1.0

  const centerX = WIDTH / 2;
  const centerY = HEIGHT / 2;

  // Base headphones (placeholder)
  const baseRadius = 200;
  const offset = progress * 400; // Parts move outward

  // Left ear cup
  ctx.fillStyle = '#111';
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(centerX - 150 - offset, centerY, baseRadius - 50, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Right ear cup
  ctx.beginPath();
  ctx.arc(centerX + 150 + offset, centerY, baseRadius - 50, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Headband
  ctx.beginPath();
  ctx.arc(centerX, centerY - 150 - (offset * 0.5), baseRadius, Math.PI, 0);
  ctx.stroke();

  // Inner components (appearing as it explodes)
  if (progress > 0.3) {
    const innerAlpha = (progress - 0.3) / 0.7;
    ctx.globalAlpha = innerAlpha;
    
    // Drivers
    ctx.fillStyle = '#0050FF'; // Sony blue
    ctx.beginPath();
    ctx.arc(centerX - 150 - (offset * 1.5), centerY, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 150 + (offset * 1.5), centerY, 50, 0, Math.PI * 2);
    ctx.fill();

    // Microphones
    ctx.fillStyle = '#00D6FF'; // Cyan
    ctx.beginPath();
    ctx.arc(centerX - 250 - offset, centerY + 100, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 250 + offset, centerY + 100, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1.0;
  }

  // Draw text info
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Placeholder Frame ${i}`, centerX, HEIGHT - 100);

  // Sony branding (placeholder)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.font = 'bold 120px sans-serif';
  ctx.fillText('SONY', centerX, centerY + 200 + offset);

  const buffer = canvas.toBuffer('image/png');
  const filename = `${String(i).padStart(4, '0')}.png`;
  fs.writeFileSync(path.join(sequenceDir, filename), buffer);

  if (i % 10 === 0) {
    console.log(`Generated frame ${i}/${FRAMES_COUNT}`);
  }
}

console.log('Done! Frames are in public/sequence');
