import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { DonationItem } from '@/lib/definitions';
import { Book, Building2, HardDrive, Shirt } from 'lucide-react';

const categoryIcons: { [key: string]: React.ReactNode } = {
  Books: <Book className="h-4 w-4" />,
  Clothes: <Shirt className="h-4 w-4" />,
  Gadgets: <HardDrive className="h-4 w-4" />,
  Furniture: <Building2 className="h-4 w-4" />,
  Other: <div className="h-4 w-4" />,
};

export function DonationCard({ item }: { item: DonationItem }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="p-0 relative">
        <div className="aspect-w-16 aspect-h-9">
           <Image
            src={item.imageUrl}
            alt={item.description}
            width={600}
            height={400}
            data-ai-hint={item.imageHint}
            className="object-cover w-full h-full"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex justify-between items-center mb-2">
            <Badge variant="secondary" className="flex items-center gap-1">
                {categoryIcons[item.category]}
                {item.category}
            </Badge>
            <Badge variant={item.condition === 'New' || item.condition === 'Like New' ? 'default' : 'outline'}>
                {item.condition}
            </Badge>
        </div>
        <CardDescription className="text-foreground line-clamp-3">
          {item.description}
        </CardDescription>
      </CardContent>
       <CardFooter className="p-4 pt-0">
        <p className="text-xs text-muted-foreground">
            Donated on {new Date(item.createdAt).toLocaleDateString()}
        </p>
      </CardFooter>
    </Card>
  );
}
