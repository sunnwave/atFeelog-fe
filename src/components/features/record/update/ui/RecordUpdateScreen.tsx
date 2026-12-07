import { useRecoilValue } from "recoil";
import { loggedInUserState } from "@/shared/stores";
import PageHeader from "@/components/commons/layout/PageHeader";
import { PageFallback } from "@/components/ui/feedback";
import {
  RecordEditorActions,
  RecordEditorForm,
  RecordEditorFormSkeleton,
  useRecordDraft,
  useRecordEditorForm,
} from "../../editor";
import { useRecordSubmit } from "../../editor/hooks/useRecordSubmit";
import { useRouter } from "next/router";
import { useRecordUpdateInit } from "../hooks/useRecordUpdateInit";
import { ResponsiveLayout } from "@/components/commons/layout";

export default function RecordUpdateScreen() {
  const me = useRecoilValue(loggedInUserState);
  const formId = "record-update-form";
  const router = useRouter();
  const recordId =
    router.isReady && typeof router.query.recordId === "string"
      ? router.query.recordId
      : undefined;

  const { onSubmitValid, isBusy } = useRecordSubmit({ mode: "update", recordId });
  const { form, ...editorProps } = useRecordEditorForm(async (values) => {
    if (!ready || loading || error || isCheckingDraft) return;
    await onSubmitValid(values, clearDraft);
  });

  const { record, loading, error, ready, draftKey } = useRecordUpdateInit(recordId, form, me?.id);
  const { onTempSave, hasUnsavedChanges, isSavingDraft, isCheckingDraft, clearDraft } =
    useRecordDraft({ form, draftKey, ready });
  const disabled = !ready || isCheckingDraft || isBusy || form.formState.isSubmitting;
  const isFormLoading = !router.isReady || loading || !ready;

  if (router.isReady && !recordId) {
    return (
      <PageFallback
        label="Edit Record"
        fallbackHref="/feelog"
        message="잘못된 접근이에요"
      />
    );
  }
  if (router.isReady && !loading && (error || record?.id !== recordId)) {
    return (
      <PageFallback
        label="Edit Record"
        fallbackHref="/feelog"
        message={error ? "기록을 불러오지 못했어요" : "기록을 찾을 수 없어요"}
      />
    );
  }
  if (router.isReady && !loading && !draftKey) {
    return (
      <PageFallback
        label="Edit Record"
        fallbackHref={`/feelog/${recordId}`}
        message="작성자만 기록을 수정할 수 있어요."
      />
    );
  }
  return (
    <div className="min-h-screen bg-background ">
      <PageHeader label="Edit Record" fallbackHref="/feelog">
        <RecordEditorActions
          formId={formId}
          disabled={disabled}
          isFormLoading={isFormLoading}
          isDirty={hasUnsavedChanges}
          isSavingDraft={isSavingDraft}
          submitLabel="수정하기"
          onTempSave={onTempSave}
        />
      </PageHeader>
      <ResponsiveLayout className="px-4">
        {isFormLoading ? (
          <RecordEditorFormSkeleton />
        ) : (
          <RecordEditorForm formId={formId} form={form} {...editorProps} />
        )}
      </ResponsiveLayout>
    </div>
  );
}
