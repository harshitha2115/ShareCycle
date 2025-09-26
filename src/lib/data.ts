import type { DonationItem, RequestItem } from './definitions';
import { placeholderImages } from './placeholder-images';

// In-memory store for donations
let donations: DonationItem[] = [
  {
    id: '1',
    category: 'Books',
    description: 'A collection of over 20 classic literature novels. Perfect for a book lover.',
    condition: 'Good',
    status: 'Available',
    imageUrl: placeholderImages.find(p => p.id === 'book-1')?.imageUrl || '',
    imageHint: placeholderImages.find(p => p.id === 'book-1')?.imageHint || '',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    donor: { name: 'Jane Doe', email: 'jane@example.com' },
  },
  {
    id: '2',
    category: 'Clothes',
    description: 'Men\'s winter jacket, size L. Barely used, in excellent condition.',
    condition: 'Like New',
    status: 'Available',
    imageUrl: placeholderImages.find(p => p.id === 'clothes-1')?.imageUrl || '',
    imageHint: placeholderImages.find(p => p.id === 'clothes-1')?.imageHint || '',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    donor: { name: 'John Smith', email: 'john@example.com' },
  },
  {
    id: '3',
    category: 'Furniture',
    description: 'A sturdy wooden coffee table with minor scratches. Great for a living room.',
    condition: 'Fair',
    status: 'Available',
    imageUrl: placeholderImages.find(p => p.id === 'furniture-1')?.imageUrl || '',
    imageHint: placeholderImages.find(p => p.id === 'furniture-1')?.imageHint || '',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    donor: { name: 'Emily White', email: 'emily@example.com' },
  },
  {
    id: '4',
    category: 'Gadgets',
    description: 'An older model Android tablet. Still works for browsing and reading.',
    condition: 'Good',
    status: 'Available',
    imageUrl: placeholderImages.find(p => p.id === 'gadget-1')?.imageUrl || '',
    imageHint: placeholderImages.find(p => p.id === 'gadget-1')?.imageHint || '',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    donor: { name: 'Michael Brown', email: 'michael@example.com' },
  },
  {
    id: '5',
    category: 'Clothes',
    description: 'A pair of running shoes, size 9. Good for casual wear.',
    condition: 'Good',
    status: 'Available',
    imageUrl: placeholderImages.find(p => p.id === 'clothes-2')?.imageUrl || '',
    imageHint: placeholderImages.find(p => p.id === 'clothes-2')?.imageHint || '',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
    donor: { name: 'Sarah Green', email: 'sarah@example.com' },
  }
];

// In-memory store for requests
let requests: RequestItem[] = [
  {
    id: 'req-1',
    category: 'Books',
    description: 'I\'m a student looking for any fiction books to build a small personal library.',
    status: 'Pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    requester: { name: 'Alice Johnson', email: 'alice@example.com' },
  },
  {
    id: 'req-2',
    category: 'Furniture',
    description: 'Just moved into a new apartment and in need of a coffee table for my living room. Anything helps!',
    status: 'Pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    requester: { name: 'Bob Williams', email: 'bob@example.com' },
  },
  {
    id: 'req-3',
    category: 'Gadgets',
    description: 'Looking for a simple tablet for my child to use for educational apps.',
    status: 'Pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    requester: { name: 'Charlie Davis', email: 'charlie@example.com' },
  }
];

// Simulate database operations
export async function getDonations(): Promise<DonationItem[]> {
  // Sort by most recent
  return [...donations].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getDonationById(id: string): Promise<DonationItem | undefined> {
  return donations.find(d => d.id === id);
}

export async function addDonation(item: Omit<DonationItem, 'id' | 'createdAt' | 'status'>): Promise<DonationItem> {
  const newItem: DonationItem = {
    ...item,
    id: String(Date.now() + Math.random()),
    createdAt: new Date().toISOString(),
    status: 'Available',
  };
  donations.unshift(newItem); // Add to the beginning of the array
  return newItem;
}

export async function getRequests(): Promise<RequestItem[]> {
   // Sort by most recent
  return [...requests].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function addRequest(item: Omit<RequestItem, 'id' | 'createdAt' | 'status'>): Promise<RequestItem> {
    const newItem: RequestItem = {
    ...item,
    id: String(Date.now() + Math.random()),
    createdAt: new Date().toISOString(),
    status: 'Pending',
  };
  requests.unshift(newItem);
  return newItem;
}
