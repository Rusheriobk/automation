import { useEffect, useRef } from "react";
import styles from "./deployment-globe.module.css";

// Deployment locations - major VPS regions worldwide
const DEPLOYMENT_LOCATIONS = [
  { name: "US East (Virginia)", coords: { lat: 39.03, lon: -77.43 }, region: "Americas" },
  { name: "US West (Oregon)", coords: { lat: 43.8, lon: -120.5 }, region: "Americas" },
  { name: "EU West (Ireland)", coords: { lat: 53.35, lon: -6.26 }, region: "Europe" },
  { name: "EU Central (Frankfurt)", coords: { lat: 50.11, lon: 8.68 }, region: "Europe" },
  { name: "Asia Pacific (Singapore)", coords: { lat: 1.35, lon: 103.85 }, region: "Asia" },
  { name: "Asia Pacific (Tokyo)", coords: { lat: 35.69, lon: 139.69 }, region: "Asia" },
  { name: "Asia Pacific (Sydney)", coords: { lat: -33.87, lon: 151.21 }, region: "Asia" },
  { name: "Middle East (Bahrain)", coords: { lat: 26.07, lon: 50.59 }, region: "Middle East" },
  { name: "South America (São Paulo)", coords: { lat: -23.55, lon: -46.63 }, region: "Americas" },
  { name: "Canada (Montreal)", coords: { lat: 45.5, lon: -73.57 }, region: "Americas" },
];

// Convert lat/lon to 2D projection (Equirectangular)
function latLonToPosition(lat: number, lon: number, width: number, height: number) {
  const x = ((lon + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return { x, y };
}

export function DeploymentGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const rotationRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = "#0f1117";
      ctx.fillRect(0, 0, width, height);

      // Draw globe outline
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.4;

      // Globe circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = "#151a23";
      ctx.fill();
      ctx.strokeStyle = "#252b38";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Rotate positions
      rotationRef.current += 0.2;

      // Draw connection arcs
      ctx.strokeStyle = "rgba(79, 209, 197, 0.2)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const start = DEPLOYMENT_LOCATIONS[i];
        const end = DEPLOYMENT_LOCATIONS[(i + 3) % DEPLOYMENT_LOCATIONS.length];

        const startPos = latLonToPosition(
          start.coords.lat,
          start.coords.lon + rotationRef.current,
          width,
          height
        );
        const endPos = latLonToPosition(end.coords.lat, end.coords.lon + rotationRef.current, width, height);

        // Only draw if both points are on visible hemisphere
        const startLon = (start.coords.lon + rotationRef.current) % 360;
        const endLon = (end.coords.lon + rotationRef.current) % 360;

        if (Math.abs(startLon) < 90 && Math.abs(endLon) < 90) {
          ctx.beginPath();
          ctx.moveTo(
            centerX + (startPos.x - width / 2) * 0.8,
            centerY + (startPos.y - height / 2) * 0.8
          );
          const midX = (startPos.x + endPos.x) / 2;
          const midY = (startPos.y + endPos.y) / 2 - 50;
          ctx.quadraticCurveTo(
            centerX + (midX - width / 2) * 0.8,
            centerY + (midY - height / 2) * 0.8,
            centerX + (endPos.x - width / 2) * 0.8,
            centerY + (endPos.y - height / 2) * 0.8
          );
          ctx.stroke();
        }
      }

      // Draw deployment points
      DEPLOYMENT_LOCATIONS.forEach((location) => {
        const adjustedLon = (location.coords.lon + rotationRef.current) % 360;

        // Only draw points on visible hemisphere
        if (Math.abs(adjustedLon) < 90) {
          const pos = latLonToPosition(location.coords.lat, adjustedLon, width, height);
          const x = centerX + (pos.x - width / 2) * 0.8;
          const y = centerY + (pos.y - height / 2) * 0.8;

          // Point
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fillStyle = "#4fd1c5";
          ctx.fill();

          // Glow
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(79, 209, 197, 0.3)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      // Add grid lines
      ctx.strokeStyle = "rgba(37, 43, 56, 0.5)";
      ctx.lineWidth = 1;
      for (let i = -60; i <= 60; i += 30) {
        ctx.beginPath();
        for (let lon = -90; lon <= 90; lon += 5) {
          const pos = latLonToPosition(i, lon, width, height);
          const x = centerX + (pos.x - width / 2) * 0.8;
          const y = centerY + (pos.y - height / 2) * 0.8;
          if (lon === -90) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className={`${styles.globeContainer} ${className || ""}`}>
      <canvas ref={canvasRef} width={900} height={500} className={styles.globeCanvas} />
      <div className={styles.globeOverlay}>
        <h3 className={styles.overlayTitle}>Global VPS Deployment</h3>
        <p className={styles.overlaySubtitle}>Available in 10+ regions worldwide</p>
      </div>
      <div className={styles.regionsList}>
        {DEPLOYMENT_LOCATIONS.slice(0, 5).map((location, i) => (
          <div key={i} className={styles.regionItem}>
            <div className={styles.regionDot} />
            <span className={styles.regionName}>{location.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
