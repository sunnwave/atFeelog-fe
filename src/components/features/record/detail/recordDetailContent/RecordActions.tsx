import { RecordDetail } from "@/api/adapters/types/record";
import { RecordSummary } from "@/api/adapters/types/record-summary";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth";
import { useToggleRecordLike } from "@/shared/hooks/record/useToggleRecordLike";
import { cn } from "@/shared/utils";
import { Heart } from "lucide-react";

export default function RecordActions({
  record,
}: {
  record: RecordSummary | RecordDetail;
}) {
  const requireAuth = useRequireAuth();
  const { toggle } = useToggleRecordLike();

  const liked = record.isLiked ?? false;
  const likeCount = record.likeCount ?? 0;

  const handleLikeClick = () => {
    void requireAuth(() =>
      toggle(record.id, {
        isLike: !liked,
        likeCount: Math.max(0, likeCount + (liked ? -1 : 1)),
      }).catch(() => {}),
    );
  };

  return (
    <div className="flex flex-row  items-center justify-end py-2 px-3 ">
      <button
        onClick={handleLikeClick}
        aria-label="게시물 좋아요"
        aria-pressed={liked}
        className={cn(
          `flex gap-2 items-center hover:cursor-pointer hover:text-point`,
          liked && "text-point",
        )}
      >
        <Heart fill={liked ? "currentColor" : "none"} className="size-4" />
        <span className="text-sm">{likeCount}</span>
      </button>
    </div>
  );
}
