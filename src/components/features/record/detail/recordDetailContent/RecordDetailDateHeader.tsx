import { RecordDetail } from "@/api/adapters/types/record";
import { useConfirmPreset } from "@/shared/hooks/ui/useConfirmPreset";
import { formatDate } from "@/shared/utils";
import { useRouter } from "next/router";
import { JSX } from "react";
import { useDeleteBoard } from "../hooks/mutations/useDeleteRecord";
import { ActionMenu } from "@/components/commons/actionMenu";
import { Menu } from "lucide-react";

export default function RecordDetailDateHeader({
  record,
  isWriter,
}: {
  record: RecordDetail;
  isWriter: boolean;
}): JSX.Element {
  const formatted = formatDate(record.showDate); // "YYYY.MM.DD"
  const [year, month, day] = formatted.split(".");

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
    <div className="flex bg-white items-start gap-6 p-3 pt-2 lg:border-[1.5px] border-b-[1.5px]">
      {/* 날짜 */}
      <div className="shrink-0">
        <div className="text-6xl font-black tracking-tighter text-foreground leading-none">
          {day}
        </div>
        <div className="text-xs font-bold text-muted-foreground mt-1.5">
          {year}년 {month}월
        </div>
      </div>

      {/* <div className="w-full mt-3 flex"> */}
      {/* 제목 */}
      <h1 className="text-xl font-black tracking-tight text-foreground leading-snug mt-2 ">
        {record.title}
      </h1>

      {/* 작성자 메뉴 */}
      {isWriter && (
        <div data-testid="record-writer-menu" className="ml-auto mt-2">
          <ActionMenu
            label="기록 메뉴"
            items={[
              { label: "수정하기", onSelect: onEdit },
              { label: "삭제하기", onSelect: onDelete, tone: "destructive" },
            ]}
            icon={<Menu aria-hidden={true} />}
          />
        </div>
      )}
    </div>
    // </div>
  );
}
