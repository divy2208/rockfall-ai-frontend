import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity } from "lucide-react";

interface ChartDataPoint {
  time: number;
  value: number;
}

// This function now rounds every single starting value.
const generateInitialData = (): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  let lastValue = 1.5;
  for (let i = 0; i < 50; i++) {
    const fluctuation = (Math.random() - 0.5) * 0.4;
    lastValue = Math.max(0.5, lastValue + fluctuation);
    // Forcefully round the number to two decimal places.
    const roundedValue = parseFloat(lastValue.toFixed(2));
    data.push({ time: i, value: roundedValue });
  }
  return data;
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg p-3 shadow-lg">
        <p className="text-sm text-primary">
          {/* The value displayed here is also rounded for safety. */}
          {`Vibration: ${payload[0].value.toFixed(2)} mm/s`}
        </p>
      </div>
    );
  }
  return null;
};

export function LiveMonitoringChart() {
  const [data, setData] = useState<ChartDataPoint[]>(generateInitialData);
  const [currentValue, setCurrentValue] = useState<number>(data[data.length - 1]?.value || 0);

  useEffect(() => {
    let timeIndex = 50;
    const baseline = 1.5;

    const interval = setInterval(() => {
      setData(prevData => {
        const newData = prevData.slice(1);
        const lastValue = newData[newData.length - 1].value;

        const pull = (baseline - lastValue) * 0.05;
        const fluctuation = (Math.random() - 0.5) * 0.6;
        let newValue = lastValue + pull + fluctuation;

        if (Math.random() > 0.98) {
          newValue += (Math.random() - 0.5) * 4;
        }

        newValue = Math.max(0.2, Math.min(newValue, 8.0));
        
        // =================================================================
        // THE FIX: This line takes the messy number (e.g., 3.60943...)
        // and converts it to a clean number (e.g., 3.61).
        const roundedValue = parseFloat(newValue.toFixed(2));
        // =================================================================

        setCurrentValue(roundedValue);
        newData.push({ time: timeIndex++, value: roundedValue });
        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  
  const getStatusColor = (value: number) => {
    if (value > 5) return 'hsl(var(--destructive))';
    if (value > 2) return 'hsl(var(--warning))';
    return 'hsl(var(--success))';
  };

  const lineStrokeColor = getStatusColor(currentValue);

  return (
    <Card className="card-elevated h-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Live Ground Vibration
            </CardTitle>
            <CardDescription>Real-time data stream from geo-vibration sensors (mm/s).</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Current</p>
            <p className="text-2xl font-bold" style={{ color: lineStrokeColor }}>
              {/* This display is also rounded to guarantee a clean look. */}
              {currentValue.toFixed(2)}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="time" tick={false} axisLine={false} />
            <YAxis 
              stroke="hsl(var(--muted-foreground))" 
              fontSize={12} 
              axisLine={false} 
              tickLine={false}
              domain={[0, 'dataMax + 2']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              isAnimationActive={false}
              type="monotone" 
              dataKey="value" 
              stroke={lineStrokeColor}
              strokeWidth={2} 
              dot={false} 
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}