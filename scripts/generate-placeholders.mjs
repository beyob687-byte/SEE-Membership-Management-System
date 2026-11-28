import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
const partnersDir = path.join(publicDir, 'partners');

if (!fs.existsSync(partnersDir)) {
  fs.mkdirSync(partnersDir, { recursive: true });
}

// 1. Generate public/logo.png
const logoSvg = `
<svg width="400" height="100" viewBox="0 0 400 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="100" fill="transparent"/>
  <!-- Logo Mark -->
  <g transform="translate(10, 14)">
    <circle cx="36" cy="36" r="32" fill="#007a6e" fill-opacity="0.1"/>
    <path d="M36 12C22.745 12 12 22.745 12 36C12 49.255 22.745 60 36 60C45.39 60 53.518 54.584 57.433 46.75H46.6C44.024 50.413 39.778 52.8 36 52.8C26.722 52.8 19.2 45.278 19.2 36C19.2 26.722 26.722 19.2 36 19.2C40.638 19.2 44.823 21.085 47.882 24.12L53.01 18.99C48.665 14.673 42.66 12 36 12Z" fill="#007a6e"/>
    <circle cx="36" cy="36" r="10" fill="#007a6e"/>
    <circle cx="48" cy="24" r="5" fill="#f59e0b"/>
  </g>
  <!-- Text -->
  <text x="96" y="44" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="800" fill="#111827" letter-spacing="-0.5">SOCIAL ENTERPRISE</text>
  <text x="96" y="68" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="600" fill="#007a6e" letter-spacing="3.5">ETHIOPIA</text>
</svg>
`;

await sharp(Buffer.from(logoSvg))
  .png()
  .toFile(path.join(publicDir, 'logo.png'));
console.log('Generated public/logo.png');

// 2. Partners data
const partners = [
  {
    file: 'partner-1.png',
    name: 'Reach for Change',
    sub: 'GLOBAL NON-PROFIT',
    color: '#0284c7',
    iconSvg: '<circle cx="28" cy="40" r="18" fill="#0284c7"/><path d="M22 40L26 44L34 36" stroke="white" stroke-width="3" stroke-linecap="round"/>'
  },
  {
    file: 'partner-2.png',
    name: 'Rohobot',
    sub: 'HOME BASED HEALTH CARE',
    color: '#e11d48',
    iconSvg: '<rect x="12" y="24" width="32" height="32" rx="8" fill="#e11d48"/><path d="M28 32V48M20 40H36" stroke="white" stroke-width="3.5" stroke-linecap="round"/>'
  },
  {
    file: 'partner-3.png',
    name: 'Schwab Foundation',
    sub: 'FOR SOCIAL ENTREPRENEURSHIP',
    color: '#4f46e5',
    iconSvg: '<polygon points="28,20 44,48 12,48" fill="#4f46e5"/><circle cx="28" cy="36" r="5" fill="white"/>'
  },
  {
    file: 'partner-4.png',
    name: 'Swiss Confederation',
    sub: 'DEVELOPMENT COOPERATION',
    color: '#dc2626',
    iconSvg: '<rect x="12" y="24" width="32" height="32" rx="4" fill="#dc2626"/><path d="M28 30V50M18 40H38" stroke="white" stroke-width="4.5" stroke-linecap="square"/>'
  },
  {
    file: 'partner-5.png',
    name: 'Temsalet Kitchen',
    sub: 'WOMEN EMPOWERMENT',
    color: '#d97706',
    iconSvg: '<circle cx="28" cy="40" r="18" fill="#d97706"/><circle cx="28" cy="36" r="8" fill="#fef3c7"/><path d="M20 46C20 42 24 40 28 40C32 40 36 42 36 46" fill="#fef3c7"/>'
  },
  {
    file: 'partner-6.png',
    name: 'Partner 6',
    sub: 'STRATEGIC ALLIANCE',
    color: '#059669',
    iconSvg: '<rect x="12" y="24" width="32" height="32" rx="16" fill="#059669"/><circle cx="28" cy="40" r="7" fill="white"/>'
  }
];

for (const p of partners) {
  const partnerSvg = `
  <svg width="280" height="80" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="280" height="80" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(10, 0)">
      ${p.iconSvg}
      <text x="56" y="38" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="700" fill="#1e293b">${p.name}</text>
      <text x="56" y="54" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="600" fill="${p.color}" letter-spacing="1">${p.sub}</text>
    </g>
  </svg>
  `;
  await sharp(Buffer.from(partnerSvg))
    .png()
    .toFile(path.join(partnersDir, p.file));
  console.log(`Generated public/partners/${p.file}`);
}
