import {
  authLogin,
  authLogout,
  authMe,
  authRegister,
  type LoginDto,
  type RegisterDto,
  type User,
} from '@cms-prototype/api-client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';

export const authQueryKey = ['auth', 'me'] as const;

export function useCurrentUser() {
  return useQuery<User>({
    queryKey: authQueryKey,
    queryFn: authMe,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAuthActions() {
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: (payload: LoginDto) => authLogin(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: authQueryKey });
    },
  });

  const registerMutation = useMutation({
    mutationFn: (payload: RegisterDto) => authRegister(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: authQueryKey });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authLogout(),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: authQueryKey });
      queryClient.removeQueries({ queryKey: ['orders'] });
    },
  });

  return { loginMutation, registerMutation, logoutMutation };
}
