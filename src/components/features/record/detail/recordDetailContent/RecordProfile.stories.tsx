import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ComponentProps } from "react";
import { RecoilRoot } from "recoil";
import { mswLoader } from "msw-storybook-addon";
import { followHandlers } from "@/mocks/handlers/follow";
import { loggedInUserState } from "@/shared/stores";
import { ProfileSkeleton } from "../RecordDetailSkeleton";
import RecordProfile from "./RecordProfile";

const record = {
  id: "record-profile-preview",
  title: "막이 내려도 여운은 남는다",
  showName: "헤드윅",
  contents: "커튼콜이 끝나고도 한동안 자리를 뜨기 어려웠다.",
  showDate: "2026-03-14",
  likeCount: 0,
  createdAt: "2026-03-14T12:00:00Z",
  updatedAt: "2026-03-14T12:00:00Z",
  user: { id: "record-profile-author", name: "공연산책" },
} satisfies ComponentProps<typeof RecordProfile>["record"];

const meta = {
  title: "features/record-detail/RecordProfile",
  component: RecordProfile,
  tags: ["autodocs"],
  loaders: [mswLoader],
  parameters: {
    layout: "fullscreen",
    msw: { handlers: followHandlers },
    docs: {
      description: {
        component:
          "필로그 작성자의 아바타, 닉네임, 작성 시점과 팔로우 버튼을 표시합니다. Storybook에서는 신규 API의 팔로우 조회 응답을 MSW로 재현합니다.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-background p-4">
        <div className="mx-auto max-w-sm">
          <Story />
        </div>
      </div>
    ),
  ],
  args: { record },
} satisfies Meta<typeof RecordProfile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotFollowing: Story = { name: "팔로우 전" };

export const Following: Story = {
  name: "팔로잉 중",
  args: {
    record: { ...record, user: { id: "following-1", name: "라이브다이어리" } },
  },
};

export const OwnRecord: Story = {
  name: "내가 작성한 필로그",
  decorators: [
    (Story) => (
      <RecoilRoot
        initializeState={({ set }) => set(loggedInUserState, record.user)}
      >
        <Story />
      </RecoilRoot>
    ),
  ],
};

export const MobileLongName: Story = {
  name: "모바일 · 긴 닉네임",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    record: {
      ...record,
      user: { ...record.user, name: "김민준이라고해요반가워요" },
    },
  },
};

export const Skeleton: Story = {
  name: "로딩 스켈레톤",
  parameters: {
    controls: { disable: true },
  },
  render: () => <ProfileSkeleton />,
};
