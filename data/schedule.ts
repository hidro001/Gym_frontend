import type { MockScheduleItem } from './types';

export const schedule: MockScheduleItem[] = [
  { _id: 's1', dayOfWeek: 1, startTime: '06:00', endTime: '07:00', capacity: 20, programName: 'Morning HIIT' },
  { _id: 's2', dayOfWeek: 1, startTime: '09:00', endTime: '10:00', capacity: 15, programName: 'Strength Training' },
  { _id: 's3', dayOfWeek: 1, startTime: '17:00', endTime: '18:00', capacity: 25, programName: 'CrossFit' },
  { _id: 's4', dayOfWeek: 1, startTime: '18:30', endTime: '19:30', capacity: 20, programName: 'Yoga & Flexibility' },
  { _id: 's5', dayOfWeek: 2, startTime: '06:30', endTime: '07:30', capacity: 20, programName: 'Fat Loss Program' },
  { _id: 's6', dayOfWeek: 2, startTime: '12:00', endTime: '13:00', capacity: 15, programName: 'Lunchtime Express' },
  { _id: 's7', dayOfWeek: 2, startTime: '17:30', endTime: '18:30', capacity: 25, programName: 'Bodybuilding' },
  { _id: 's8', dayOfWeek: 3, startTime: '06:00', endTime: '07:00', capacity: 20, programName: 'Morning HIIT' },
  { _id: 's9', dayOfWeek: 3, startTime: '10:00', endTime: '11:00', capacity: 12, programName: 'Yoga & Flexibility' },
  { _id: 's10', dayOfWeek: 3, startTime: '18:00', endTime: '19:00', capacity: 25, programName: 'Strength Training' },
  { _id: 's11', dayOfWeek: 4, startTime: '07:00', endTime: '08:00', capacity: 20, programName: 'CrossFit' },
  { _id: 's12', dayOfWeek: 4, startTime: '17:00', endTime: '18:00', capacity: 20, programName: 'HIIT Training' },
  { _id: 's13', dayOfWeek: 5, startTime: '06:00', endTime: '07:00', capacity: 20, programName: 'Fat Loss Program' },
  { _id: 's14', dayOfWeek: 5, startTime: '09:00', endTime: '10:00', capacity: 15, programName: 'Yoga & Flexibility' },
  { _id: 's15', dayOfWeek: 5, startTime: '17:30', endTime: '18:30', capacity: 25, programName: 'Bodybuilding' },
  { _id: 's16', dayOfWeek: 6, startTime: '08:00', endTime: '09:00', capacity: 30, programName: 'Weekend Bootcamp' },
  { _id: 's17', dayOfWeek: 6, startTime: '10:00', endTime: '11:00', capacity: 20, programName: 'Yoga & Flexibility' },
];
