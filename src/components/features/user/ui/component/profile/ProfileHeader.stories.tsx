import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { action } from "storybook/actions";
import ProfileHeader from "./ProfileHeader";
import type { ProfileUser } from "../../../types";
import { ProfileHeaderSkeleton } from "../skeleton";

const baseUser: ProfileUser = {
  id: "user-1",
  name: "선",
  description: "공연에서 좋아했던 장면과 오래 남은 감정을 기록합니다.",
};

const userWithoutDescription = { ...baseUser, description: undefined };

const meta: Meta<typeof ProfileHeader> = {
  title: "features/user/ProfileHeader",
  component: ProfileHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: [
          "프로필의 아바타, 이름, 소개글과 기록·팔로워·팔로잉 수를 표시합니다. 내 프로필에는 프로필 수정·비밀번호 변경·로그아웃 메뉴를, 다른 사용자 프로필에는 팔로우 버튼을 표시합니다.",
          "소개글이 있으면 모든 프로필에 표시합니다. 소개글이 비어 있거나 공백만 있을 때는 내 프로필에만 `소개글을 입력해 주세요.` 안내를 표시합니다.",
          "팔로워·팔로잉 통계가 클릭되면 `onStatClick`으로 선택한 탭을 상위 컴포넌트에 전달합니다. 이 스토리에서는 전달값을 Actions 패널에서 확인할 수 있습니다.",
        ].join("\n\n"),
      },
    },
  },
  args: {
    user: baseUser,
    userId: baseUser.id,
    followersCount: 12,
    followingsCount: 8,
    onStatClick: action("팔로우 통계 클릭"),
  },
  argTypes: {
    user: {
      control: "object",
      description: "아바타, 이름, 소개글 표시에 사용하는 프로필 정보입니다.",
    },
    userId: {
      control: "text",
      description:
        "기록 수 조회와 팔로우 동작에 사용하는 프로필 사용자 ID입니다.",
    },
    isMe: {
      control: "boolean",
      description: "내 프로필 메뉴와 소개글 입력 안내의 표시 조건입니다.",
      table: { defaultValue: { summary: "false" } },
    },
    followersCount: {
      control: "number",
      description: "팔로워 수입니다. 생략하면 0으로 표시됩니다.",
    },
    followingsCount: {
      control: "number",
      description: "팔로잉 수입니다. 생략하면 0으로 표시됩니다.",
    },
    onStatClick: {
      control: false,
      description:
        "팔로워·팔로잉 통계를 클릭하면 `followers` 또는 `followings`를 전달합니다. 생략하면 팔로워·팔로잉 통계를 읽기 전용으로 표시합니다.",
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-background p-6">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProfileHeader>;

export const MyProfile: Story = {
  name: "내 프로필",
  args: { isMe: true },
};

export const OtherUser: Story = {
  name: "다른 사용자 프로필",
  args: { isMe: false },
};

export const MyProfileWithoutDescription: Story = {
  name: "내 프로필 · 소개글 없음",
  args: { isMe: true, user: userWithoutDescription },
};

export const OtherUserWithoutDescription: Story = {
  name: "다른 사용자 프로필 · 소개글 없음",
  args: { isMe: false, user: userWithoutDescription },
};

export const MobileLongName: Story = {
  name: "모바일 · 12자 닉네임과 팔로우 버튼",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    isMe: false,
    user: { ...baseUser, name: "김민준이라고해요반가워요" },
  },
};

export const Skeleton: Story = {
  name: "스켈레톤",
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: "내 프로필을 불러오는 동안 표시되는 헤더 스켈레톤입니다.",
      },
    },
  },
  render: () => <ProfileHeaderSkeleton />,
};
