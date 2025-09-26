import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Recycle, Heart, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline">About ReShare Circle</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Our mission is simple: connect those who have with those who need, creating a cycle of giving and reuse.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Recycle className="h-8 w-8 text-primary" />
            Our Vision
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/80">
          <p>
            In a world of excess, many valuable items end up in landfills while people in our own communities go without. ReShare Circle was created to bridge this gap. We believe that every item deserves a second chance and that by sharing our surplus, we can build a stronger, more sustainable community.
          </p>
          <p>
            We are more than just a platform; we are a movement. A movement towards conscious consumption, waste reduction, and mutual support.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Heart className="h-6 w-6 text-primary" />
              How It Works
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-foreground/80">
            <p><strong>1. Donate:</strong> Easily list items you no longer need.</p>
            <p><strong>2. Request:</strong> Let the community know what you're looking for.</p>
            <p><strong>3. Match:</strong> Our system helps connect donations to requests.</p>
            <p><strong>4. Share:</strong> Items find a new home, reducing waste and helping a neighbor.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Users className="h-6 w-6 text-primary" />
              Join Our Community
            </CardTitle>
          </CardHeader>
          <CardContent className="text-foreground/80">
            <p>
              Whether you're clearing out your closet, looking for a specific item, or simply believe in our mission, you are a vital part of the ReShare Circle. Every donation and request contributes to a more resourceful and compassionate world.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
