import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useLocation } from "@/context/LocationContext";
import { CloudRain, Loader2, AlertTriangle } from "lucide-react";

const processPrecipitationData = (apiData: any) => {
  if (!apiData || !apiData.list) return [];
  return apiData.list.slice(0, 8).map((item: any) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString([], { weekday: 'short', hour: '2-digit' }),
    precipitation: item.rain ? parseFloat(item.rain['3h'].toFixed(2)) : 0,
  }));
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium text-foreground mb-1">{label}</p>
        <p className="text-sm text-info">{`Precipitation: ${payload[0]?.value || 0} mm`}</p>
      </div>
    );
  }
  return null;
};

export function PrecipitationChart() {
  const { selectedMine } = useLocation();
  const [chartData, setChartData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      const API_KEY = '53756f38291d2ea3e1b6e606790a52f0';
      const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${selectedMine.lat}&lon=${selectedMine.lon}&appid=${API_KEY}&units=metric`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Failed to fetch precipitation data");
        const data = await response.json();
        setChartData(processPrecipitationData(data));
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedMine]);

  return (
    <Card className="card-elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CloudRain className="h-5 w-5 text-info" />
          Precipitation Forecast (24h)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex h-64 items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Loading Forecast...</span>
          </div>
        )}
        {error && (
          <div className="flex h-64 items-center justify-center gap-2 text-destructive">
            <AlertTriangle className="h-6 w-6" />
            <span>Error: {error}</span>
          </div>
        )}
        {!isLoading && !error && chartData.length > 0 && (
          <>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} axisLine={false} tickLine={false} />
                  <YAxis stroke="hsl(var(--info))" fontSize={12} axisLine={false} tickLine={false} label={{ value: 'Precipitation (mm)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="precipitation" fill="hsl(var(--info))" fillOpacity={0.8} radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-3 bg-info rounded-sm"></div>
                <span className="text-sm text-muted-foreground">Precipitation (mm)</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}