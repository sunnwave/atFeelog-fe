import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRecoilState } from "recoil";
import { IS_NEW_API } from "@/api/config";
import { loggedInUserState } from "@/shared/stores";
import PageHeader from "@/components/commons/layout/PageHeader";
import { ResponsiveLayout } from "@/components/commons/layout/ResponsiveLayout";
import UserEditActions from "../component/edit/UserEditActions";
import { useToast } from "@/components/commons/toast/ToastProvider";
import { useUploadImages } from "@/shared/hooks/image/useUploadImages";
import { useUpdateUser } from "../../hooks";
import {
  profileSchema,
  type ProfileFormValues,
} from "../../model/profileSchema";
import ProfileEditForm from "../component/edit/ProfileEditForm";

export default function ProfileEditScreen() {
  const [pictureChange, setPictureChange] = useState<File | "reset" | null>(null);
  const [loggedInUser, setLoggedInUser] = useRecoilState(loggedInUserState);
  const { success, error } = useToast();
  const { onUpdateUser, loading: updateLoading } = useUpdateUser();
  const { uploadImages, isUploading } = useUploadImages();

  const profileForm = useForm<ProfileFormValues>({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: loggedInUser?.name ?? "",
      description: loggedInUser?.description ?? "",
    },
  });

  const profileDirty = profileForm.formState.isDirty;
  const profileBusy = updateLoading || profileForm.formState.isSubmitting;

  const submitDisabled = profileBusy || (!profileDirty && !pictureChange);
  const submitLabel = profileBusy ? "저장 중..." : "프로필 저장";

  const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setPictureChange(file);
  };

  const onProfileSubmit = profileForm.handleSubmit(async (values) => {
    try {
      const defaults = profileForm.formState.defaultValues;
      const nameChanged = values.name !== (defaults?.name ?? "").trim();
      const descriptionChanged =
        IS_NEW_API &&
        values.description !== (defaults?.description ?? "").trim();

      if (!nameChanged && !descriptionChanged && !pictureChange) return;

      let picture: string | undefined;
      if (pictureChange === "reset") {
        picture = "";
      } else if (pictureChange) {
        [picture] = await uploadImages([pictureChange]);
        if (!picture)
          throw new Error("사진 업로드에 실패했어요. 다시 시도해주세요.");
      }

      const updated = await onUpdateUser({
        ...(nameChanged ? { name: values.name } : {}),
        ...(descriptionChanged ? { description: values.description } : {}),
        ...(picture !== undefined ? { picture } : {}),
      });

      setLoggedInUser((current) =>
        current?.id === updated.id
          ? {
              ...current,
              name: updated.name,
              description: updated.description,
              picture: updated.picture,
            }
          : current,
      );

      profileForm.reset({
        name: updated.name,
        description: updated.description ?? "",
      });
      setPictureChange(null);
      success("프로필이 저장되었어요.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      error(message || "프로필 수정에 실패했어요. 다시 시도해주세요.");
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <PageHeader label="Profile Edit" fallbackHref="/user/me">
        <UserEditActions
          formId="profile-form"
          submitLabel={submitLabel}
          submitDisabled={submitDisabled}
          cancelDisabled={profileBusy}
          onCancel={() => {
            profileForm.reset();
            setPictureChange(null);
          }}
        />
      </PageHeader>

      <ResponsiveLayout contentType="narrow" className="py-6 lg:py-8">
        <div className=" border-[1.5px] border-foreground bg-card">
          <ProfileEditForm
            formId="profile-form"
            user={loggedInUser}
            pictureFile={pictureChange === "reset" ? null : pictureChange}
            isPictureReset={pictureChange === "reset"}
            onPictureReset={() =>
              setPictureChange(loggedInUser?.picture?.trim() ? "reset" : null)
            }
            isUploading={isUploading}
            isSaving={profileBusy}
            onFileChange={handlePictureChange}
            register={profileForm.register}
            errors={profileForm.formState.errors}
            onSubmit={onProfileSubmit}
          />
        </div>
      </ResponsiveLayout>
    </div>
  );
}
