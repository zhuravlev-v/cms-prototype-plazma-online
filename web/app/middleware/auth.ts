import { useCurrentUser } from '~/features/auth/composables/useAuth';

export default defineNuxtRouteMiddleware(async () => {
  const userQuery = useCurrentUser();

  if (!userQuery.data.value && !userQuery.error.value) {
    await userQuery.refetch();
  }

  if (userQuery.error.value || !userQuery.data.value) {
    return navigateTo('/auth');
  }
});
