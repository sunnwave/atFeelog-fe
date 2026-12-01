import { UseFormRegister, FieldErrors } from "react-hook-form";
import { TextField, FieldError } from "@/components/ui/form";
import { formatDate } from "@/shared/utils";
import { User } from "@/api/adapters/types/user";
import { IS_NEW_API } from "@/api/config";
import { ProfileFormValues } from "../../../model/profileSchema";
import ProfileAvatarEditor from "./ProfileAvatarEditor/ProfileAvatarEditor";

interface ProfileEditFormProps {
  formId: string;
  user: User | null;
  pictureFile: File | null;
  isPictureReset: boolean;
  onPictureReset: () => void;
  isUploading: boolean;
  isSaving: boolean;
  onFileChange: React.ChangeEventHandler<HTMLInputElement>;
  register: UseFormRegister<ProfileFormValues>;
  errors: FieldErrors<ProfileFormValues>;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
}

const fieldLabel =
  "block text-[13px] font-black tracking-[0.16em] uppercase text-muted-foreground mb-1.5";

export default function ProfileEditForm({
  formId,
  user,
  pictureFile,
  isPictureReset,
  onPictureReset,
  isUploading,
  isSaving,
  onFileChange,
  register,
  errors,
  onSubmit,
}: ProfileEditFormProps) {
  return (
    <form id={formId} onSubmit={onSubmit}>
      <fieldset disabled={isSaving} className="min-w-0">
        <ProfileAvatarEditor
          user={user}
          pictureFile={pictureFile}
          isPictureReset={isPictureReset}
          onPictureReset={onPictureReset}
          isUploading={isUploading}
          onFileChange={onFileChange}
        />
        <div className="px-5 py-5 space-y-4">
          <div>
            <label className={fieldLabel}>이메일</label>
            <div className="w-full h-11 px-4 flex items-center border-[1.5px] border-foreground/30 bg-surface-soft text-sm text-muted-foreground">
              {user?.email}
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground/70">
              이메일은 변경할 수 없습니다
            </p>
          </div>

          <div>
            <label className={fieldLabel}>가입일</label>
            <div className="w-full h-11 px-4 flex items-center border-[1.5px] border-foreground/30 bg-surface-soft text-sm text-muted-foreground">
              {user?.createdAt ? formatDate(user.createdAt) : "-"}
            </div>
          </div>

          <div>
            <label htmlFor="name" className={fieldLabel}>
              이름
            </label>
            <TextField
              id="name"
              name="name"
              placeholder="1~12자"
              autoComplete="username"
              register={register}
              error={errors.name}
            />
            <FieldError error={errors.name} />
          </div>
          {IS_NEW_API && (
            <div>
              <label htmlFor="description" className={fieldLabel}>
                소개글
              </label>
              <TextField
                id="description"
                name="description"
                placeholder="소개글을 입력해 주세요."
                register={register}
                error={errors.description}
              />
              <FieldError error={errors.description} />
            </div>
          )}
        </div>
      </fieldset>
    </form>
  );
}
