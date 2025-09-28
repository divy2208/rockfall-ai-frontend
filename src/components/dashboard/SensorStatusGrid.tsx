import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wifi, WifiOff, Battery, Thermometer, Activity, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

interface SensorData {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline' | 'warning';
  battery: number;
  temperature: number;
  lastReading: string;
  riskLevel: 'low' | 'moderate' | 'high';
  coordinates: { lat: number; lng: number };
}

// Indian-themed sensor names
const sensorNames = [
  "Himalayan Slope Monitor",
  "Western Ghats Edge Sensor", 
  "Ganga Basin Array",
  "Thar Desert Station",
  "Sunderban Cliff Monitor",
  "Deccan Plateau Detector"
];

const locations = [
  "Himalayan Range, Sector A",
  "Western Ghats, Sector B",
  "Ganga Plains, Sector C",
  "Thar Desert, Sector D",
  "Sunderban Delta, Sector E",
  "Deccan Plateau, Sector F"
];

const initialSensors: SensorData[] = [
  {
    id: "RS-001",
    name: sensorNames[0],
    location: locations[0],
    status: "online",
    battery: 87,
    temperature: 12.4,
    lastReading: "2 mins ago",
    riskLevel: "low",
    coordinates: { lat: 30.7333, lng: 79.0667 }
  },
  {
    id: "RS-002", 
    name: sensorNames[1],
    location: locations[1],
    status: "warning",
    battery: 23,
    temperature: 8.1,
    lastReading: "5 mins ago",
    riskLevel: "moderate",
    coordinates: { lat: 10.1667, lng: 76.6667 }
  },
  {
    id: "RS-003",
    name: sensorNames[2],
    location: locations[2],
    status: "online",
    battery: 92,
    temperature: 15.7,
    lastReading: "1 min ago",
    riskLevel: "high",
    coordinates: { lat: 25.3176, lng: 83.0059 }
  },
  {
    id: "RS-004",
    name: sensorNames[3],
    location: locations[3],
    status: "offline",
    battery: 0,
    temperature: 0,
    lastReading: "2 hours ago",
    riskLevel: "low",
    coordinates: { lat: 27.3913, lng: 71.1929 }
  },
  {
    id: "RS-005",
    name: sensorNames[4],
    location: locations[4],
    status: "online",
    battery: 76,
    temperature: 9.8,
    lastReading: "3 mins ago",
    riskLevel: "moderate",
    coordinates: { lat: 21.9497, lng: 89.1833 }
  },
  {
    id: "RS-006",
    name: sensorNames[5],
    location: locations[5],
    status: "online",
    battery: 65,
    temperature: 11.2,
    lastReading: "1 min ago",
    riskLevel: "high",
    coordinates: { lat: 18.5204, lng: 73.8567 }
  }
];

export function SensorStatusGrid() {
  const [sensors, setSensors] = useState<SensorData[]>(initialSensors);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update sensor data periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      setSensors(prevSensors => 
        prevSensors.map(sensor => {
          if (sensor.status === 'offline') return sensor;

          // Random fluctuations to simulate real data
          const batteryChange = Math.random() > 0.7 ? -1 : 0;
          const tempChange = (Math.random() - 0.5) * 0.5;
          const timeAgo = Math.floor(Math.random() * 5) + 1;
          
          let newStatus: SensorData['status'] = sensor.status;
          let newRiskLevel = sensor.riskLevel;
          const newBattery = Math.max(0, Math.min(100, sensor.battery + batteryChange));
          
          // Update status based on battery
          if (newBattery <= 20 && newBattery > 0) {
            newStatus = 'warning';
          } else if (newBattery === 0) {
            newStatus = 'offline';
          } else if (newBattery > 20) {
            newStatus = 'online';
          }

          // Occasionally change risk level
          if (Math.random() > 0.8) {
            const risks: ('low' | 'moderate' | 'high')[] = ['low', 'moderate', 'high'];
            newRiskLevel = risks[Math.floor(Math.random() * risks.length)];
          }

          return {
            ...sensor,
            battery: newBattery,
            temperature: parseFloat((sensor.temperature + tempChange).toFixed(1)),
            lastReading: `${timeAgo} min${timeAgo > 1 ? 's' : ''} ago`,
            status: newStatus,
            riskLevel: newRiskLevel
          };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: SensorData['status']) => {
    switch (status) {
      case 'online': return <Wifi className="h-4 w-4 text-success" />;
      case 'warning': return <Wifi className="h-4 w-4 text-warning" />;
      case 'offline': return <WifiOff className="h-4 w-4 text-destructive" />;
    }
  };

  const getStatusColor = (status: SensorData['status']) => {
    switch (status) {
      case 'online': return 'text-success border-success/20 bg-success/10';
      case 'warning': return 'text-warning border-warning/20 bg-warning/10';
      case 'offline': return 'text-destructive border-destructive/20 bg-destructive/10';
    }
  };

  const getRiskColor = (risk: SensorData['riskLevel']) => {
    switch (risk) {
      case 'low': return 'text-success border-success/20 bg-success/10';
      case 'moderate': return 'text-warning border-warning/20 bg-warning/10';
      case 'high': return 'text-destructive border-destructive/20 bg-destructive/10';
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery > 50) return 'text-success';
    if (battery > 20) return 'text-warning';
    return 'text-destructive';
  };

  // Calculate statistics
  const onlineCount = sensors.filter(s => s.status === 'online').length;
  const warningCount = sensors.filter(s => s.status === 'warning').length;
  const offlineCount = sensors.filter(s => s.status === 'offline').length;
  const lowRiskCount = sensors.filter(s => s.riskLevel === 'low').length;
  const moderateRiskCount = sensors.filter(s => s.riskLevel === 'moderate').length;
  const highRiskCount = sensors.filter(s => s.riskLevel === 'high').length;

  return (
    <Card className="card-elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Sensor Network Status
          <Badge variant="secondary" className="ml-2">
            Last updated: {currentTime.toLocaleTimeString()}
          </Badge>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Live status of {sensors.length} geological monitoring sensors across India
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {sensors.map((sensor, index) => (
            <div 
              key={sensor.id}
              className="border border-border/50 rounded-lg p-4 hover:border-border transition-all duration-300 hover:scale-[1.02] animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{sensor.name}</h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getStatusColor(sensor.status)}`}
                    >
                      {getStatusIcon(sensor.status)}
                      {sensor.status.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                    <MapPin className="h-3 w-3" />
                    {sensor.location}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ID: {sensor.id} • {sensor.lastReading}
                  </div>
                </div>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${getRiskColor(sensor.riskLevel)}`}
                >
                  {sensor.riskLevel.toUpperCase()}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border/30">
                <div className="flex items-center gap-2">
                  <Battery className={`h-4 w-4 ${getBatteryColor(sensor.battery)}`} />
                  <span className="text-sm">
                    <span className={getBatteryColor(sensor.battery)}>{sensor.battery}%</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-info" />
                  <span className="text-sm text-foreground">
                    {sensor.status === 'offline' ? '--' : `${sensor.temperature}°C`}
                  </span>
                </div>
              </div>

              {/* Signal strength indicator */}
              <div className="mt-3 pt-3 border-t border-border/30">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Signal:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <div
                        key={bar}
                        className={`w-1 h-3 rounded-sm ${
                          sensor.status === 'offline' 
                            ? 'bg-muted' 
                            : bar <= (sensor.status === 'warning' ? 2 : 4)
                            ? 'bg-success'
                            : 'bg-muted'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground ml-auto">
                    {sensor.status === 'offline' ? 'No Signal' : 
                     sensor.status === 'warning' ? 'Weak' : 'Strong'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="mt-6 pt-4 border-t border-border/50">
          <div className="grid grid-cols-3 gap-4 text-center mb-6">
            <div>
              <div className="text-2xl font-bold text-success">{onlineCount}</div>
              <div className="text-xs text-muted-foreground">Online</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning">{warningCount}</div>
              <div className="text-xs text-muted-foreground">Warning</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-destructive">{offlineCount}</div>
              <div className="text-xs text-muted-foreground">Offline</div>
            </div>
          </div>

          {/* Risk Level Distribution Chart */}
          <div className="mb-6">
            <h4 className="text-sm font-medium mb-3">Risk Level Distribution</h4>
            <div className="grid grid-cols-3 gap-2 h-6 bg-muted/30 rounded-full overflow-hidden">
              <div 
                className="bg-success transition-all duration-500"
                style={{ width: `${(lowRiskCount / sensors.length) * 100}%` }}
                title={`Low Risk: ${lowRiskCount}`}
              />
              <div 
                className="bg-warning transition-all duration-500"
                style={{ width: `${(moderateRiskCount / sensors.length) * 100}%` }}
                title={`Moderate Risk: ${moderateRiskCount}`}
              />
              <div 
                className="bg-destructive transition-all duration-500"
                style={{ width: `${(highRiskCount / sensors.length) * 100}%` }}
                title={`High Risk: ${highRiskCount}`}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>Low: {lowRiskCount}</span>
              <span>Moderate: {moderateRiskCount}</span>
              <span>High: {highRiskCount}</span>
            </div>
          </div>

          {/* Temperature Trend Chart */}
          <div>
            <h4 className="text-sm font-medium mb-3">Temperature Trends (°C)</h4>
            <div className="flex items-end justify-between h-20 gap-1">
              {sensors.filter(s => s.status !== 'offline').map((sensor) => (
                <div key={sensor.id} className="flex flex-col items-center flex-1">
                  <div 
                    className="w-full bg-blue-500/70 rounded-t transition-all duration-500"
                    style={{ height: `${(sensor.temperature / 20) * 100}%` }}
                    title={`${sensor.name}: ${sensor.temperature}°C`}
                  />
                  <span className="text-xs mt-1 truncate max-w-full">{sensor.id}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}