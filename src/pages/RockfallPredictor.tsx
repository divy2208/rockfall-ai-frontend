import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { BarChart, MessageSquare, ShieldCheck, ListChecks, AlertTriangle, Info, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import topoBg from "@/assets/topo-background.jpg";

// Updated schema with only 6 parameters
const formSchema = z.object({
  slope_angle: z.number().min(30).max(90),
  slope_height: z.number().min(50).max(500),
  rock_type: z.enum(["Granite", "Limestone", "Sandstone", "Shale"]),
  fracture_density: z.enum(["Low", "Medium", "High"]),
  rainfall_24h: z.number().min(0).max(50),
  days_since_blast: z.number().min(0).max(30),
});

interface PredictionResult {
  risk_score: number;
  risk_category: "Low" | "Moderate" | "High" | "Critical";
  confidence_score: number;
  recommendations: string[];
}

export default function RockfallPredictorPage() {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      slope_angle: 65,
      slope_height: 150,
      rock_type: "Sandstone",
      fracture_density: "Medium",
      rainfall_24h: 10,
      days_since_blast: 12,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    
    try {
      // Log the JSON being sent to the console
      console.log("Sending JSON to API:", JSON.stringify(values, null, 2));
      
      const response = await fetch("https://rockfall-ai-backend.onrender.com/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Analysis failed. Please check the API server.");
      }

      const data = await response.json();
      setResult(data.prediction); 
      toast.success("Analysis complete!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }
  
  const getAlertVariant = (category?: string) => {
    if (category === 'Critical' || category === 'High') return 'destructive';
    return 'default';
  }

  return (
    <div
      className="min-h-screen p-6 bg-cover bg-center"
      style={{ backgroundImage: `url(${topoBg})` }}
    >
      <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-3xl">Rockfall Prediction System</CardTitle>
          <CardDescription>
            Input geological and environmental parameters to assess rockfall risk.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Updated input fields with only 6 parameters */}
              <div className="space-y-6">
                 <FormField control={form.control} name="slope_angle" render={({ field }) => ( <FormItem> <FormLabel>Slope Angle: {field.value}°</FormLabel> <FormControl><Slider min={30} max={90} step={1} value={[field.value]} onValueChange={(v) => field.onChange(v[0])} /></FormControl> </FormItem> )}/>
                 <FormField control={form.control} name="slope_height" render={({ field }) => ( <FormItem> <FormLabel>Slope Height: {field.value} m</FormLabel> <FormControl><Slider min={50} max={500} step={10} value={[field.value]} onValueChange={(v) => field.onChange(v[0])} /></FormControl> </FormItem> )}/>
                 <FormField control={form.control} name="rainfall_24h" render={({ field }) => ( <FormItem> <FormLabel>24h Rainfall: {field.value} mm</FormLabel> <FormControl><Slider min={0} max={50} step={1} value={[field.value]} onValueChange={(v) => field.onChange(v[0])} /></FormControl> </FormItem> )}/>
              </div>
              <div className="space-y-6">
                 <FormField control={form.control} name="rock_type" render={({ field }) => ( <FormItem> <FormLabel>Rock Type</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl> <SelectContent> <SelectItem value="Granite">Granite</SelectItem> <SelectItem value="Limestone">Limestone</SelectItem> <SelectItem value="Sandstone">Sandstone</SelectItem> <SelectItem value="Shale">Shale</SelectItem> </SelectContent> </Select> </FormItem> )}/>
                 <FormField control={form.control} name="fracture_density" render={({ field }) => ( <FormItem> <FormLabel>Fracture Density</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl> <SelectContent> <SelectItem value="Low">Low</SelectItem> <SelectItem value="Medium">Medium</SelectItem> <SelectItem value="High">High</SelectItem> </SelectContent> </Select> </FormItem> )}/>
                 <FormField control={form.control} name="days_since_blast" render={({ field }) => ( <FormItem> <FormLabel>Days Since Last Blast: {field.value}</FormLabel> <FormControl><Slider min={0} max={30} step={1} value={[field.value]} onValueChange={(v) => field.onChange(v[0])} /></FormControl> </FormItem> )}/>
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4 mt-4">
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? "Analyzing..." : "Analyze Risk"}
              </Button>
              
              {result && (
                <div className="w-full space-y-6 pt-6 animate-fade-in">
                    {(() => {
                    const config = {
                        'Critical': { variant: 'destructive', iconColor: 'text-destructive', icon: <AlertTriangle className="h-6 w-6 text-destructive" />, glowClass: 'shadow-destructive/40' },
                        'High': { variant: 'destructive', iconColor: 'text-red-500', icon: <AlertTriangle className="h-6 w-6 text-red-500" />, glowClass: 'shadow-red-500/40' },
                        'Moderate': { variant: 'warning', iconColor: 'text-warning', icon: <AlertTriangle className="h-6 w-6 text-warning" />, glowClass: 'shadow-warning/30' },
                        'Low': { variant: 'success', iconColor: 'text-success', icon: <ShieldCheck className="h-6 w-6 text-success" />, glowClass: 'shadow-success/30' },
                        'default': { variant: 'info', iconColor: 'text-info', icon: <Info className="h-6 w-6 text-info" />, glowClass: 'shadow-info/30' }
                    };
                    const theme = config[result.risk_category] || config.default;
                    const confidenceColor = result.confidence_score > 0.85 ? 'text-success' : result.confidence_score > 0.6 ? 'text-warning' : 'text-destructive';
                    const circumference = 2 * Math.PI * 45; // 2 * pi * radius

                    return (
                        <>
                        <Card className={`card-elevated border-l-4 ${theme.variant === 'destructive' ? 'border-destructive' : theme.variant === 'warning' ? 'border-warning' : theme.variant === 'success' ? 'border-success' : 'border-info'} shadow-lg ${theme.glowClass}`}>
                            <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                            <div className="flex-shrink-0">
                                {theme.icon}
                            </div>
                            <div className="flex-grow text-center md:text-left">
                                <p className={`text-2xl font-bold ${theme.iconColor}`}>{result.risk_category} Risk Detected</p>
                                <p className="text-muted-foreground">Based on the predictive model analysis.</p>
                            </div>
                            <div className="text-center md:text-right">
                                <p className="text-sm text-muted-foreground">Calculated Risk Score</p>
                                <p className={`text-5xl font-bold ${theme.iconColor}`}>{(result.risk_score * 100).toFixed(1)}%</p>
                            </div>
                            <Button variant="outline" className="w-full md:w-auto h-auto shrink-0 bg-secondary hover:bg-accent" onClick={() => toast.info("SMS sending functionality can be configured here.")}>
                                <MessageSquare className="h-5 w-5 mr-2"/>
                                <div className="text-left">
                                <p className="font-semibold">Send SMS Alert</p>
                                <p className="text-xs text-muted-foreground">Notify Personnel</p>
                                </div>
                            </Button>
                            </CardContent>
                        </Card>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="card-elevated">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                                Model Confidence
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex items-center justify-center">
                                <div className="relative h-32 w-32">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle className="text-border" strokeWidth="8" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                                    <circle 
                                    className={`${confidenceColor} transition-all duration-500`}
                                    strokeWidth="8"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={circumference - (result.confidence_score / 1) * circumference}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="45"
                                    cx="50"
                                    cy="50"
                                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className={`text-3xl font-bold ${confidenceColor}`}>{(result.confidence_score * 100).toFixed(1)}%</span>
                                </div>
                                </div>
                            </CardContent>
                            </Card>
                            <Card className="card-elevated">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                <ListChecks className="h-4 w-4 text-muted-foreground" />
                                Recommended Actions
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                {result.recommendations.map((rec, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                                    <span className="text-sm text-muted-foreground">{rec}</span>
                                    </li>
                                ))}
                                </ul>
                            </CardContent>
                            </Card>
                        </div>
                        </>
                    );
                    })()}
                </div>
                )}
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}