import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@/components/ui/button/Button";
import {
  emptyProfileId,
  followHandlers,
  loadingProfileId,
  mockFollowers,
  mockFollowings,
  slowFollowProfileId,
} from "@/mocks/handlers/follow";
import { mswLoader } from "msw-storybook-addon";
import type { ComponentProps } from "react";
import { action } from "storybook/actions";
import { useArgs } from "storybook/preview-api";
import type { FollowTab } from "../../../types";
import ProfileHeader from "../profile/ProfileHeader";
import FollowListPanel from "./FollowListPanel";

const populatedProfileId = "profile-with-follows";

const meta: Meta<typeof FollowListPanel> = {
  title: "features/user/FollowListPanel",
  component: FollowListPanel,
  tags: ["autodocs"],
  loaders: [mswLoader],
  parameters: {
    layout: "fullscreen",
    msw: { handlers: followHandlers },
    docs: {
      description: {
        component: [
          "프로필의 팔로워·팔로잉 목록을 표시합니다. 데스크톱에서는 프로필 헤더 옆에 같은 높이로 열리고, 모바일에서는 헤더 아래에 200px 높이로 펼쳐집니다. 목록이 길면 목록 영역만 스크롤됩니다.",
          "상위 컴포넌트가 `openPanel`로 열린 탭을 관리합니다. 예시에서 탭을 전환하거나 패널을 닫은 뒤, 프로필 헤더의 팔로워·팔로잉 통계를 눌러 다시 열 수 있습니다.",
          "목록과 로딩 예시는 신규 API 모드(`NEXT_PUBLIC_API_VERSION=new`)에서 Storybook의 모의 응답을 사용합니다.",
          "불러오는 중 예시에서 `목록 보기`를 누르면 2.5초 후에 목록이 표시됩니다. `로딩 다시 보기`를 누르면 대기 상태로 돌아갑니다.",
        ].join("\n\n"),
      },
    },
  },
  args: {
    userId: populatedProfileId,
    loggedInUserId: "me",
    openPanel: "followers",
    followersCount: mockFollowers.length,
    followingsCount: mockFollowings.length,
    onPanelChange: action("팔로우 탭 선택"),
    onClose: action("팔로우 목록 닫기"),
  },
  argTypes: {
    userId: {
      description: "팔로워·팔로잉 목록을 조회할 프로필 사용자 ID입니다.",
    },
    loggedInUserId: {
      description:
        "로그인한 사용자 ID입니다. 목록의 ID가 같으면 해당 행의 팔로우 버튼을 숨깁니다.",
    },
    openPanel: {
      control: "select",
      options: ["followers", "followings", null],
      description: "열린 탭을 지정합니다. `null`이면 패널을 닫습니다.",
    },
    followersCount: { description: "팔로워 탭에 표시할 인원수입니다." },
    followingsCount: { description: "팔로잉 탭에 표시할 인원수입니다." },
    onPanelChange: {
      control: false,
      description: "탭을 선택하면 `followers` 또는 `followings`를 전달합니다.",
    },
    onClose: {
      control: false,
      description:
        "닫기 버튼을 누르면 호출합니다. 상위에서 `openPanel`을 `null`로 바꿉니다.",
    },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<ComponentProps<typeof FollowListPanel>>();

    const handlePanelChange = (tab: FollowTab) => {
      args.onPanelChange(tab);
      updateArgs({ openPanel: tab });
    };

    return (
      <div className="bg-background p-4">
        <div className="mx-auto max-w-4xl lg:flex lg:items-stretch">
          <div className="min-w-0 flex-1">
            <ProfileHeader
              userId={args.userId}
              user={{
                id: args.userId,
                name: "선",
                description: "좋아했던 공연의 순간을 기록합니다.",
              }}
              isMe
              followersCount={args.followersCount}
              followingsCount={args.followingsCount}
              onStatClick={handlePanelChange}
            />
          </div>
          <FollowListPanel
            {...args}
            onPanelChange={handlePanelChange}
            onClose={() => {
              args.onClose();
              updateArgs({ openPanel: null });
            }}
          />
        </div>
      </div>
    );
  },
};

export default meta;
type Story = StoryObj<typeof FollowListPanel>;

export const Desktop: Story = {
  name: "데스크톱 · 긴 목록",
  globals: { viewport: { value: "desktop", isRotated: false } },
};

export const Mobile: Story = {
  name: "모바일 · 헤더 아래 목록",
  globals: { viewport: { value: "profileMobile", isRotated: false } },
  parameters: {
    viewport: {
      options: {
        profileMobile: {
          name: "모바일 390px",
          styles: { width: "390px", height: "844px" },
          type: "mobile",
        },
      },
    },
  },
};

export const Empty: Story = {
  name: "빈 목록",
  args: {
    userId: emptyProfileId,
    followersCount: 0,
    followingsCount: 0,
  },
};
