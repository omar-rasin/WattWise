"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, RotateCcw, Info, Zap, Leaf, DollarSign, AlertCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const appliances = [
  {
    name: "1 Ton AC",
    power: 850,
    tip: "Air conditioners consume the most energy. Consider using fans when possible and maintain optimal temperature (24-26°C).",
  },
  {
    name: "1.5 Ton AC",
    power: 1740,
    tip: "Larger ACs consume significantly more power. Ensure proper insulation and regular maintenance for efficiency.",
  },
  {
    name: "2 Ton AC",
    power: 1990,
    tip: "High-capacity ACs are energy-intensive. Use programmable timers and zone cooling to optimize usage.",
  },
  {
    name: "LED Bulb (9W)",
    power: 9,
    tip: "LED bulbs are highly efficient. Replace all incandescent bulbs with LEDs to save up to 80% energy.",
  },
  {
    name: "LED Bulb (12W)",
    power: 12,
    tip: "Perfect for general lighting. Use daylight sensors and timers to reduce unnecessary usage.",
  },
  {
    name: "LED Bulb (24W)",
    power: 24,
    tip: "Bright LED for larger spaces. Consider using multiple smaller bulbs for better light distribution.",
  },
  {
    name: "Portable Air Cooler",
    power: 150,
    tip: "Energy-efficient cooling option. Works best in dry climates and well-ventilated areas.",
  },
  {
    name: "Refrigerator (240L)",
    power: 750,
    tip: "Runs 24/7. Keep it well-maintained, avoid frequent door opening, and ensure proper ventilation around the unit.",
  },
  {
    name: "Electric Iron",
    power: 1000,
    tip: "High power consumption when heating. Iron multiple clothes at once and use appropriate temperature settings.",
  },
  {
    name: "Pedestal Fan",
    power: 80,
    tip: "Energy-efficient cooling alternative to AC. Use oscillation feature and clean blades regularly for optimal airflow.",
  },
  {
    name: "Ceiling Fan",
    power: 33,
    tip: "Most energy-efficient cooling option. Use with AC to circulate air and reduce AC load by 2-3°C.",
  },
  {
    name: "Electric Heater",
    power: 1500,
    tip: "High energy consumption appliance. Use only when necessary and consider insulating rooms to retain heat.",
  },
  {
    name: "Desktop PC",
    power: 200,
    tip: "Enable power saving modes and turn off when not in use. Consider upgrading to energy-efficient components.",
  },
]

export default function CalculatorPage() {
  const [usage, setUsage] = useState<Record<string, number>>({})

  const updateUsage = (appliance: string, hours: number) => {
    setUsage((prev) => ({
      ...prev,
      [appliance]: Math.max(0, Math.min(24, hours)), // Limit between 0-24 hours
    }))
  }

  const resetAll = () => {
    setUsage({})
  }

  const calculateDailyCost = (power: number, hours: number) => {
    return (power / 1000) * hours * 8.95 // 8.95 Tk/kWh
  }

  const calculateDailyCO2 = (power: number, hours: number) => {
    return (power / 1000) * hours * 0.504 // 0.504 kg CO₂/kWh
  }

  const totalCost = appliances.reduce((sum, appliance) => {
    const hours = usage[appliance.name] || 0
    return sum + calculateDailyCost(appliance.power, hours)
  }, 0)

  const totalCO2 = appliances.reduce((sum, appliance) => {
    const hours = usage[appliance.name] || 0
    return sum + calculateDailyCO2(appliance.power, hours)
  }, 0)

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-secondary/30 via-background to-accent/20">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Energy Cost Calculator</h1>
                <p className="text-muted-foreground">Enter daily usage hours for each appliance</p>
              </div>
            </div>
            <Button onClick={resetAll} variant="outline" size="sm" className="gap-2 bg-transparent">
              <RotateCcw className="h-4 w-4" />
              Reset All
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Appliances Input */}
            <div className="lg:col-span-2">
              <div className="grid sm:grid-cols-2 gap-4">
                {appliances.map((appliance, index) => {
                  const hours = usage[appliance.name] || 0
                  const dailyCost = calculateDailyCost(appliance.power, hours)
                  const dailyCO2 = calculateDailyCO2(appliance.power, hours)

                  return (
                    <Card key={index} className="border border-border/50 shadow-md bg-card/90 backdrop-blur-sm">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg flex items-center gap-2">
                            {appliance.name}
                            <Tooltip>
                              <TooltipTrigger>
                                <Info className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs">
                                <p className="text-sm">{appliance.tip}</p>
                              </TooltipContent>
                            </Tooltip>
                          </CardTitle>
                          <span className="text-sm font-mono bg-accent/20 px-2 py-1 rounded text-accent-foreground">
                            {appliance.power} W
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor={`hours-${index}`} className="text-sm font-medium">
                            Hours per day
                          </Label>
                          <Input
                            id={`hours-${index}`}
                            type="number"
                            min="0"
                            max="24"
                            step="0.5"
                            value={hours || ""}
                            onChange={(e) => updateUsage(appliance.name, Number.parseFloat(e.target.value) || 0)}
                            placeholder="0"
                            className="mt-1"
                          />
                        </div>

                        {hours > 0 && (
                          <div className="space-y-2 pt-2 border-t border-border/50">
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-1 text-muted-foreground">
                                <DollarSign className="h-3 w-3" />
                                Daily Cost:
                              </span>
                              <span className="font-semibold text-foreground">৳{dailyCost.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-1 text-muted-foreground">
                                <Leaf className="h-3 w-3" />
                                Daily CO₂:
                              </span>
                              <span className="font-semibold text-foreground">{dailyCO2.toFixed(3)} kg</span>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-6">
              <Card className="border-0 shadow-xl bg-primary/5 backdrop-blur-sm sticky top-8">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Daily Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border/50">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        <span className="font-medium">Total Daily Cost</span>
                      </div>
                      <span className="text-2xl font-bold text-primary">৳{totalCost.toFixed(2)}</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border/50">
                      <div className="flex items-center gap-2">
                        <Leaf className="h-5 w-5 text-accent" />
                        <span className="font-medium">Total Daily CO₂</span>
                      </div>
                      <span className="text-2xl font-bold text-accent">{totalCO2.toFixed(2)} kg</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border/50">
                    <h4 className="font-semibold text-foreground">Monthly Estimates</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Cost:</span>
                        <span className="font-semibold">৳{(totalCost * 30).toFixed(0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly CO₂:</span>
                        <span className="font-semibold">{(totalCO2 * 30).toFixed(1)} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Yearly Cost:</span>
                        <span className="font-semibold">৳{(totalCost * 365).toFixed(0)}</span>
                      </div>
                    </div>
                  </div>

                  {totalCO2 > 0 && (
                    <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
                      <p className="text-xs text-muted-foreground">
                        💡 <strong>Tip:</strong> Your daily CO₂ emission of {totalCO2.toFixed(2)} kg is equivalent to
                        driving approximately {(totalCO2 * 4.6).toFixed(1)} km in a typical car.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Disclaimer at the bottom of the page */}
          <div className="mt-8">
            <Card className="border-amber-200 bg-amber-50/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-amber-800">
                    <strong>Note:</strong> These calculations are approximations based on average power consumption and
                    standard electricity rates. Actual costs may vary due to factors such as appliance efficiency, usage
                    patterns, local electricity rates, and seasonal variations.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
