import { useRecoilValue } from "recoil";

import Image from "next/image";
import Link from "next/link";
import NavItem from "./NavItem";
import LogoWordmark from "@/components/ui/logo/LogoWordmark";

import {
  SIDE_NAV_ITEMS,
  WRITE_NAV_ITEM,
  LOGOUT_NAV_ITEM,
} from "@/shared/constants/navigation";
import { useNavigation } from "@/shared/hooks/ui/useNavigation";
import { useConfirmPreset } from "@/shared/hooks/ui/useConfirmPreset";
import useLogoutUser from "@/shared/hooks/auth/useLogoutUser";
import { loggedInUserState } from "@/shared/stores";
import { useRouter } from "next/router";
import Avatar from "@/components/ui/avatar/Avatar";
import { getLoginHref } from "@/shared/utils/loginRedirect";

export default function SideNav() {
  const router = useRouter();
  const me = useRecoilValue(loggedInUserState);
  const isLoggedIn = !!me;
  const isAuthPage =
    router.pathname === "/login" || router.pathname.startsWith("/login/");
  const loginHref =
    router.isReady && !isAuthPage ? getLoginHref(router.asPath) : "/login";
  const profileHref = me?.id ? `/user/${me.id}` : loginHref;

  const { onClickNavigation } = useNavigation();
  const { openConfirmPreset } = useConfirmPreset();

  const { onLogoutUser } = useLogoutUser();

  const onClickWrite = () => {
    if (!isLoggedIn) {
      openConfirmPreset("loginRequired", {
        onConfirm: onClickNavigation("/login"),
      });
      return;
    }
    router.push("/feelog/new");
  };

  const onClickLogout = () => {
    openConfirmPreset("logout", {
      onConfirm: () => {
        onLogoutUser();
      },
    });
  };

  return (
    <aside className="flex h-full w-full flex-col border-r-[1.5px] border-foreground bg-card">
      <div className="flex items-center justify-center border-b-[1.5px] border-foreground h-16 ">
        <span className="group-hover:hidden">
          <Image src="/logo-icon.png" alt="atFeelog" width={42} height={42} />
        </span>
        <span className="hidden group-hover:flex">
          <LogoWordmark size="md" />
        </span>
      </div>
      {/* profile entry */}

      <Link
        href={profileHref}
        aria-label={me?.id ? `${me.name} 프로필` : "로그인해주세요"}
        className="flex w-full items-center border-b-[1.5px] py-3 hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <div className="w-16 flex justify-center shrink-0">
          <Avatar user={me} size="sm" />
        </div>
        <div className="flex flex-col gap-0.5 overflow-hidden">
          <span className="hidden group-hover:inline truncate text-sm font-semibold leading-tight text-foreground whitespace-nowrap">
            {isLoggedIn ? `${me!.name}` : "로그인해주세요"}
          </span>
          <span className="hidden group-hover:inline truncate text-xs leading-tight text-muted-foreground">
            {isLoggedIn ? `내 프로필 보기 →` : "로그인하기 →"}
          </span>
        </div>
      </Link>

      <NavItem
        nav={WRITE_NAV_ITEM}
        onClick={onClickWrite}
        cta
        className="border-b-[1.5px] border-foreground"
      />
      <nav className="flex flex-1 flex-col overflow-y-auto ">
        {SIDE_NAV_ITEMS.map((item) => (
          <NavItem key={item.label} nav={item} />
        ))}
      </nav>

      {isLoggedIn && (
        <NavItem
          nav={LOGOUT_NAV_ITEM}
          onClick={onClickLogout}
          className="border-t"
          testId="logout-button"
        />
      )}
    </aside>
  );
}
