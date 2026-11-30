import { RecordSummary } from "@/api/adapters/types/record-summary";
import Avatar from "@/components/ui/avatar/Avatar";
import LikeButton from "@/components/ui/button/LikeButton";
import { CommentIcon } from "@/components/ui/icons";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth";
import { useToggleRecordLike } from "@/shared/hooks/record/useToggleRecordLike";

export default function RecordPosterCardMeta({
  record,
}: {
  record: RecordSummary;
}) {
  const requireAuth = useRequireAuth();
  const { toggle } = useToggleRecordLike();
  return (
    <div className="relative pt-4 pb-1.5 px-2 @card-xs:pt-5 @card-xs:pb-2 @card-xs:px-3 @card-md:pt-6 @card-md:pb-2.5 @card-md:px-4 border-t-[1.5px] border-foreground bg-card">
      <div className="absolute -top-3 left-2 @card-xs:-top-4 @card-xs:left-3 @card-md:-top-5 @card-md:left-4">
        <Avatar user={record.user ?? null} size="card" clickable />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs @card-sm:text-sm @card-md:text-base font-bold text-foreground truncate min-w-0">
          {record.user?.name}
        </span>
        <div className="flex items-center gap-3">
          <LikeButton
            likeCount={record.likeCount}
            isLiked={record.isLiked ?? false}
            onToggle={() =>
              requireAuth(() => toggle(record.id).catch(() => {})) ?? false
            }
          />
          <CommentIcon count={record.commentCount ?? 0} />
        </div>
      </div>
    </div>
  );
}
