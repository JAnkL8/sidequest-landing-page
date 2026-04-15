import React, { useMemo, useState, useEffect, useRef } from 'react';
import cloudAsset from '../assets/clouds-png-13370.png';

export default function MapBackground({ onReady }: { onReady?: () => void }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const loadedTilesRef = useRef(0);
  const totalTiles = 70; // 7 rows * 10 columns

  const handleTileLoad = () => {
    loadedTilesRef.current += 1;
    if (loadedTilesRef.current === totalTiles && onReady) {
      onReady();
    }
  };
  const mousePos = useRef({ x: 0, y: 0 });
  const anchorPos = useRef({ x: 0, y: 0 });
  const currentVelocity = useRef({ x: 0, y: 0 });
  const currentParallax = useRef({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates from -0.5 to 0.5
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mousePos.current = { x, y };
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    let animationFrameId: number;
    const renderLoop = () => {
      // The screen is split into 3 zones from center (0) to edge (0.5)
      const ZONE1_LIMIT = 0.15; // Zone 1: Deadzone (0 to 0.15) - No movement
      const ZONE3_LIMIT = 0.38; // Zone 3: Continuous edge pan (0.38 to 0.5)
      // Between ZONE1 and ZONE3 is Zone 2: Parallax Offset moving map slightly without endlessly panning

      // --- ZONE 3: ENDLESS PANNING (ANCHOR POSITION) ---
      const MAX_SPEED = 5;
      let targetVx = 0;
      let targetVy = 0;

      if (Math.abs(mousePos.current.x) > ZONE3_LIMIT) {
        const intensity = (Math.abs(mousePos.current.x) - ZONE3_LIMIT) / (0.5 - ZONE3_LIMIT);
        targetVx = Math.sign(mousePos.current.x) * (intensity * intensity) * MAX_SPEED;
      }

      if (Math.abs(mousePos.current.y) > ZONE3_LIMIT) {
        const intensity = (Math.abs(mousePos.current.y) - ZONE3_LIMIT) / (0.5 - ZONE3_LIMIT);
        targetVy = Math.sign(mousePos.current.y) * (intensity * intensity) * MAX_SPEED;
      }

      currentVelocity.current.x += (targetVx - currentVelocity.current.x) * 0.03;
      currentVelocity.current.y += (targetVy - currentVelocity.current.y) * 0.03;

      anchorPos.current.x -= currentVelocity.current.x;
      anchorPos.current.y -= currentVelocity.current.y;

      // --- ZONE 2: PARALLAX OFFSET (TEMPORARY SHIFT) ---
      const MAX_PARALLAX = 120; 
      let targetPx = 0;
      let targetPy = 0;

      if (Math.abs(mousePos.current.x) > ZONE1_LIMIT) {
        // Mapped smoothly from start of Zone 2 up to the absolute edge
        const intensity = Math.min(1, (Math.abs(mousePos.current.x) - ZONE1_LIMIT) / (0.5 - ZONE1_LIMIT));
        targetPx = Math.sign(mousePos.current.x) * intensity * MAX_PARALLAX;
      }

      if (Math.abs(mousePos.current.y) > ZONE1_LIMIT) {
        const intensity = Math.min(1, (Math.abs(mousePos.current.y) - ZONE1_LIMIT) / (0.5 - ZONE1_LIMIT));
        targetPy = Math.sign(mousePos.current.y) * intensity * MAX_PARALLAX;
      }

      // Fast response for parallax so it sticks closely to the cursor but stays smooth
      currentParallax.current.x += (targetPx - currentParallax.current.x) * 0.04;
      currentParallax.current.y += (targetPy - currentParallax.current.y) * 0.04;

      // --- BOUNDARIES & COMBINATION ---
      const zoom = 1.6;
      const mapWidth = 2560 * zoom;
      const mapHeight = 1792 * zoom;
      const boundX = Math.max(0, (mapWidth - window.innerWidth) / 2);
      const boundY = Math.max(0, (mapHeight - window.innerHeight) / 2);

      // Prevent anchorPos from building up an infinite value hidden off-screen
      anchorPos.current.x = Math.max(-boundX, Math.min(boundX, anchorPos.current.x));
      anchorPos.current.y = Math.max(-boundY, Math.min(boundY, anchorPos.current.y));

      // Final Rendered Position = Global Anchor - Parallax Shift
      let finalX = anchorPos.current.x - currentParallax.current.x;
      let finalY = anchorPos.current.y - currentParallax.current.y;

      // Absolute Clamp to prevent seeing the void if user throws mouse to edge
      finalX = Math.max(-boundX, Math.min(boundX, finalX));
      finalY = Math.max(-boundY, Math.min(boundY, finalY));

      if (mapRef.current) {
        mapRef.current.style.transform = `translate(calc(-50% + ${finalX}px), calc(-50% + ${finalY}px)) scale(${zoom})`;
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    renderLoop();
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const tiles = useMemo(() => {
    // Lade die komplette Karte (7 Reihen, 10 Spalten = 2560x1792 Pixel)
    const items = [];
    const BUCKET_URL = "https://thbghbiommpzqqzuzikh.supabase.co/storage/v1/object/public/map-tiles";
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 10; c++) {
        items.push({
          id: `tile-${r}-${c}`,
          src: `${BUCKET_URL}/tile_${r}_${c}.webp`,
        });
      }
    }
    return items;
  }, []);

  return (
    <div className="map-background">
      {/* 1. Map Tiles Layer */}
      <div 
        ref={mapRef}
        className="map-tiles-container"
        style={{
          transform: `translate(-50%, -50%) scale(1.6)`, // Initial position
        }}
      >
        {tiles.map((tile) => (
          <img 
            key={tile.id} 
            className="map-tile" 
            src={tile.src} 
            alt="" 
            loading="eager" 
            onLoad={handleTileLoad}
            onError={handleTileLoad}
          />
        ))}
      </div>

      {/* 3. Cloud Layer (Vignette & Parting Curtains) */}
      <div className="clouds-container">
        {/* Left Clouds (move left on scroll) */}
        <div style={{ transform: `translateX(${scrollY * -3.5}px)`, position: 'absolute', inset: 0 }}>
          <img className="cloud cover-cloud cc-l1" src={cloudAsset} alt="" />
          <img className="cloud cover-cloud cc-l2" src={cloudAsset} alt="" />
          <img className="cloud cover-cloud cc-l3" src={cloudAsset} alt="" />
        </div>

        {/* Right Clouds (move right on scroll) */}
        <div style={{ transform: `translateX(${scrollY * 3.5}px)`, position: 'absolute', inset: 0 }}>
          <img className="cloud cover-cloud cc-r1" src={cloudAsset} alt="" />
          <img className="cloud cover-cloud cc-r2" src={cloudAsset} alt="" />
          <img className="cloud cover-cloud cc-r3" src={cloudAsset} alt="" />
        </div>

        {/* Top/Bottom Clouds (move up/down on scroll) */}
        <div style={{ transform: `translateY(${scrollY * -2.5}px)`, position: 'absolute', inset: 0 }}>
          <img className="cloud cover-cloud cc-t1" src={cloudAsset} alt="" />
        </div>
        <div style={{ transform: `translateY(${scrollY * 2.5}px)`, position: 'absolute', inset: 0 }}>
          <img className="cloud cover-cloud cc-b1" src={cloudAsset} alt="" />
        </div>
      </div>
    </div>
  );
}
