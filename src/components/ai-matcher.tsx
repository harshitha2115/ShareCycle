'use client';

import { useState } from 'react';
import type { DonationItem, RequestItem } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { aiAssistedItemMatching } from '@/ai/flows/ai-assisted-item-matching';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader, Wand2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function AiMatcher({ donations, requests }: { donations: DonationItem[], requests: RequestItem[] }) {
  const [selectedDonationId, setSelectedDonationId] = useState<string | null>(null);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMatch = async () => {
    if (!selectedDonationId || !selectedRequestId) return;

    const donation = donations.find(d => d.id === selectedDonationId);
    const request = requests.find(r => r.id === selectedRequestId);

    if (!donation || !request) return;

    setIsLoading(true);
    setSuggestion(null);
    setError(null);

    try {
      const result = await aiAssistedItemMatching({
        donatedItemCategory: donation.category,
        donatedItemDescription: donation.description,
        userRequestCategory: request.category,
        userRequestDescription: request.description,
      });
      setSuggestion(result.matchSuggestion);
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating the suggestion.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Available Donations ({donations.length})</CardTitle>
            <CardDescription>Select one item to match.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72">
              <RadioGroup value={selectedDonationId || undefined} onValueChange={setSelectedDonationId} className="space-y-2">
                {donations.map(item => (
                  <Label key={item.id} htmlFor={`donation-${item.id}`} className="flex items-start gap-3 p-3 border rounded-md has-[:checked]:bg-accent has-[:checked]:border-primary transition-colors cursor-pointer">
                    <RadioGroupItem value={item.id} id={`donation-${item.id}`} />
                    <div>
                      <p className="font-semibold">{item.category}: <span className="font-normal">{item.description.substring(0, 50)}...</span></p>
                      <p className="text-sm text-muted-foreground">Condition: {item.condition}</p>
                    </div>
                  </Label>
                ))}
              </RadioGroup>
            </ScrollArea>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pending Requests ({requests.length})</CardTitle>
            <CardDescription>Select one request to match.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72">
              <RadioGroup value={selectedRequestId || undefined} onValueChange={setSelectedRequestId} className="space-y-2">
                {requests.map(item => (
                  <Label key={item.id} htmlFor={`request-${item.id}`} className="flex items-start gap-3 p-3 border rounded-md has-[:checked]:bg-accent has-[:checked]:border-primary transition-colors cursor-pointer">
                    <RadioGroupItem value={item.id} id={`request-${item.id}`} />
                    <div>
                      <p className="font-semibold">{item.category}: <span className="font-normal">{item.description.substring(0, 50)}...</span></p>
                      <p className="text-sm text-muted-foreground">Requested on {new Date(item.createdAt).toLocaleDateString()}</p>
                    </div>
                  </Label>
                ))}
              </RadioGroup>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
      
      <div className="text-center">
        <Button onClick={handleMatch} disabled={!selectedDonationId || !selectedRequestId || isLoading} size="lg">
          {isLoading ? <Loader className="mr-2 h-5 w-5 animate-spin" /> : <Wand2 className="mr-2 h-5 w-5" />}
          {isLoading ? 'Generating...' : 'Suggest Match'}
        </Button>
      </div>

      {(suggestion || error || isLoading) && (
        <>
            <Separator className="my-8"/>
            <Card className="shadow-xl animate-in fade-in-50 duration-500">
                <CardHeader>
                    <CardTitle className="text-2xl">AI Match Suggestion</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <Loader className="h-5 w-5 animate-spin" />
                            <p>Analyzing the items... please wait.</p>
                        </div>
                    )}
                    {error && (
                        <Alert variant="destructive">
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                    {suggestion && (
                        <Alert className="bg-green-50 border-green-200">
                            <Wand2 className="h-4 w-4 !text-green-700" />
                            <AlertTitle className="text-green-900">Suggestion Ready</AlertTitle>
                            <AlertDescription className="text-green-800 prose-sm">
                                {suggestion}
                            </AlertDescription>
                        </Alert>
                    )}
                </CardContent>
            </Card>
        </>
      )}
    </div>
  );
}
