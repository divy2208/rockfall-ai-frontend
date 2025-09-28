import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Map } from "lucide-react";
// Assuming you have a topographical background image.
// If not, you can replace this with a base64 encoded SVG/PNG or a hosted URL.
// For demonstration, I'll assume `mapTopoBg` is available or provide a placeholder.
import mapTopoBg from "@/assets/map-topo-bg.png"; // Placeholder: Ensure you have an image or replace this.

type RiskZoneSize = "small" | "medium" | "large";
type RiskZoneRisk = "low" | "moderate" | "high";

const riskZones: { id: number; x: number; y: number; size: RiskZoneSize; risk: RiskZoneRisk }[] = [
  { id: 1, x: 20, y: 30, size: "large", risk: "high" },
  { id: 2, x: 60, y: 45, size: "medium", risk: "moderate" },
  { id: 3, x: 40, y: 70, size: "small", risk: "low" },
  { id: 4, x: 80, y: 25, size: "medium", risk: "high" },
  { id: 5, x: 15, y: 80, size: "large", risk: "low" },
];

const getRiskConfig = (risk: 'low' | 'moderate' | 'high') => {
  switch (risk) {
    case 'high':
      return 'bg-destructive/70 animate-pulse [animation-duration:1s]';
    case 'moderate':
      return 'bg-warning/70 animate-pulse [animation-duration:2s]';
    case 'low':
      return 'bg-success/70 animate-pulse [animation-duration:4s]';
    default:
      return 'bg-muted/70';
  }
};

const getRiskSize = (size: 'small' | 'medium' | 'large') => {
  switch (size) {
    case 'small': return 'h-4 w-4';
    case 'medium': return 'h-6 w-6';
    case 'large': return 'h-8 w-8';
  }
};

export function ForecastMapPreview() {
  return (
    <>
      {/* Inline styles for custom keyframes and radar sweep */}
      <style>
        {`
          @keyframes radar-sweep-arm {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .radar-arm {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%; /* Arm extends beyond the center */
            height: 100%;
            transform-origin: 0% 0%; /* Rotate around the top-left corner relative to itself, effectively center of parent */
            animation: radar-sweep-arm 5s linear infinite;
            pointer-events: none; /* Allow clicks to pass through */
          }
          .radar-arm::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            width: 100%; /* Length of the sweep */
            height: 100%; /* Width of the sweep */
            background: linear-gradient(
              to right, 
              hsl(var(--primary) / 0.0) 0%, 
              hsl(var(--primary) / 0.1) 50%, 
              hsl(var(--primary) / 0.3) 100% /* Tapered gradient for the sweep effect */
            );
            transform-origin: 0% 50%; /* Pivot from the center-left */
            transform: skewX(-45deg); /* Create the angled sweep shape */
            opacity: 0.8;
          }
        `}
      </style>
      <Card className="card-elevated h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Map className="h-5 w-5 text-primary" />
            Live Risk Zone Scan
          </CardTitle>
          <CardDescription>Actively scanning for geological instability.</CardDescription>
        </CardHeader>
        <CardContent className="h-full flex flex-col">
          <div className="relative h-64 bg-muted/20 rounded-lg overflow-hidden border border-border/20">
            {/* Topographical background map */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-70"
              // ✅ Using an imported background image for topography
              style={{ backgroundImage: `url(${mapTopoBg})` }}
            ></div>
            
            {/* Grid overlay for spatial reference */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{ backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)', backgroundSize: '1.5rem 1.5rem' }}
            ></div>

            {/* ✅ The actual radar sweep animation */}
            <div className="radar-arm"></div>

            {/* Risk zone markers */}
            {riskZones.map((zone) => (
              <div
                key={zone.id}
                className={`absolute rounded-full border-2 border-background/50 backdrop-blur-sm transition-all duration-300 ${getRiskSize(zone.size)} ${getRiskConfig(zone.risk)}`}
                style={{ 
                  left: `${zone.x}%`, 
                  top: `${zone.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                title={`${zone.risk.charAt(0).toUpperCase() + zone.risk.slice(1)} Risk Zone`}
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-success/70"></div><span>Low Risk</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-warning/70"></div><span>Moderate Risk</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-destructive/70"></div><span>High Risk</span></div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}