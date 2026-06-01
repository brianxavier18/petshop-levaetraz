import React, { useEffect, useRef } from 'react';

export default function RouteMap({ orig, dest, distanceKm, activeModality = '🐾' }) {
  const W = 700;
  const H = 340;

  // Hashing stable scale parameters
  const minLat = Math.min(orig.lat, dest.lat) - 0.05;
  const maxLat = Math.max(orig.lat, dest.lat) + 0.05;
  const minLng = Math.min(orig.lng, dest.lng) - 0.05;
  const maxLng = Math.max(orig.lng, dest.lng) + 0.05;
  
  const latRange = maxLat - minLat || 0.1;
  const lngRange = maxLng - minLng || 0.1;

  const toXY = (lat, lng) => {
    const x = ((lng - minLng) / lngRange) * (W - 140) + 70;
    const y = H - (((lat - minLat) / latRange) * (H - 100) + 50);
    return { x, y };
  };

  const o = toXY(orig.lat, orig.lng);
  const d = toXY(dest.lat, dest.lng);

  // Curved midpoint control
  const mx = (o.x + d.x) / 2;
  const my = Math.min(o.y, d.y) - 60;

  const pathD = `M${o.x},${o.y} Q${mx},${my} ${d.x},${d.y}`;

  // Custom city map grid details (green parks, rivers)
  const riverPath = "M -50,120 C 150,150 250,80 400,160 C 550,240 650,200 750,220";

  return (
    <div className="w-full h-full relative overflow-hidden bg-petblue-50/40 rounded-3xl border border-petpink-100 flex flex-col justify-end">
      
      {/* SVG Map Canvas */}
      <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="map-glow" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#f0f7ff"/>
            <stop offset="100%" stop-color="#e0effe"/>
          </radialGradient>
          <filter id="neon-glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
        </defs>
        
        {/* Background Grid */}
        <rect width={W} height={H} fill="url(#map-glow)" />
        
        {/* Styled City Rivers */}
        <path d={riverPath} fill="none" stroke="#bae0fd" strokeWidth="20" strokeLinecap="round" opacity="0.6" />
        <path d={riverPath} fill="none" stroke="#e0effe" strokeWidth="12" strokeLinecap="round" opacity="0.8" />
        
        {/* City Green Parks */}
        <rect x="50" y="30" width="160" height="90" rx="20" fill="#f0fdf4" opacity="0.8" stroke="#dcfce7" strokeWidth="1" />
        <circle cx="580" cy="80" r="60" fill="#f0fdf4" opacity="0.8" stroke="#dcfce7" strokeWidth="1" />
        <rect x="250" y="240" width="220" height="70" rx="15" fill="#f0fdf4" opacity="0.8" stroke="#dcfce7" strokeWidth="1" />
        
        {/* Grid road lines */}
        <g stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5">
          <line x1="0" y1="50" x2="700" y2="50" />
          <line x1="0" y1="180" x2="700" y2="180" />
          <line x1="0" y1="280" x2="700" y2="280" />
          <line x1="120" y1="0" x2="120" y2="340" />
          <line x1="320" y1="0" x2="320" y2="340" />
          <line x1="520" y1="0" x2="520" y2="340" />
        </g>

        {/* Traced neon path with animated dash offsets */}
        <path d={pathD} fill="none" stroke="rgba(244, 114, 182, 0.15)" strokeWidth="8" strokeLinecap="round" filter="url(#neon-glow)" />
        <path d={pathD} fill="none" stroke="var(--pink-400, #f472b6)" strokeWidth="2" strokeLinecap="round"
          className="route-trail" stroke-dasharray="8 6" />

        {/* Dynamic vehicle driving along custom offset path */}
        <text className="map-pet-carrier" style={{ offsetPath: `path('${pathD}')` }}>
          {activeModality}
        </text>

        {/* Pet Shop Marker (Origin) */}
        <g transform={`translate(${o.x}, ${o.y})`}>
          <circle cx="0" cy="0" r="18" fill="rgba(14,165,233,0.15)" stroke="var(--petblue-500, #0ea5e9)" strokeWidth="2" />
          <circle cx="0" cy="0" r="8" fill="var(--petblue-500, #0ea5e9)" />
          <circle cx="0" cy="0" r="3" fill="#fff" />
          
          <rect x="-35" y="24" width="70" height="16" rx="4" fill="rgba(14,165,233,0.9)" />
          <text x="0" y="35" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="Inter,sans-serif" fontWeight="900">🏠 PETSHOP</text>
        </g>

        {/* Client House Marker (Destination) */}
        <g transform={`translate(${d.x}, ${d.y})`}>
          <circle cx="0" cy="0" r="18" fill="rgba(244,114,182,0.15)" stroke="var(--petpink-400, #f472b6)" strokeWidth="2" className="pulsing-border" />
          <circle cx="0" cy="0" r="8" fill="var(--petpink-400, #f472b6)" />
          <circle cx="0" cy="0" r="3" fill="#fff" />
          
          <rect x="-30" y="24" width="60" height="16" rx="4" fill="rgba(244,114,182,0.9)" />
          <text x="0" y="35" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="Inter,sans-serif" fontWeight="900">🦴 CLIENTE</text>
        </g>
        
        {/* Distance Badge Tag */}
        <g transform={`translate(${mx - 45}, ${my - 28})`}>
          <rect width="90" height="24" rx="8" fill="rgba(24,24,27,0.9)" stroke="rgba(244,114,182,0.4)" strokeWidth="1" />
          <text x="45" y="16" textAnchor="middle" fill="var(--petpink-200, #fbcfe8)" fontSize="11" fontFamily="Outfit,sans-serif" fontWeight="800">{distanceKm} km</text>
        </g>
      </svg>
      
      {/* Route Coordinates Overlay details */}
      <div className="relative z-10 bg-white/70 backdrop-blur-sm px-4 py-2 border-t border-petpink-100 flex items-center justify-between text-[10px] text-petneutral-500 font-mono">
        <span>PET AMADO MAP ENGINE v1.2</span>
        <span>ROUTE ACTIVE: GRU ➔ SPA</span>
      </div>

    </div>
  );
}
