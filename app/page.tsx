import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Zap, Leaf, Calculator } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/30 via-background to-accent/20 flex flex-col">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 text-center flex-1">
        <div className="max-w-4xl mx-auto">
          {/* Logo and Title */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-primary rounded-full">
                <Zap className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="font-cursive text-6xl md:text-7xl font-bold text-primary">WattWise</h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium">
              Track your appliance usage and save energy!
            </p>
          </div>

          {/* CTA Button */}
          <div className="mb-16">
            <Link href="/calculator">
              <Button
                size="lg"
                className="px-8 py-4 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Calculator className="mr-2 h-5 w-5" />
                Start Exploring
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-accent rounded-full w-fit mx-auto mb-4">
                  <Calculator className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Smart Calculator</h3>
                <p className="text-muted-foreground">
                  Calculate daily energy costs and CO₂ emissions for your appliances
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-accent rounded-full w-fit mx-auto mb-4">
                  <Leaf className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Eco-Friendly</h3>
                <p className="text-muted-foreground">
                  Track your carbon footprint and make environmentally conscious decisions
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-accent rounded-full w-fit mx-auto mb-4">
                  <Zap className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Save Money</h3>
                <p className="text-muted-foreground">Optimize your energy usage and reduce electricity bills</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <footer className="py-6 text-center border-t border-border/20">
        <p className="text-sm text-muted-foreground">
          Created by <span className="font-semibold text-foreground">Muhammad Omar Rasin</span>
        </p>
      </footer>
    </div>
  )
}
