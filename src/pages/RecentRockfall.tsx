import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, AlertTriangle, Camera, Download } from "lucide-react";
import rockfallBg from "@/assets/rockfall-bg.jpg";

interface RockfallEvent {
  id: number;
  date: string;
  time: string;
  location: string;
  severity: 'critical' | 'major' | 'moderate' | 'minor';
  volume: string;
  cause: string;
  description: string;
  damages: string;
  imageCount: number;
}

// Updated with data based on real events in India
const recentEvents: RockfallEvent[] = [
  {
    id: 1,
    date: '2016-12-29',
    time: '19:30',
    location: 'Lalmatia Mine, Godda district, Jharkhand',
    severity: 'critical',
    volume: '~2.5 million m³',
    cause: 'Overburden dump slide / Slope failure',
    description: 'A catastrophic failure of a massive overburden dump occurred, burying dozens of workers and heavy machinery under tons of earth and debris during a shift change.',
    damages: 'Multiple fatalities and injuries, extensive destruction of excavators and trucks, complete halt of mine operations in the sector.',
    imageCount: 25
  },
  {
    id: 2,
    date: '2021-08-20',
    time: '16:45',
    location: 'Jayant open-cast mine, Singrauli, Madhya Pradesh',
    severity: 'major',
    volume: '~15,000 m³',
    cause: 'Slope instability triggered by heavy monsoon rainfall',
    description: 'Following a period of intense monsoon rain, a significant portion of the mine\'s highwall collapsed, resulting in a large mud and rock slide into the main pit.',
    damages: 'Disruption of hauling routes, partial burial of mining equipment, no casualties reported.',
    imageCount: 15
  },
  {
    id: 3,
    date: '2023-05-11',
    time: '11:20',
    location: 'Talcher Coalfields, Angul district, Odisha',
    severity: 'moderate',
    volume: '~800 m³',
    cause: 'Failure along a geological fault, possibly induced by blasting vibrations',
    description: 'A localized rockfall detached from the highwall along a known geological fault line. Safety protocols were in effect, preventing personnel from being in the area at the time.',
    damages: 'Minor damage to a safety berm, temporary suspension of work in the immediate vicinity for assessment.',
    imageCount: 9
  },
];

const getSeverityConfig = (severity: string) => {
  switch (severity) {
    case 'critical':
      return { color: 'bg-destructive', textColor: 'text-destructive', variant: 'destructive' as const };
    case 'major':
      return { color: 'bg-red-600', textColor: 'text-red-400', variant: 'destructive' as const };
    case 'moderate':
      return { color: 'bg-warning', textColor: 'text-warning', variant: 'secondary' as const };
    case 'minor':
      return { color: 'bg-info', textColor: 'text-info', variant: 'outline' as const };
    default:
      return { color: 'bg-muted', textColor: 'text-muted-foreground', variant: 'outline' as const };
  }
};

export default function RecentRockfall() {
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
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Recent Rockfall Events
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive documentation of recent geological events with detailed analysis, 
            impact assessment, and photographic evidence.
          </p>
        </div>

        {/* Summary Stats Updated with Real Data */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="card-elevated">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary mb-2">3</div>
              <div className="text-sm text-muted-foreground">Documented Events</div>
            </CardContent>
          </Card>
          <Card className="card-elevated">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-warning mb-2">~2.52M m³</div>
              <div className="text-sm text-muted-foreground">Total Volume</div>
            </CardContent>
          </Card>
          <Card className="card-elevated">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-info mb-2">49</div>
              <div className="text-sm text-muted-foreground">Photos Captured</div>
            </CardContent>
          </Card>
          <Card className="card-elevated">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-destructive mb-2">18+</div>
              <div className="text-sm text-muted-foreground">Fatalities Reported</div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {recentEvents.map((event) => {
            const config = getSeverityConfig(event.severity);
            return (
              <Card key={event.id} className="card-elevated">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={config.variant} className="text-xs">
                          {event.severity.toUpperCase()}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        {event.location}
                      </CardTitle>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary mb-1">
                        {event.volume}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Material Volume
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Event Description</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {event.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="h-4 w-4 text-warning" />
                        <span className="text-muted-foreground">Cause: </span>
                        <span className="text-foreground font-medium">{event.cause}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Impact Assessment</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {event.damages}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <Camera className="h-4 w-4 text-info" />
                        <span className="text-muted-foreground">{event.imageCount} images available</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-4 border-t border-border/50">
                    <Button variant="outline" size="sm">
                      <Camera className="h-4 w-4 mr-2" />
                      View Images
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center pt-8">
          <Button variant="outline" className="px-8">
            Load More Events
          </Button>
        </div>
      </div>
    </div>
  );
}