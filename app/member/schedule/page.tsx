'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchWorkoutSchedules } from '@/services/workoutSchedule.service';
import { schedule as mockSchedule } from '@/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { WorkoutSchedule } from '@/types';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Map mock schedule items to WorkoutSchedule-like shape for display */
function mockToScheduleLike(
  items: typeof mockSchedule
): Array<WorkoutSchedule & { programId?: { name: string } }> {
  return items.map((s) => ({
    _id: s._id,
    programId: { name: s.programName },
    trainerId: '',
    dayOfWeek: s.dayOfWeek,
    startTime: s.startTime,
    endTime: s.endTime,
    capacity: s.capacity,
    isActive: true,
  }));
}

export default function MemberSchedulePage() {
  const { data: apiSchedules, isLoading } = useQuery({
    queryKey: ['workout-schedules'],
    queryFn: () => fetchWorkoutSchedules(),
  });
  const scheduleList = (apiSchedules ?? []).length > 0 ? apiSchedules! : mockToScheduleLike(mockSchedule);

  const byDay = scheduleList.reduce<Record<number, typeof scheduleList>>((acc, s) => {
    if (!acc[s.dayOfWeek]) acc[s.dayOfWeek] = [];
    acc[s.dayOfWeek].push(s);
    return acc;
  }, {});

  if (isLoading) {
    return <p className="text-muted-foreground">Loading...</p>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Workout Schedule</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1, 2, 3, 4, 5, 6].map((day) => (
          <Card key={day}>
            <CardHeader>
              <CardTitle>{DAYS[day]}</CardTitle>
            </CardHeader>
            <CardContent>
              {(byDay[day] ?? []).length === 0 ? (
                <p className="text-sm text-muted-foreground">No classes scheduled.</p>
              ) : (
                <ul className="space-y-2">
                  {(byDay[day] ?? []).map((s) => (
                    <li key={s._id} className="text-sm">
                      <span className="font-medium">
                        {typeof s.programId === 'object' && s.programId && 'name' in s.programId
                          ? s.programId.name
                          : 'Program'}
                      </span>
                      {' · '}
                      {s.startTime} – {s.endTime}
                      {' · '}
                      Capacity: {s.capacity}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
