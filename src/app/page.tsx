import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Heart, Recycle } from "lucide-react";
import { getDonations } from "@/lib/data";
import { DonationCard } from "@/components/donation-card";

export default async function Home() {
  const recentDonations = (await getDonations()).slice(0, 4);

  return (
    <div className="space-y-16">
      <section className="text-center bg-accent/50 rounded-lg p-8 md:p-12 lg:p-16 shadow-sm">
        <Recycle className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary-foreground-on-accent">
          ReShare Circle
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground-on-accent">
          Donate unused items. Help others. Reduce waste.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="font-bold text-lg">
            <Link href="/donate">
              <Heart className="mr-2 h-5 w-5" /> Donate an Item
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="font-bold text-lg">
            <Link href="/request">
              Request an Item <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold font-headline">Recent Donations</h2>
          <Button asChild variant="link" className="text-primary">
            <Link href="/items">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        {recentDonations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentDonations.map((item) => (
              <DonationCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-card rounded-lg">
            <p className="text-muted-foreground">No donations yet. Be the first to share!</p>
          </div>
        )}
      </section>
    </div>
  );
}
