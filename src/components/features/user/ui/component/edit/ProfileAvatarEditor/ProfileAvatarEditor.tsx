import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import Image from "next/image";
import Avatar from "@/components/ui/avatar/Avatar";
import { User } from "@/api/adapters/types/user";
import { Button } from "@/components/ui/button/Button";
import { IconButton } from "@/components/ui/button/IconButton";

interface ProfileAvatarEditorProps {
  user: User | null;
  pictureFile?: File | null;
  isPictureReset?: boolean;
  onPictureReset: () => void;
  isUploading: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ProfileAvatarEditor({
  user,
  pictureFile,
  isPictureReset = false,
  onPictureReset,
  isUploading,
  onFileChange,
}: ProfileAvatarEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string>();

  useEffect(() => {
    if (!pictureFile) {
      setPreviewUrl(undefined);
      return;
    }

    const url = URL.createObjectURL(pictureFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [pictureFile]);

  return (
    <div className="px-8 py-10 border-b border-foreground/15 flex items-center gap-7">
      <div className="relative">
        {pictureFile && previewUrl ? (
          <Image
            src={previewUrl}
            alt="프로필 사진 미리보기"
            width={72}
            height={72}
            unoptimized
            className="size-[72px] rounded-full border border-foreground object-cover"
          />
        ) : (
          <Avatar
            user={
              isPictureReset && user ? { ...user, picture: undefined } : user
            }
            size="lg"
          />
        )}

        <IconButton
          type="button"
          aria-label="프로필 사진 변경"
          size="sm"
          variant="solid"
          tone="primary"
          shape="pill"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="absolute bottom-0 right-0"
        >
          <Camera />
        </IconButton>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFileChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-md font-medium text-foreground">{user?.name}</p>
        <p className="text-xs text-muted-foreground">{user?.email}</p>
        <Button
          type="button"
          variant="outline"
          onClick={onPictureReset}
          disabled={
            isUploading ||
            isPictureReset ||
            (!pictureFile && !user?.picture?.trim())
          }
          size="sm"
        >
          사진 초기화
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        {isUploading ? "업로드 중..." : ""}
      </p>
    </div>
  );
}
