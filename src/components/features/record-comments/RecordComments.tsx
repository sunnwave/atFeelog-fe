import { useRouter } from "next/router";
import {
  CommentActionsProvider,
  CommentInput,
  CommentList,
} from "@/components/commons/comment";
import {
  useCreateRecordComment,
  useDeleteRecordComment,
  useFetchRecordComments,
  useUpdateRecordComment,
} from "./hooks";
import { useConfirmPreset } from "@/shared/hooks/ui/useConfirmPreset";
import { useInfiniteScroll } from "@/shared/hooks/ui/useInfiniteScroll";
import { useRecoilValue } from "recoil";
import { loggedInUserState } from "@/shared/stores";
import { LoadingIndicator } from "@/components/ui/feedback";

export default function RecordComments() {
  const router = useRouter();
  const recordId =
    router.isReady && typeof router.query.recordId === "string"
      ? router.query.recordId
      : undefined;

  const me = useRecoilValue(loggedInUserState);
  const IsLoggedIn = !!me;

  const { openConfirmPreset } = useConfirmPreset();

  const { comments, loading, hasMore, loadMore, error } =
    useFetchRecordComments(recordId);

  const { onCreateRecordComment } = useCreateRecordComment({
    recordId,
    user: me ?? undefined,
  });
  const { onUpdateRecordComment } = useUpdateRecordComment();
  const { onDeleteRecordComment } = useDeleteRecordComment();

  const requestDeleteComment = (commentId: string) => {
    openConfirmPreset("deleteComment", {
      onConfirm: async () => {
        await onDeleteRecordComment(commentId);
      },
    });
  };

  const onSubmit = (content: string) => {
    if (!IsLoggedIn) return;
    onCreateRecordComment({ content });
  };

  const targetRef = useInfiniteScroll({
    hasMore,
    isLoading: loading,
    onLoadMore: loadMore,
  });

  return (
    <div className="p-3 space-y-3">
      <h2 className="text-sm font-bold ">
        댓글 <span>{comments.length}</span>
      </h2>
      <CommentActionsProvider
        value={{
          canEdit: (c) =>
            IsLoggedIn && (c.user?.id === me.id || c.user?.name === me.name),
          onSave: (commentId, next) => onUpdateRecordComment(commentId, next),
          onRequestDelete: (commentId) => requestDeleteComment(commentId),
        }}
      >
        <CommentList isLoading={loading} comments={comments} error={error} />
      </CommentActionsProvider>
      {hasMore && <div ref={targetRef} className="h-6" />}
      {loading && <LoadingIndicator label="더 많은 댓글 불러오는 중.." />}

      <CommentInput
        onSubmit={onSubmit}
        isLoggedIn={IsLoggedIn}
        className="pt-3 border-t border-border"
      />
    </div>
  );
}
