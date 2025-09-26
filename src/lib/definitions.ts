export const ITEM_CATEGORIES = ['Books', 'Clothes', 'Gadgets', 'Furniture', 'Other'] as const;
export const ITEM_CONDITIONS = ['New', 'Like New', 'Good', 'Fair'] as const;

export type ItemCategory = typeof ITEM_CATEGORIES[number];
export type ItemCondition = typeof ITEM_CONDITIONS[number];

export type DonationItem = {
  id: string;
  category: ItemCategory;
  description: string;
  condition: ItemCondition;
  status: 'Available' | 'Assigned' | 'Delivered';
  imageUrl: string;
  imageHint: string;
  createdAt: string; // ISO 8601 format
  donor: {
    name: string;
    email: string;
  };
};

export type RequestItem = {
  id: string;
  category: ItemCategory;
  description: string;
  status: 'Pending' | 'Matched';
  createdAt: string; // ISO 8601 format
  requester: {
    name: string;
    email: string;
  };
};
