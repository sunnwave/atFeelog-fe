import { useEffect, useRef, useState } from "react";
import LabelBadge from "@/components/ui/badge/LabelBadge";
import { PerformanceDetail } from "@/shared/types/performance";
import ShowInfoList from "./ShowInfoList";
import { Bookmark } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import ShowPosterHero from "./ShowPosterHero";
import { Button } from "@/components/ui/button/Button";

type ShowDetailInfoProps = {
  detail: PerformanceDetail;
  isSaved?: boolean;
  onSaveToggle?: (nextSaved: boolean) => void | Promise<unknown> | false;
};

const STATUS_VARIANT: Record<string, "light" | "point" | "muted"> = {
  공연예정: "light",
  공연중: "point",
  공연완료: "muted",
};

export default function ShowDetailInfo({
  detail,
  isSaved,
  onSaveToggle,
}: ShowDetailInfoProps) {
  const badgeVariant = STATUS_VARIANT[detail.status ?? "공연완료"];

  const [saved, setSaved] = useState(isSaved ?? false);
  const savePending = useRef(false);

  useEffect(() => {
    setSaved(isSaved ?? false);
  }, [isSaved]);

  const handleSaveClick = async () => {
    if (savePending.current) return;

    const previousSaved = saved;
    savePending.current = true;

    try {
      const result = onSaveToggle?.(!previousSaved);
      if (result === false) return;

      setSaved(!previousSaved);
      if (result) await result;
    } catch {
      setSaved(previousSaved);
    } finally {
      savePending.current = false;
    }
  };

  return (
    <div className="flex gap-10 items-start">
      {/* 좌측: 포스터 + 정보 */}
      <div className="flex w-full flex-col min-w-0 @sm:p-3 @lg:p-0 @sm:grid @sm:grid-cols-[1fr_1fr] @sm:gap-3 items-start">
        {/* 포스터 */}
        <ShowPosterHero detail={detail} badgeVariant={badgeVariant} />

        {/* 정보 컬럼 */}
        <div className="flex-1 p-4 gap-3 min-w-0 flex flex-col self-stretch ">
          <div className="hidden @sm:flex flex-col gap-3">
            <div className="flex ">
              {detail.status && (
                <LabelBadge variant={badgeVariant}>{detail.status}</LabelBadge>
              )}
            </div>
            <h1
              className="sm:text-2xl md:text-[32px] font-black text-foreground leading-[1.15] border-b border-border pb-3"
              style={{ letterSpacing: "-0.03em" }}
            >
              {detail.title}
            </h1>
          </div>
          <ShowInfoList detail={detail} className="" />
          <Button
            aria-label="북마크"
            onClick={handleSaveClick}
            className={cn(
              "w-full active:bg-transparent",
              saved ? "text-point" : "",
            )}
            variant="outline"
          >
            <Bookmark fill={saved ? "currentColor" : "none"} />
            {saved ? "찜한 공연" : "찜하기"}
          </Button>
        </div>
      </div>
    </div>
  );
}
