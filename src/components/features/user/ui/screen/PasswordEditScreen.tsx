import { PageHeader, ResponsiveLayout } from "@/components/commons/layout";
import UserEditActions from "../component/edit/UserEditActions";
import PasswordEditForm from "../component/edit/PasswordEditForm";
import { useResetUserPassword } from "../../hooks";
import { useForm } from "react-hook-form";
import { PasswordFormValues, passwordSchema } from "../../model/passwordSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useToast } from "@/components/commons/toast";

export default function PasswordEditScreen() {
  const { success, error } = useToast();
  const { onResetUserPassword, loading } = useResetUserPassword();

  const passwordForm = useForm<PasswordFormValues>({
    resolver: yupResolver(passwordSchema),
    defaultValues: { password: "", passwordConfirm: "" },
    mode: "onChange",
  });

  const passwordBusy = loading || passwordForm.formState.isSubmitting;
  const submitDisabled = passwordBusy || !passwordForm.formState.isValid;
  const submitLabel = passwordBusy ? "변경 중..." : "비밀번호 변경";

  const onPasswordSubmit = passwordForm.handleSubmit(async (values) => {
    try {
      const result = await onResetUserPassword(values.password);

      if (!result) {
        throw new Error();
      }

      passwordForm.reset();
      success("비밀번호가 변경되었어요.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      error(message || "비밀번호 변경에 실패했어요. 다시 시도해주세요.");
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <PageHeader label="Password Edit" fallbackHref="/user/me">
        <UserEditActions
          formId="password-form"
          submitLabel={submitLabel}
          submitDisabled={submitDisabled}
          onCancel={() => passwordForm.reset()}
        />
      </PageHeader>

      <ResponsiveLayout contentType="narrow" className="py-6 lg:py-8">
        <div className=" border-[1.5px] border-foreground bg-card">
          <div className="bg-foreground text-background p-3  font-black tracking-[0.16em] ">
            비밀번호 변경
          </div>
          <PasswordEditForm
            formId="password-form"
            register={passwordForm.register}
            errors={passwordForm.formState.errors}
            watch={passwordForm.watch}
            setValue={passwordForm.setValue}
            onSubmit={onPasswordSubmit}
          />
        </div>
      </ResponsiveLayout>
    </div>
  );
}
