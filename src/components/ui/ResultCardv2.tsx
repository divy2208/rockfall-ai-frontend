import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react";

// This interface matches the data coming from the GeoRiskNet-v2 API
interface PredictionResultV2 {
  risk_score: number;
  category: "Critical" | "High" | "Medium" | "Low";
  message: string;
  color: string;
}

interface ResultCardProps {
  result: PredictionResultV2;
}

// Helper to get styling based on the risk category
const getRiskConfig = (category: PredictionResultV2['category']) => {
  switch (category) {
    case "Critical":
      return {
        borderColor: "border-l-destructive",
        textColor: "text-destructive",
        bgColor: "bg-destructive/10",
        glowClass: "glow-critical",
        icon: <AlertTriangle className="h-8 w-8 text-destructive" />,
      };
    case "High":
      return {
        borderColor: "border-l-red-500", // A slightly different red for High
        textColor: "text-red-500",
        bgColor: "bg-red-500/10",
        glowClass: "glow-critical",
        icon: <AlertTriangle className="h-8 w-8 text-red-500" />,
      };
    case "Medium":
       return {
        borderColor: "border-l-warning",
        textColor: "text-warning",
        bgColor: "bg-warning/10",
        glowClass: "glow-warning",
        icon: <ShieldAlert className="h-8 w-8 text-warning" />,
      };
    default: // Low Risk
       return {
        borderColor: "border-l-success",
        textColor: "text-success",
        bgColor: "bg-success/10",
        glowClass: "glow-safe",
        icon: <CheckCircle className="h-8 w-8 text-success" />,
      };
  }
};


export function ResultCard({ result }: ResultCardProps) {
  const config = getRiskConfig(result.category);
  const riskPercentage = (result.risk_score * 100);

  return (
    <Card 
      className={`card-elevated hover:${config.glowClass} transition-all duration-500 border-l-4 ${config.borderColor} animate-fade-in`}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Prediction Result
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between">
          <div>
            <div className={`text-4xl font-bold ${config.textColor} mb-2 tracking-tight`}>
              {riskPercentage.toFixed(1)}%
            </div>
            <div className="flex items-center gap-1 text-lg font-bold">
              <span>{result.category} Risk</span>
            </div>
          </div>
          <div className={`w-14 h-14 rounded-full ${config.bgColor} flex items-center justify-center relative`}>
            {config.icon}
          </div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-border/50">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Risk Score</span>
            <span>{riskPercentage.toFixed(1)} / 100</span>
          </div>
          <div className="w-full bg-muted/30 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ease-out ${config.bgColor.replace('/10', '')}`}
              style={{ width: `${riskPercentage}%` }}
            ></div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
