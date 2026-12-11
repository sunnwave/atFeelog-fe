import { useRef } from "react";
import { Upload } from "lucide-react";
import ImagePreview from "./ImagePreview";
import { useObjectUrlPreviews } from "@/shared/hooks/image/useObjectUrlPreviews";
import { useImagePicker } from "@/shared/hooks/image/useImagePicker";
import { getImageUrl } from "@/shared/utils/image";

type Props = {
  newFiles: File[];
  existingImages?: string[];
  onRemoveExistingImage?: (index: number) => void;
  onNewFilesChange: (files: File[]) => void;
  maxImages?: number;
  label?: string;
};

export function ImageUploader({
  newFiles = [],
  existingImages = [],
  onRemoveExistingImage,
  onNewFilesChange,
  maxImages = 5,
  label = "사진 추가",
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const previews = useObjectUrlPreviews(newFiles);
  const imageCount = existingImages.length + newFiles.length;

  const { appendFiles, removeAt } = useImagePicker({
    value: newFiles,
    onChange: onNewFilesChange,
    maxImages: Math.max(0, maxImages - existingImages.length),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files || []);
    appendFiles(picked);

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full space-y-3">
      {imageCount < maxImages && (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="
            w-full h-32 rounded-2xl border-2 border-dashed border-border
            bg-muted/30 hover:bg-muted/50
            flex flex-col items-center justify-center gap-2
            transition-colors cursor-pointer
          "
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Upload className="w-5 h-5 text-primary" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {imageCount} / {maxImages}
            </p>
          </div>
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      {(existingImages.length > 0 || previews.length > 0) && (
        <div className="grid grid-cols-3 gap-2">
          {existingImages.map((path, index) => (
            <ImagePreview
              key={`${index}-${path}`}
              preview={getImageUrl(path)}
              index={index}
              onRemove={onRemoveExistingImage && (() => onRemoveExistingImage(index))}
            />
          ))}
          {previews.map((preview, index) => (
            <ImagePreview
              key={preview}
              preview={preview}
              index={existingImages.length + index}
              onRemove={() => removeAt(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
