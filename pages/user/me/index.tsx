import { useEffect } from "react";
import { useRouter } from "next/router";
import { useRecoilValue } from "recoil";
import { loggedInUserState } from "@/shared/stores";
import { UserProfileSkeleton } from "@/components/features/user/ui/component/skeleton";

export default function MyProfilePage() {
  const userId = useRecoilValue(loggedInUserState)?.id;
  const router = useRouter();

  useEffect(() => {
    if (!userId) return;
    void router.replace(`/user/${userId}`);
  }, [userId, router]);

  return <UserProfileSkeleton />;
}

MyProfilePage.requireAuth = true;
