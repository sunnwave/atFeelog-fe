import { IS_NEW_API } from "@/api/config";
import {
  IMutation as INewMutation,
  IMutationAddFollowArgs,
} from "@/api/graphql/generated/types.new";
import { useToast } from "@/components/commons/toast/ToastProvider";
import { gql, useMutation } from "@apollo/client";

const TOGGLE_FOLLOW = gql`
  mutation toggleFollow($followerId: ID!) {
    addFollow(followerId: $followerId)
  }
`;

export const useToggleFollow = () => {
  const [addFollow, { loading }] = useMutation<
    Pick<INewMutation, "addFollow">,
    IMutationAddFollowArgs
  >(TOGGLE_FOLLOW, {
    errorPolicy: "all",
    refetchQueries: [
      "fetchCountOfFollowers",
      "fetchCountOfFollowing",
      "fetchFollowings",
      "fetchFollowers",
      "isConnected",
    ],
  });

  const { error } = useToast();

  const onToggleFollow = async (followerId: string) => {
    if (!IS_NEW_API) return;

    const fallbackMessage = "팔로우 요청에 오류가 발생했어요.";

    try {
      const result = await addFollow({ variables: { followerId } });
      if (result.errors?.length) {
        error(result.errors[0].message || fallbackMessage);
        return;
      }
      return result.data?.addFollow;
    } catch {
      error(fallbackMessage);
    }
  };

  return { onToggleFollow, loading };
};
