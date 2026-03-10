import type { MockProgram } from './types';

export const programs: MockProgram[] = [
  {
    _id: 'mock-program-1',
    name: 'Strength Training',
    description:
      'Build muscle and improve overall strength with guided workouts. Perfect for anyone looking to increase lean mass and functional strength.',
    image: '/images/programs/strength.jpg',
    duration: 8,
    difficulty: 'intermediate',
    category: 'Strength',
    isActive: true,
  },
  {
    _id: 'mock-program-2',
    name: 'CrossFit',
    description:
      'High-intensity functional fitness that combines weightlifting, cardio, and bodyweight exercises. Constantly varied, high-intensity workouts.',
    image: '/images/programs/crossfit.jpg',
    duration: 12,
    difficulty: 'advanced',
    category: 'Functional',
    isActive: true,
  },
  {
    _id: 'mock-program-3',
    name: 'Fat Loss Program',
    description:
      'Structured program designed to maximize fat burn through a mix of cardio, resistance training, and nutrition guidance.',
    image: '/images/programs/fat-loss.jpg',
    duration: 6,
    difficulty: 'beginner',
    category: 'Weight Loss',
    isActive: true,
  },
  {
    _id: 'mock-program-4',
    name: 'HIIT Training',
    description:
      'High-Intensity Interval Training to boost metabolism and endurance. Short bursts of intense effort followed by recovery periods.',
    image: '/images/programs/hiit.jpg',
    duration: 4,
    difficulty: 'intermediate',
    category: 'Cardio',
    isActive: true,
  },
  {
    _id: 'mock-program-5',
    name: 'Bodybuilding',
    description:
      'Classic hypertrophy-focused program for muscle definition and size. Split routines with progressive overload principles.',
    image: '/images/programs/bodybuilding.jpg',
    duration: 10,
    difficulty: 'advanced',
    category: 'Strength',
    isActive: true,
  },
  {
    _id: 'mock-program-6',
    name: 'Yoga & Flexibility',
    description:
      'Improve flexibility, balance, and mental focus. Suitable for all levels with modifications for beginners to advanced.',
    image: '/images/programs/yoga.jpg',
    duration: 8,
    difficulty: 'beginner',
    category: 'Mind & Body',
    isActive: true,
  },
];
