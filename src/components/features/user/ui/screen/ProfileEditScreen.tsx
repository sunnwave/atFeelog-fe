import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRecoilState } from "recoil";
import { IS_NEW_API } from "@/api/config";
import { loggedInUserState } from "@/shared/stores";
import PageHeader from "@/components/commons/layout/PageHeader";
import { ResponsiveLayout } from "@/components/commons/layout/ResponsiveLayout";
import ProfileAvatarEditor from "../component/edit/ProfileAvatarEditor/ProfileAvatarEditor";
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

  const submitDisabled = profileBusy || !profileDirty;
  const submitLabel = profileBusy ? "저장 중..." : "프로필 저장";

  const handlePictureChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    try {
      const [url] = await uploadImages([file]);
      const updated = await onUpdateUser({ picture: url });
      setLoggedInUser((current) =>
        current?.id === updated.id
          ? { ...current, picture: updated.picture }
          : current,
      );
      success("프로필 사진이 변경되었어요.");
    } catch {
      error("사진 업로드에 실패했어요. 다시 시도해주세요.");
    }
  };

  const onProfileSubmit = profileForm.handleSubmit(async (values) => {
    try {
      const defaults = profileForm.formState.defaultValues;
      const nameChanged = values.name !== (defaults?.name ?? "").trim();
      const descriptionChanged =
        IS_NEW_API &&
        values.description !== (defaults?.description ?? "").trim();

      if (!nameChanged && !descriptionChanged) return;

      const updated = await onUpdateUser({
        ...(nameChanged ? { name: values.name } : {}),
        ...(descriptionChanged ? { description: values.description } : {}),
      });

      setLoggedInUser((current) =>
        current?.id === updated.id
          ? { ...current, name: updated.name, description: updated.description }
          : current,
      );

      profileForm.reset({
        name: updated.name,
        description: updated.description ?? "",
      });
      success("프로필이 저장되었어요.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      error(message || "저장에 실패했어요. 다시 시도해주세요.");
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <PageHeader label="Profile Edit" fallbackHref="/user/me">
        <UserEditActions
          formId="profile-form"
          submitLabel={submitLabel}
          submitDisabled={submitDisabled}
          onCancel={() => profileForm.reset()}
        />
      </PageHeader>

      <ResponsiveLayout contentType="narrow" className="py-6 lg:py-8">
        <div className=" border-[1.5px] border-foreground bg-card">
          {/* 아바타 */}
          <ProfileAvatarEditor
            user={loggedInUser}
            isUploading={isUploading}
            onFileChange={handlePictureChange}
          />

          {/* 프로필 탭 */}
          <ProfileEditForm
            formId="profile-form"
            user={loggedInUser}
            register={profileForm.register}
            errors={profileForm.formState.errors}
            onSubmit={onProfileSubmit}
          />
        </div>
      </ResponsiveLayout>
    </div>
  );
}
