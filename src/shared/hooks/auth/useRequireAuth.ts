import { useRouter } from "next/router";
import { useCallback } from "react";
import { useRecoilValue } from "recoil";
import { useConfirmPreset } from "@/shared/hooks/ui/useConfirmPreset";
import { authInitializedState, loggedInUserState } from "@/shared/stores";
import { getLoginHref } from "@/shared/utils/loginRedirect";

export function useRequireAuth() {
  const router = useRouter();
  const initialized = useRecoilValue(authInitializedState);
  const userId = useRecoilValue(loggedInUserState)?.id;
  const { openConfirmPreset } = useConfirmPreset();

  return useCallback(
    <T>(action: () => T, returnTo = router.asPath): T | undefined => {
      if (!initialized || !router.isReady) return;
      if (userId) return action();

      openConfirmPreset("loginRequired", {
        onConfirm: async () => {
          await router.push(getLoginHref(returnTo));
        },
      });
    },
    [initialized, router, userId, openConfirmPreset],
  );
}
