import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useRecoilValue } from "recoil";
import { useToast } from "@/components/commons/toast/ToastProvider";
import { LoadingIndicator } from "@/components/ui/feedback";
import { authInitializedState, loggedInUserState } from "@/shared/stores";
import { getLoginHref } from "@/shared/utils/loginRedirect";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const initialized = useRecoilValue(authInitializedState);
  const userId = useRecoilValue(loggedInUserState)?.id;
  const { info } = useToast();
  const redirectingFrom = useRef<string | null>(null);

  useEffect(() => {
    if (!router.isReady || !initialized || userId) return;

    const redirect = router.asPath;
    if (redirectingFrom.current === redirect) return;
    redirectingFrom.current = redirect;

    void router
      .replace(getLoginHref(redirect))
      .then((navigated) => {
        if (redirectingFrom.current !== redirect) return;

        if (navigated) {
          info(`이 페이지를 이용하려면\n로그인이 필요해요 `);
        } else {
          redirectingFrom.current = null;
        }
      })
      .catch((error) => {
        if (redirectingFrom.current === redirect)
          redirectingFrom.current = null;
        console.error("로그인 페이지 이동 실패", error);
      });
  }, [router, initialized, userId, info]);

  if (!initialized || !userId) {
    return (
      <div role="status">
        <LoadingIndicator
          label="로그인 여부를 확인 중이예요"
          className="py-12"
        />
      </div>
    );
  }

  return <>{children}</>;
}
