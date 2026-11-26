import { useToast } from "@/components/commons/toast/ToastProvider";
import {
  IMutation,
  IMutationLoginUserArgs,
} from "@/api/graphql/generated/types";
import { gql, useMutation } from "@apollo/client";
import { useRouter } from "next/router";
import { useRecoilState, useSetRecoilState } from "recoil";
import { useFetchUserLoggedInLazy } from "./useFetchUserLoggedInLazy";
import { accessTokenState, loggedInUserState } from "@/shared/stores";

const LOGIN_USER = gql`
  mutation loginUser($email: String!, $password: String!) {
    loginUser(email: $email, password: $password) {
      accessToken
    }
  }
`;

type LoginUserForm = {
  email: string;
  password: string;
};

function getRedirectPath(redirect: string | undefined, origin: string) {
  if (!redirect?.startsWith("/") || redirect.startsWith("//")) return "/";

  try {
    const url = new URL(redirect, origin);
    if (url.origin !== origin || url.pathname.startsWith("//")) return "/";

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return "/";
  }
}

export default function useLoginUser() {
  const [loginUser, { loading, error: mutationError }] = useMutation<
    Pick<IMutation, "loginUser">,
    IMutationLoginUserArgs
  >(LOGIN_USER);

  const [, setAccessToken] = useRecoilState(accessTokenState);
  const setLoggedInUser = useSetRecoilState(loggedInUserState);

  const { error, success } = useToast();

  const router = useRouter();
  const { redirect } = router.query;

  const { run: fetchMe } = useFetchUserLoggedInLazy();

  const onLoginUser = async (form: LoginUserForm) => {
    if (loading) return;
    try {
      const res = await loginUser({
        variables: {
          email: form.email.trim(),
          password: form.password,
        },
        context: { credentials: "include" },
      });
      const accessToken = res.data?.loginUser.accessToken;

      if (!accessToken) {
        error("로그인에 실패했습니다😢");
        return;
      }
      setAccessToken(accessToken);

      const me = await fetchMe(accessToken);
      if (!me) {
        error("유저 정보를 불러오지 못했어요. 다시 로그인해주세요😢");
        return;
      }
      setLoggedInUser(me);
      success("로그인에 성공했습니다👐🏻✨");

      const destination = getRedirectPath(
        Array.isArray(redirect) ? redirect[0] : redirect,
        window.location.origin,
      );
      void router.push(destination);
    } catch (err) {
      if (err instanceof Error) {
        error(err.message || "로그인에 실패했습니다😢");
        console.error(err);
      }
    }
  };

  return { onLoginUser, loading, mutationError };
}
