import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles } from "lucide-react"

export function AIRecommendations() {
  return (
    <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Sparkles className="w-5 h-5" />
          AI Recommendations
        </CardTitle>
        <CardDescription>Personalized learning suggestions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <p className="text-sm font-medium">Suggested Topics:</p>
          <div className="flex flex-wrap gap-1">
            <Badge variant="secondary" className="text-xs">
              Advanced React
            </Badge>
            <Badge variant="secondary" className="text-xs">
              TypeScript
            </Badge>
            <Badge variant="secondary" className="text-xs">
              AI/ML Basics
            </Badge>
          </div>
        </div>
        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">
            Based on your learning progress, we recommend exploring advanced React patterns next.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
