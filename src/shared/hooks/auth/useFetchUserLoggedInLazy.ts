import { gql, useLazyQuery } from "@apollo/client";
import type { IQuery as ILegacyQuery } from "@/api/graphql/generated/types";
import type { IQuery as INewQuery } from "@/api/graphql/generated/types.new";
import { useCallback } from "react";
import { IS_NEW_API } from "@/api/config";
import { toUser } from "@/api/adapters/user.adapter";
import type { User } from "@/api/adapters/types/user";

const apiFields = IS_NEW_API ? "id description" : "_id";

type LoggedInUserResult = {
  fetchUserLoggedIn:
    | Pick<
        ILegacyQuery["fetchUserLoggedIn"],
        "_id" | "email" | "name" | "picture" | "createdAt"
      >
    | Pick<
        INewQuery["fetchUserLoggedIn"],
        "id" | "email" | "name" | "picture" | "createdAt" | "description"
      >;
};

export const FETCH_USER_LOGGED_IN = gql`
  query fetchUserLoggedIn {
    fetchUserLoggedIn {
      ${apiFields}
      email
      name
      picture
      createdAt
    }
  }
`;

export function useFetchUserLoggedInLazy() {
  const [fetchUserLoggedIn] = useLazyQuery<LoggedInUserResult>(
    FETCH_USER_LOGGED_IN,
    { fetchPolicy: "network-only" },
  );

  const run = useCallback(
    async (token?: string): Promise<User | null> => {
      const res = await fetchUserLoggedIn({
        context: {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      });

      if (res.error) throw res.error;
      const dto = res.data?.fetchUserLoggedIn;
      return dto ? toUser(dto) : null;
    },
    [fetchUserLoggedIn],
  );

  return { run };
}
