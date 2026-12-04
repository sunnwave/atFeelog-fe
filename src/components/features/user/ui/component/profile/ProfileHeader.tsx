import Avatar from "@/components/ui/avatar/Avatar";
import type { FollowTab, ProfileUser } from "../../../types";
import ProfileActions from "./ProfileActions";
import { useFetchBoardsCountByUser } from "../../../hooks";
import StatItem from "./StatItem";

type ProfileHeaderProps = {
  userId: string;
  user: ProfileUser;
  isMe?: boolean;
  followersCount?: number;
  followingsCount?: number;
  onStatClick?: (tab: FollowTab) => void;
};

export default function ProfileHeader({
  userId,
  user,
  isMe = false,
  followersCount,
  followingsCount,
  onStatClick,
}: ProfileHeaderProps) {
  const { count: recordsCount } = useFetchBoardsCountByUser(userId);
  const { description } = user;

  return (
    <section className="border-[1.5px] border-foreground bg-card">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 p-4 md:p-6 md:py- md:grid-rows-[auto_1fr] md:items-start md:gap-x-4">
        <Avatar
          user={user}
          size="lg"
          className="size-12 text-lg md:row-span-2 md:mt-2 md:size-[72px] md:text-2xl"
        />
        <div className="flex flex-col gap-1 wrap-anywhere md:mt-1">
          <p className="text-[9px] md:text-[11px] font-black tracking-[0.18em] text-point uppercase">
            {isMe ? "My Log" : `${user.name}'s Log`}
          </p>
          <h2 className="text-xl md:text-3xl leading-none tracking-[-0.07em] font-black text-foreground">
            {user.name}
          </h2>
        </div>
        <ProfileActions
          isMe={isMe}
          userId={userId}
          className="md:row-span-2 md:self-start"
        />
        {description?.trim() ? (
          <p className="col-span-full mt-3 text-sm leading-relaxed wrap-anywhere text-foreground md:col-span-1 md:col-start-2 md:mt-2">
            {description}
          </p>
        ) : isMe ? (
          <p className="col-span-full mt-3 text-sm leading-relaxed text-muted-foreground md:col-span-1 md:col-start-2 md:mt-2">
            소개글을 입력해 주세요.
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-3 border-t border-border">
        <StatItem value={recordsCount} label="기록" />
        <StatItem
          value={followersCount}
          label="팔로워"
          hasBorderLeft
          onClick={onStatClick ? () => onStatClick("followers") : undefined}
        />
        <StatItem
          value={followingsCount}
          label="팔로잉"
          hasBorderLeft
          onClick={onStatClick ? () => onStatClick("followings") : undefined}
        />
      </div>
    </section>
  );
}
