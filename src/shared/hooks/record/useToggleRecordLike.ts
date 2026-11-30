import { IS_NEW_API } from "@/api/config";
import {
  IMutation as ILegacyMutation,
  IMutationLikeBoardArgs as ILegacyLikeArgs,
} from "@/api/graphql/generated/types";
import {
  ILikeBoardResponse,
  IMutation as INewMutation,
  IMutationLikeBoardArgs as INewLikeArgs,
  IQuery,
} from "@/api/graphql/generated/types.new";
import { gql, useMutation } from "@apollo/client";
import { useRef } from "react";
import { useRecoilValue } from "recoil";
import { loggedInUserState } from "@/shared/stores";
import { useToast } from "@/components/commons/toast/ToastProvider";
import { FETCH_LIKED_BOARD_IDS } from "./useFetchLikedBoardIds";

const LIKE_RECORD_LEGACY = gql`
  mutation likeBoard($boardId: ID!) {
    likeBoard(boardId: $boardId)
  }
`;

const LIKE_RECORD_NEW = gql`
  mutation likeBoard($boardId: ID!) {
    likeBoard(boardId: $boardId) {
      isLike
      likeCount
    }
  }
`;

const LIKE_RECORD = IS_NEW_API ? LIKE_RECORD_NEW : LIKE_RECORD_LEGACY;

export const useToggleRecordLike = () => {
  const me = useRecoilValue(loggedInUserState);
  const { error } = useToast();

  const [toggleRecordLike] = useMutation<
    Pick<ILegacyMutation | INewMutation, "likeBoard">,
    ILegacyLikeArgs | INewLikeArgs
  >(LIKE_RECORD, {
    errorPolicy: "all",
    update(cache, result, { variables }) {
      if (!IS_NEW_API || result.errors?.length || !variables?.boardId) return;

      const data = result.data?.likeBoard;
      if (!data || typeof data === "number") return;

      const id = cache.identify({
        __typename: "Board",
        id: variables.boardId,
      });
      if (!id) return;

      cache.modify({
        id,
        fields: {
          isLiked: () => data.isLike,
          likeCount: () => data.likeCount,
        },
      });

      if (!me?.id) return;

      const existing = cache.readQuery<Pick<IQuery, "fetchBoardsLikeByUser">>({
        query: FETCH_LIKED_BOARD_IDS,
        variables: { userId: me.id },
      });
      if (!existing) return;

      const current = existing.fetchBoardsLikeByUser ?? [];
      const nextList = data.isLike
        ? current.some((b) => b?.id === variables.boardId)
          ? current
          : [
              ...current,
              { __typename: "Board" as const, id: variables.boardId },
            ]
        : current.filter((b) => b?.id !== variables.boardId);

      cache.writeQuery({
        query: FETCH_LIKED_BOARD_IDS,
        variables: { userId: me.id },
        data: { fetchBoardsLikeByUser: nextList },
      });
    },
  });

  const isPending = useRef(false);

  const toggle = async (recordId: string, optimisticLike?: ILikeBoardResponse) => {
    if (isPending.current) return;
    isPending.current = true;
    try {
      const result = await toggleRecordLike({
        variables: { boardId: recordId },
        optimisticResponse:
          IS_NEW_API && optimisticLike
            ? { likeBoard: { ...optimisticLike, __typename: "LikeBoardResponse" } }
            : undefined,
      });
      if (result.errors?.length) {
        error(
          result.errors[0].message ||
            "좋아요 처리에 실패했어요. 잠시 후 다시 시도해주세요.",
        );
        throw new Error(result.errors[0].message);
      }
      return result.data?.likeBoard;
    } finally {
      isPending.current = false;
    }
  };

  return { toggle };
};
