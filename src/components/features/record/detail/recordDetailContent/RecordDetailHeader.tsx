import { RecordDetail } from "@/api/adapters/types/record";
import { useConfirmPreset } from "@/shared/hooks/ui/useConfirmPreset";
import { formatDate } from "@/shared/utils";
import { useRouter } from "next/router";
import { JSX } from "react";
import { useDeleteBoard } from "../hooks/mutations/useDeleteRecord";
import { ActionMenu } from "@/components/commons/actionMenu";
import { Calendar, ExternalLink, MapPin, Menu } from "lucide-react";
import Link from "next/link";
import LabelBadge from "@/components/ui/badge/LabelBadge";

export default function RecordDetailHeader({
  record,
  isWriter,
}: {
  record: RecordDetail;
  isWriter: boolean;
}): JSX.Element {
  const formatted = formatDate(record.showDate); // "YYYY.MM.DD"
  const artistName = record.artistName?.trim();
  const placeName = record.boardAddress?.placeName?.trim();

  const router = useRouter();
  const { openConfirmPreset } = useConfirmPreset();
  const { onDeleteRecord } = useDeleteBoard();

  const onEdit = () => {
    router.push(`/feelog/${record.id}/edit`);
  };

  const onDelete = () => {
    openConfirmPreset("deleteRecord", {
      onConfirm: async () => {
        await onDeleteRecord(record.id);
      },
    });
  };

  return (
    <div className="flex min-w-0 flex-col gap-3 border-b-[1.5px] bg-white p-3 lg:border-[1.5px]">
      <div className="flex gap-2">
        <div className="flex min-w-0 flex-1 flex-wrap gap-2">
          {record.mt20id ? (
            <Link
              href={`/shows/${record.mt20id}`}
              className="inline-flex min-w-0 max-w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <LabelBadge
                variant="light"
                className="h-auto min-h-6 min-w-0 max-w-full gap-1 py-0.5 hover:bg-button-solid-accent-hover-background"
              >
                <span className="min-w-0 wrap-anywhere">
                  {record.showName}
                </span>
                <ExternalLink
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                />
              </LabelBadge>
            </Link>
          ) : (
            <LabelBadge
              variant="muted"
              className="h-auto min-h-6 max-w-full py-0.5 wrap-anywhere"
            >
              {record.showName}
            </LabelBadge>
          )}
          {artistName && (
            <LabelBadge
              variant="muted"
              className="h-auto min-h-6 max-w-full py-0.5 wrap-anywhere"
            >
              {artistName}
            </LabelBadge>
          )}
        </div>

        {isWriter && (
          <div data-testid="record-writer-menu" className="shrink-0">
            <ActionMenu
              label="기록 메뉴"
              items={[
                { label: "수정하기", onSelect: onEdit },
                {
                  label: "삭제하기",
                  onSelect: onDelete,
                  tone: "destructive",
                },
              ]}
              icon={<Menu aria-hidden={true} />}
            />
          </div>
        )}
      </div>

      {/* 제목 */}
      <h1 className="text-2xl font-black leading-snug tracking-tight text-foreground wrap-anywhere">
        {record.title}
      </h1>
      <div className="flex flex-wrap gap-2">
        <span className="flex min-w-0 items-center gap-1 text-muted-foreground text-[11px]">
          <Calendar className="size-3 shrink-0" />
          <span className="min-w-0 wrap-anywhere">{formatted}</span>
        </span>
        {placeName && (
          <span className="flex min-w-0 items-center gap-1 text-[11px] text-muted-foreground">
            <MapPin aria-hidden="true" className="size-3 shrink-0" />
            <span className="min-w-0 wrap-anywhere">{placeName}</span>
          </span>
        )}
      </div>
    </div>
  );
}
