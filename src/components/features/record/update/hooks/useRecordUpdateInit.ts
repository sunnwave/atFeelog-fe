import { UseFormReturn } from "react-hook-form";
import { useFetchRecord } from "../../hooks/useFetchRecord";
import { RecordEditFormValues } from "../../model";
import { useEffect, useState } from "react";
import { stripMetaFromContents } from "../../lib";
import { toDateInputValue } from "@/shared/utils";
import { DRAFT_KEY } from "@/shared/constants/draftKeys";

export const useRecordUpdateInit = (
  boardId: string | undefined,
  form: UseFormReturn<RecordEditFormValues>,
  userId: string | undefined,
) => {
  const { record, loading, error } = useFetchRecord(boardId);
  const draftKey =
    boardId && userId && record?.id === boardId && record.user?.id === userId
      ? DRAFT_KEY.record.update(userId, boardId)
      : null;
  const [initializedKey, setInitializedKey] = useState<string | null>(null);
  const ready = draftKey !== null && initializedKey === draftKey;
  const { reset } = form;

  useEffect(() => {
    if (!record || !draftKey || ready || loading || error) return;

    const contents = stripMetaFromContents(record.contents);

    reset({
      title: record.title,
      showName: record.showName ?? "",
      artistName: record.artistName ?? "",
      showDate: toDateInputValue(record.showDate),
      placeName: record.boardAddress?.placeName ?? "",
      roadAddress: record.boardAddress?.roadAddress ?? "",
      jibunAddress: record.boardAddress?.jibunAddress ?? "",
      x: record.boardAddress?.x ?? undefined,
      y: record.boardAddress?.y ?? undefined,
      contents,
      imageFiles: [],
      images: (record.images ?? []).filter((v): v is string => !!v?.trim()),
    });

    setInitializedKey(draftKey);
  }, [record, reset, draftKey, ready, loading, error]);

  return { record, loading, error, ready, draftKey };
};
