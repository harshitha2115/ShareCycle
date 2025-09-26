'use client';

import { useState, useMemo } from 'react';
import { getDonations } from '@/lib/data';
import { DonationCard } from '@/components/donation-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ITEM_CATEGORIES, DonationItem } from '@/lib/definitions';
import { use } from 'react';
import { Search } from 'lucide-react';

const donationsPromise = getDonations();

export default function ItemsPage() {
  const allDonations = use(donationsPromise);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  const filteredDonations = useMemo(() => {
    return allDonations.filter((item: DonationItem) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesSearch = searchTerm.trim() === '' || 
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allDonations, searchTerm, category]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Available Items</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse through the items generously donated by our community.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                type="text"
                placeholder="Search by keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
            />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Categories</SelectItem>
            {ITEM_CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredDonations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredDonations.map((item) => (
            <DonationCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card rounded-lg shadow-sm">
          <p className="text-xl font-medium">No items found</p>
          <p className="text-muted-foreground mt-2">
            Try adjusting your search or filter. No items match your criteria at the moment.
          </p>
        </div>
      )}
    </div>
  );
}
