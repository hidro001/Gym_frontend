import type { MockTrainer } from './types';

export const trainers: MockTrainer[] = [
  {
    _id: 'mock-trainer-1',
    specialization: 'Strength & Conditioning',
    bio: 'Former collegiate athlete with 10+ years of experience. Specializes in powerlifting and athletic performance.',
    isAvailable: true,
    experience: '10+ years',
    rating: 4.9,
    userId: {
      firstName: 'Marcus',
      lastName: 'Johnson',
      avatar: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400',
    },
  },
  {
    _id: 'mock-trainer-2',
    specialization: 'HIIT & Fat Loss',
    bio: 'Certified personal trainer and nutrition coach. Passionate about helping clients achieve sustainable weight loss and energy.',
    isAvailable: true,
    experience: '7 years',
    rating: 4.8,
    userId: {
      firstName: 'Sarah',
      lastName: 'Chen',
      avatar: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400',
    },
  },
  {
    _id: 'mock-trainer-3',
    specialization: 'CrossFit & Functional Fitness',
    bio: 'CrossFit Level 2 trainer. Competes in local functional fitness competitions and loves coaching beginners to advanced athletes.',
    isAvailable: true,
    experience: '6 years',
    rating: 4.9,
    userId: {
      firstName: 'David',
      lastName: 'Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400',
    },
  },
  {
    _id: 'mock-trainer-4',
    specialization: 'Bodybuilding & Nutrition',
    bio: 'IFBB-certified coach with a focus on hypertrophy and contest prep. Believes in science-based training and recovery.',
    isAvailable: true,
    experience: '12 years',
    rating: 5.0,
    userId: {
      firstName: 'Elena',
      lastName: 'Petrova',
      avatar: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400',
    },
  },
  {
    _id: 'mock-trainer-5',
    specialization: 'Yoga & Mobility',
    bio: 'RYT-500 certified yoga instructor. Combines traditional yoga with modern mobility work for injury prevention and flexibility.',
    isAvailable: true,
    experience: '8 years',
    rating: 4.7,
    userId: {
      firstName: 'Priya',
      lastName: 'Sharma',
      avatar: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
    },
  },
];
