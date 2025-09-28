import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useLocation } from "@/context/LocationContext";
import { Thermometer, Droplets, Loader2, AlertTriangle } from "lucide-react";

// Helper to process raw API data into a 24-hour, 3-hourly forecast
const processHourlyData = (apiData: any) => {
  if (!apiData || !apiData.list) return [];

  // Take the next 8 entries for a 24-hour forecast
  return apiData.list.slice(0, 8).map((item: any) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString([], { weekday: 'short', hour: '2-digit' }),
    temperature: parseFloat(item.main.temp.toFixed(1)),
    humidity: Math.round(item.main.humidity),
  }));
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium text-foreground mb-1">{label}</p>
        <p className="text-sm text-success">{`Humidity: ${payload[0]?.value || 0}%`}</p>
        <p className="text-sm text-destructive">{`Temperature: ${payload[1]?.value || 0}°C`}</p>
      </div>
    );
  }
  return null;
};

export function WeatherIntegration() {
  const { selectedMine } = useLocation();
  const [forecastData, setForecastData] = useState<any[]>([]);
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
        if (!response.ok) throw new Error("Failed to fetch weather data");
        const data = await response.json();
        setForecastData(processHourlyData(data));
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
          <Thermometer className="h-5 w-5 text-primary" />
          Temperature & Humidity Forecast (24h)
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
        {!isLoading && !error && forecastData.length > 0 && (
          <>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={forecastData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" stroke="hsl(var(--success))" fontSize={12} axisLine={false} tickLine={false} label={{ value: 'Humidity (%)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--destructive))" fontSize={12} axisLine={false} tickLine={false} label={{ value: 'Temp (°C)', angle: 90, position: 'insideRight' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line yAxisId="left" type="monotone" dataKey="humidity" stroke="hsl(var(--success))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line yAxisId="right" type="monotone" dataKey="temperature" stroke="hsl(var(--destructive))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2"><div className="w-4 h-0.5 bg-success"></div><span className="text-sm text-muted-foreground">Humidity</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-0.5 bg-destructive"></div><span className="text-sm text-muted-foreground">Temperature</span></div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}