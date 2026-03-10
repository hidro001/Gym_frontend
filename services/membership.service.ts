import { api } from './api';
import type { Membership } from '@/types';

export interface MyMembershipResponse {
  membership: {
    membership: Membership;
    startDate: string;
    endDate: string;
    isActive: boolean;
  } | null;
}

export async function fetchMemberships(activeOnly = true): Promise<Membership[]> {
  const { data } = await api.get<{ memberships: Membership[] }>(
    '/memberships',
    activeOnly ? {} : { params: { active: 'false' } }
  );
  return data.memberships;
}

export async function fetchMyMembership(): Promise<MyMembershipResponse['membership']> {
  const { data } = await api.get<MyMembershipResponse>('/memberships/my');
  return data.membership;
}

export async function purchaseMembership(
  membershipId: string,
  paymentMethod: string
): Promise<{ payment: unknown }> {
  const { data } = await api.post<{ success: boolean; payment: unknown }>('/memberships/purchase', {
    membershipId,
    paymentMethod,
  });
  return { payment: data.payment };
}
