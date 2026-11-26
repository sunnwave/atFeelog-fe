export function getLoginHref(returnTo: string) {
  return {
    pathname: "/login",
    query: { redirect: returnTo },
  };
}

export function getRedirectPath(redirect: string | undefined, origin: string) {
  if (!redirect?.startsWith("/") || redirect.startsWith("//")) return "/";

  try {
    const url = new URL(redirect, origin);
    if (url.origin !== origin || url.pathname.startsWith("//")) return "/";

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return "/";
  }
}
