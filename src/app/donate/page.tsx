import { DonationForm } from "@/components/donation-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DonatePage({ searchParams }: { searchParams: { status?: string } }) {
  if (searchParams.status === 'success') {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <CheckCircle className="mx-auto h-24 w-24 text-green-500" />
        <h1 className="mt-6 text-3xl font-bold font-headline">Thank you for your donation!</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your item has been listed and will soon find a new home. You're making a real difference in the community.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild>
            <Link href="/items">Browse More Items</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline">Donate an Item</CardTitle>
          <CardDescription>
            Fill out the form below to donate an item. Your generosity helps others and reduces waste.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DonationForm />
        </CardContent>
      </Card>
    </div>
  );
}
