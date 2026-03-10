import type { MockMembership } from './types';

export const memberships: MockMembership[] = [
  {
    _id: 'mock-membership-basic',
    name: 'Basic',
    description: 'Perfect for getting started. Access to gym floor and basic amenities.',
    price: 29,
    durationDays: 30,
    features: [
      '24/7 gym access',
      'Free fitness assessment',
      'Locker room access',
      'Basic equipment usage',
    ],
    isActive: true,
  },
  {
    _id: 'mock-membership-standard',
    name: 'Standard',
    description: 'Our most popular plan. Includes group classes and more perks.',
    price: 49,
    durationDays: 30,
    features: [
      'Everything in Basic',
      'Unlimited group classes',
      'Sauna & steam room',
      'Guest passes (2/month)',
      'Nutrition consultation (1/year)',
    ],
    isActive: true,
  },
  {
    _id: 'mock-membership-premium',
    name: 'Premium',
    description: 'Full access with personal training sessions and priority booking.',
    price: 89,
    durationDays: 30,
    features: [
      'Everything in Standard',
      '4 PT sessions per month',
      'Priority class booking',
      'Towel service',
      'Complimentary shakes',
      'Exclusive member events',
    ],
    isActive: true,
  },
];
