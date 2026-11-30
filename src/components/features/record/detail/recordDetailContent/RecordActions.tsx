import { RecordDetail } from "@/api/adapters/types/record";
import { RecordSummary } from "@/api/adapters/types/record-summary";
import { Button } from "@/components/ui/button/Button";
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
    <div className="flex flex-row gap-2 items-center py-2 px-3 border-b-[1.5px]">
      <Button
        aria-label="좋아요"
        aria-pressed={liked}
        variant="outline"
        className={cn("flex-1 active:bg-transparent", liked && "text-point")}
        onClick={handleLikeClick}
      >
        <Heart fill={liked ? "currentColor" : "none"} />
        <span>{likeCount}</span>
      </Button>
    </div>
  );
}
