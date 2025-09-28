import { WeatherIntegration } from "@/components/forecasts/WeatherIntegration";
import { PrecipitationChart } from "@/components/forecasts/PrecipitationChart"; // Import the new chart
import { WeatherConditions } from "@/components/dashboard/WeatherConditions";
import { useLocation } from "@/context/LocationContext";
import rockfallBg from "@/assets/rockfall-bg.jpg";
import { MapPin } from "lucide-react";

export default function Forecasts() {
  const { selectedMine, setSelectedMine, mineLocations } = useLocation();

  const handleLocationChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const mine = mineLocations.find(m => m.name === event.target.value);
    if (mine) {
      setSelectedMine(mine);
    }
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${rockfallBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm"></div>
      
      <div className="relative z-10 p-6 space-y-6 animate-fade-in">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Rockfall Forecasts for Open-Pit Mines
          </h1>
          <div className="flex justify-center items-center gap-3 mt-4">
            <label htmlFor="location-select" className="text-lg text-muted-foreground">
              Select a Mine Site:
            </label>
            <div className="relative">
              <MapPin className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"/>
              <select 
                id="location-select"
                value={selectedMine.name} 
                onChange={handleLocationChange}
                className="bg-background/80 border border-border rounded-md pl-9 pr-4 py-2 text-base text-foreground focus:ring-primary focus:border-primary"
              >
                {mineLocations.map((mine) => (
                  <option key={mine.name} value={mine.name}>
                    {mine.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Main Probability Chart */}
        <WeatherConditions />

        {/* Detailed Weather Charts in a Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeatherIntegration />
          <PrecipitationChart />
          
        </div>
      </div>
    </div>
  );
}