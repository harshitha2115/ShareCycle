import { RequestForm } from "@/components/request-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function RequestPage({ searchParams }: { searchParams: { status?: string } }) {
  if (searchParams.status === 'success') {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <CheckCircle className="mx-auto h-24 w-24 text-green-500" />
        <h1 className="mt-6 text-3xl font-bold font-headline">Your request has been submitted!</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We've received your request and our team will work on finding a matching item. We'll notify you via email.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild>
            <Link href="/items">Browse Available Items</Link>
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
          <CardTitle className="text-3xl font-bold font-headline">Request an Item</CardTitle>
          <CardDescription>
            In need of something? Let our community know by filling out the form below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RequestForm />
        </CardContent>
      </Card>
    </div>
  );
}
