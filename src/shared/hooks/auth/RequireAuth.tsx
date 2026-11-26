import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { useRecoilValue } from "recoil";
import { LoadingIndicator } from "@/components/ui/feedback";
import { authInitializedState, loggedInUserState } from "@/shared/stores";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const initialized = useRecoilValue(authInitializedState);
  const userId = useRecoilValue(loggedInUserState)?.id;

  useEffect(() => {
    if (!router.isReady || !initialized || userId) return;

    void router.replace({
      pathname: "/login",
      query: { redirect: router.asPath },
    });
  }, [router, initialized, userId]);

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
