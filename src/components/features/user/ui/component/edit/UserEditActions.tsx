import { Button } from "@/components/ui/button/Button";

interface UserEditActionsProps {
  formId: string;
  submitLabel: string;
  submitDisabled: boolean;
  cancelDisabled?: boolean;
  onCancel: () => void;
}

export default function UserEditActions({
  formId,
  submitLabel,
  submitDisabled,
  cancelDisabled = false,
  onCancel,
}: UserEditActionsProps) {
  return (
    <div className="flex gap-3">
      <Button
        type="button"
        variant="outline"
        tone="neutral"
        size="sm"
        onClick={onCancel}
        disabled={cancelDisabled}
      >
        취소
      </Button>
      <Button type="submit" form={formId} size="sm" disabled={submitDisabled}>
        {submitLabel}
      </Button>
    </div>
  );
}
