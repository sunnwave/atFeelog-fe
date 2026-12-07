import { JSX } from "react";

function Shimmer({ className }: { className: string }) {
  return (
    <div className={`relative overflow-hidden bg-border ${className}`}>
      <div className="absolute inset-y-0 w-1/2 bg-linear-to-r from-transparent via-white/40 to-transparent animate-[shimmer_1.5s_infinite]" />
    </div>
  );
}

export default function ProfileHeaderSkeleton(): JSX.Element {
  return (
    <section className="border-[1.5px] border-foreground bg-card">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 p-4 md:p-6 md:grid-rows-[auto_1fr] md:items-start md:gap-x-4">
        <Shimmer className="size-12 rounded-full md:row-span-2 md:mt-2 md:size-[72px]" />
        <div className="flex flex-col gap-1 md:mt-1">
          <Shimmer className="h-3.5 w-16 max-w-full rounded md:h-4" />
          <Shimmer className="h-5 w-32 max-w-full rounded md:h-[30px]" />
        </div>
        <Shimmer className="size-6 rounded md:row-span-2 md:self-start" />
        <Shimmer className="col-span-full mt-3 h-6 w-full max-w-48 rounded md:col-span-1 md:col-start-2 md:mt-2" />
      </div>

      <div className="grid grid-cols-3 border-t border-border">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`px-4 py-2 ${i > 0 ? "border-l border-border" : ""}`}
          >
            <Shimmer className="h-5 w-10 rounded" />
            <Shimmer className="mt-1 h-4 w-8 rounded" />
          </div>
        ))}
      </div>
    </section>
  );
}
