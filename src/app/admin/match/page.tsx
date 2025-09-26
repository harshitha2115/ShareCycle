import { getDonations, getRequests } from "@/lib/data";
import { AiMatcher } from "@/components/ai-matcher";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminMatchPage() {
    const donations = await getDonations();
    const requests = await getRequests();

    const availableDonations = donations.filter(d => d.status === 'Available');
    const pendingRequests = requests.filter(r => r.status === 'Pending');

    return (
        <div className="space-y-8">
            <Card className="bg-accent/30">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold font-headline">AI-Assisted Item Matching</CardTitle>
                    <CardDescription>
                        Select a donated item and a user request below, then click "Suggest Match" to get an AI-powered recommendation.
                    </CardDescription>
                </CardHeader>
            </Card>
            
            <AiMatcher donations={availableDonations} requests={pendingRequests} />
        </div>
    );
}