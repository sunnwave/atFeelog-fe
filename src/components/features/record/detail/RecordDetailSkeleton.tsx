import { Bone, CommentItemSkeleton } from "@/components/ui/feedback";
import { cn } from "@/shared/utils/cn";

export function HeaderSkeleton() {
  return (
    <div className="flex min-w-0 flex-col gap-3 border-b-[1.5px] bg-white p-3 lg:border-[1.5px]">
      <div className="flex flex-wrap gap-2">
        <Bone className="h-6 w-24" />
        <Bone className="h-6 w-16" />
      </div>
      <Bone className="h-8 w-2/3" />
      <div className="flex flex-wrap gap-2">
        <Bone className="h-4 w-20" />
        <Bone className="h-4 w-24" />
      </div>
    </div>
  );
}

export function ProfileSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-b-[1.5px] border-border lg:border-primary px-3 py-2",
        className,
      )}
    >
      <Bone className="size-8 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <Bone className="h-3.5 w-24" />
        <Bone className="h-3 w-16" />
      </div>
      <Bone className="h-7 w-16 shrink-0 rounded-full" />
    </div>
  );
}

function ImageStripSkeleton() {
  return (
    <div className="flex h-75 gap-1 overflow-hidden lg:mt-4">
      <Bone className="h-full w-60 shrink-0" />
      <Bone className="h-full w-45 shrink-0" />
      <Bone className="h-full w-55 shrink-0" />
    </div>
  );
}

function BodySkeleton() {
  return (
    <div className="space-y-4 border-b border-border px-2 py-3">
      <Bone className="h-4 w-full" />
      <Bone className="h-4 w-full" />
      <Bone className="h-4 w-4/5" />
      <Bone className="h-4 w-3/5" />
    </div>
  );
}

function LikeSkeleton() {
  return (
    <div className="flex h-9 items-center justify-end gap-2 px-3">
      <Bone className="size-4" />
      <Bone className="h-4 w-5" />
    </div>
  );
}

function CommentsSkeleton() {
  return (
    <div className="space-y-3 p-3">
      <Bone className="h-4 w-14" />
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, index) => (
          <CommentItemSkeleton key={index} />
        ))}
      </div>
      <div className="border-t border-border pt-3">
        <Bone className="h-8 w-full" />
      </div>
    </div>
  );
}

export default function RecordDetailSkeleton() {
  return (
    <div className="w-full lg:grid lg:grid-cols-[2fr_1fr] lg:items-start lg:gap-8">
      <article>
        <HeaderSkeleton />
        <ProfileSkeleton className="lg:hidden" />
        <ImageStripSkeleton />
        <BodySkeleton />
        <LikeSkeleton />
      </article>

      <aside className="border-t-[1.5px] lg:border-[1.5px] lg:bg-white">
        <ProfileSkeleton className="hidden lg:flex" />
        <CommentsSkeleton />
      </aside>
    </div>
  );
}
