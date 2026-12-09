import { JSX } from "react";
import { useRouter } from "next/router";
import { User } from "@/api/adapters/types/user";
import PageHeader from "@/components/commons/layout/PageHeader";
import { useFetchRecord } from "../hooks/useFetchRecord";
import { useRecoilValue } from "recoil";
import { loggedInUserState } from "@/shared/stores";
import RecordDetailHeader from "./recordDetailContent/RecordDetailHeader";
import RecordDetailBody from "./recordDetailContent/RecordDetailBody";
import ImageScrollStrip from "@/components/commons/imageScrollStrip/ImageScrollStrip";
import RecordProfile from "./recordDetailContent/RecordProfile";
import RecordActions from "./recordDetailContent/RecordActions";
import RecordComments from "../../record-comments/RecordComments";
import RecordDetailSkeleton from "./RecordDetailSkeleton";
import { ResponsiveLayout } from "@/components/commons/layout/ResponsiveLayout";
import { PageFallback } from "@/components/ui/feedback";

export default function RecordDetailScreen(): JSX.Element | null {
  const router = useRouter();

  const recordId =
    router.isReady && typeof router.query.recordId === "string"
      ? router.query.recordId
      : undefined;

  const me = useRecoilValue(loggedInUserState);

  const { record, loading, error } = useFetchRecord(recordId);

  if (!router.isReady) return null;
  if (!recordId)
    return (
      <PageFallback
        label="Record"
        fallbackHref="/feelog"
        message="잘못된 접근이에요"
      />
    );
  if (loading)
    return (
      <div className="min-h-screen bg-background">
        <PageHeader label="Record" fallbackHref="/feelog" />
        <ResponsiveLayout
          contentType="default"
          padded={false}
          className="lg:px-6 lg:py-8"
        >
          <RecordDetailSkeleton />
        </ResponsiveLayout>
      </div>
    );
  if (error) {
    console.error(error);
    return (
      <PageFallback
        label="Record"
        fallbackHref="/feelog"
        message="기록을 불러오지 못했어요"
      />
    );
  }
  if (!record || !record.user)
    return (
      <PageFallback
        label="Record"
        fallbackHref="/feelog"
        message="기록을 찾을 수 없어요"
      />
    );

  const isWriter = !!me?.id && me.id === record.user.id;
  const images = (record.images ?? []).filter((v): v is string => !!v);
  const hasImages = images.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <PageHeader label="Record" fallbackHref="/feelog" />
      <ResponsiveLayout
        contentType="wide"
        padded={false}
        className="lg:px-6 lg:py-8"
      >
        <div className="w-full lg:grid lg:grid-cols-[2fr_1fr] lg:items-start lg:gap-8">
          <article>
            <RecordDetailHeader record={record} isWriter={isWriter} />
            <RecordProfile
              record={record as typeof record & { user: User }}
              className="lg:hidden border-b-[1.5px] border-border"
            />
            {hasImages && (
              <ImageScrollStrip images={images} className="lg:mt-4" />
            )}
            <RecordDetailBody record={record} />
            <RecordActions record={record} />
          </article>
          <aside className="lg:bg-white border-t-[1.5px] lg:border-[1.5px]">
            <RecordProfile
              record={record as typeof record & { user: User }}
              className="hidden lg:flex border-b-[1.5px]"
            />
            <RecordComments />
          </aside>
        </div>
      </ResponsiveLayout>
    </div>
  );
}
