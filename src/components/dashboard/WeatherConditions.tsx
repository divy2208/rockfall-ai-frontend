import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "@/context/LocationContext";
import { 
  Cloud, CloudRain, Sun, Wind, Droplets, Eye, Gauge, AlertTriangle, Loader2 
} from "lucide-react";

interface CurrentWeatherData {
  name: string;
  condition: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
  riskImpact: 'low' | 'moderate' | 'high';
}

interface ForecastData {
  time: string;
  temp: number;
  condition: string;
}

export function WeatherConditions() {
  const { selectedMine } = useLocation(); 

  const [currentWeather, setCurrentWeather] = useState<CurrentWeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      setIsLoading(true);
      setError(null);

      const API_KEY = '53756f38291d2ea3e1b6e606790a52f0';
      const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${selectedMine.lat}&lon=${selectedMine.lon}&appid=${API_KEY}&units=metric`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch weather data (${response.statusText})`);
        }
        const data = await response.json();

        const currentData: CurrentWeatherData = {
          name: data.city.name,
          condition: data.list[0].weather[0].main,
          temperature: data.list[0].main.temp,
          humidity: data.list[0].main.humidity,
          windSpeed: data.list[0].wind.speed,
          visibility: data.list[0].visibility / 1000,
          pressure: data.list[0].main.pressure,
          riskImpact: data.list[0].main.temp > 30 || data.list[0].wind.speed > 15 ? 'high' : 'moderate',
        };

        const forecastData: ForecastData[] = data.list.slice(1, 7).map((item: any) => ({
          time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          temp: item.main.temp,
          condition: item.weather[0].main,
        }));
        
        setCurrentWeather(currentData);
        setForecast(forecastData);

      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeatherData();
  }, [selectedMine]);

  const getConditionIcon = (condition: string) => {
    const lowerCaseCondition = condition.toLowerCase();
    if (lowerCaseCondition.includes('clear')) return <Sun className="h-5 w-5 text-warning" />;
    if (lowerCaseCondition.includes('rain')) return <CloudRain className="h-5 w-5 text-info" />;
    if (lowerCaseCondition.includes('clouds')) return <Cloud className="h-5 w-5 text-muted-foreground" />;
    return <Cloud className="h-5 w-5 text-muted-foreground" />;
  };

  const getRiskImpactColor = (impact: 'low' | 'moderate' | 'high') => {
    const colors = {
      low: 'text-success border-success/20 bg-success/10',
      moderate: 'text-warning border-warning/20 bg-warning/10',
      high: 'text-destructive border-destructive/20 bg-destructive/10',
    };
    return colors[impact];
  };

  return (
    <Card className="card-elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-primary" />
          Weather Conditions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {isLoading && (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p>Fetching weather for {selectedMine.name}...</p>
          </div>
        )}
        {error && (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-destructive">
            <AlertTriangle className="h-8 w-8" />
            <p>Error: {error}</p>
          </div>
        )}
        {!isLoading && !error && currentWeather && (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getConditionIcon(currentWeather.condition)}
                <div>
                  <div className="text-3xl font-bold text-foreground">
                    {currentWeather.temperature.toFixed(1)}°C
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {currentWeather.condition} at {currentWeather.name}
                  </div>
                </div>
              </div>
              <Badge variant="outline" className={`text-xs ${getRiskImpactColor(currentWeather.riskImpact)}`}>
                {currentWeather.riskImpact.toUpperCase()} IMPACT
              </Badge>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30"><Droplets className="h-4 w-4 text-info" /><div><div className="text-sm font-medium">{currentWeather.humidity}%</div><div className="text-xs text-muted-foreground">Humidity</div></div></div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30"><Wind className="h-4 w-4 text-info" /><div><div className="text-sm font-medium">{currentWeather.windSpeed} m/s</div><div className="text-xs text-muted-foreground">Wind</div></div></div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30"><Eye className="h-4 w-4 text-info" /><div><div className="text-sm font-medium">{currentWeather.visibility} km</div><div className="text-xs text-muted-foreground">Visibility</div></div></div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30"><Gauge className="h-4 w-4 text-info" /><div><div className="text-sm font-medium">{currentWeather.pressure} hPa</div><div className="text-xs text-muted-foreground">Pressure</div></div></div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Next 18 Hours</h4>
              <div className="grid grid-cols-6 gap-2">
                {forecast.map((hour, index) => (
                  <div key={index} className="text-center p-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors">
                    <div className="text-xs text-muted-foreground mb-1">{hour.time}</div>
                    <div className="flex justify-center mb-1">{getConditionIcon(hour.condition)}</div>
                    <div className="text-sm font-medium mb-1">{hour.temp.toFixed(0)}°</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}