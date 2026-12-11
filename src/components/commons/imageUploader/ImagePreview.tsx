import { IconButton } from "@/components/ui/button/IconButton";
import { X } from "lucide-react";
import Image from "next/image";

export default function ImagePreview({
  preview,
  index,
  onRemove,
}: {
  preview: string;
  index: number;
  onRemove?: () => void;
}) {
  return (
    <div
      key={index}
      className="relative aspect-square rounded-2xl overflow-hidden bg-muted group"
    >
      <Image
        src={preview}
        alt={`Preview ${index + 1}`}
        fill
        className="w-full h-full object-cover"
      />
      {onRemove && (
        <IconButton
          type="button"
          aria-label="이미지 제거"
          onClick={onRemove}
          className="absolute top-2 right-2"
          variant="solid"
          tone="primary"
          shape="pill"
        >
          <X />
        </IconButton>
      )}
      {index === 0 && (
        <div className="absolute bottom-2 left-2 px-2 py-1 rounded-lg bg-black/60 text-white text-xs font-medium">
          대표
        </div>
      )}
    </div>
  );
}
