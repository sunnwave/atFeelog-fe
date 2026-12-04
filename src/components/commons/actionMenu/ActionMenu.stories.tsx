import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Menu } from "lucide-react";
import { action } from "storybook/actions";
import ActionMenu from "./ActionMenu";

const meta = {
  title: "commons/ActionMenu",
  component: ActionMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "아이콘 버튼을 눌러 화면에서 사용할 작업 목록을 엽니다. 각 항목의 동작은 `items`의 `onSelect`로 전달합니다.",
          "항목을 선택하거나 메뉴 바깥을 누르거나, 포커스가 메뉴 영역을 벗어나거나, `Escape`를 누르면 닫힙니다. 항목 선택과 `Escape` 입력 시에는 트리거 버튼에 포커스를 돌려줍니다.",
          "아래 예시에서 메뉴를 열고 항목을 선택하면 Storybook의 Actions 패널에서 콜백 호출을 확인할 수 있습니다.",
        ].join("\n\n"),
      },
    },
  },
  argTypes: {
    label: {
      control: "text",
      description:
        "아이콘 버튼의 접근성 이름입니다. 예시는 `프로필 메뉴`입니다.",
    },
    items: {
      control: false,
      description:
        "메뉴 항목 배열입니다. `label`은 표시 문구 겸 항목의 키이므로 서로 달라야 합니다. `onSelect`는 선택 시 호출되는 함수이고, `tone`은 선택 사항입니다. 삭제나 로그아웃 항목은 `tone: 'destructive'`로 강조할 수 있습니다.",
    },
    icon: {
      control: false,
      description:
        "메뉴를 여는 버튼의 아이콘입니다. 기본값은 기존 작성자 메뉴의 세로 점 세 개 아이콘(`MoreVertical`)입니다. 프로필 헤더에서는 햄버거 아이콘(`Menu`)을 전달합니다.",
      table: { defaultValue: { summary: "MoreVertical" } },
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
      description: "메뉴를 여는 아이콘 버튼의 크기입니다.",
      table: { defaultValue: { summary: "xs" } },
    },
  },
  decorators: [
    (Story) => (
      <div className="flex h-44 w-64 items-start justify-end bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActionMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Profile: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "프로필 헤더처럼 햄버거 아이콘으로 프로필 수정·비밀번호 변경·로그아웃 항목을 열고, 로그아웃을 `destructive` 톤으로 강조합니다.",
      },
    },
  },
  args: {
    label: "프로필 메뉴",
    items: [
      { label: "프로필 수정", onSelect: action("프로필 수정") },
      { label: "비밀번호 변경", onSelect: action("비밀번호 변경") },
      {
        label: "로그아웃",
        onSelect: action("로그아웃"),
        tone: "destructive",
      },
    ],
    icon: <Menu aria-hidden="true" />,
  },
};

export const Writer: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "기존 작성자 메뉴와 같은 세로 점 세 개 아이콘을 기본값으로 사용하고, 삭제 항목을 `destructive` 톤으로 강조합니다.",
      },
    },
  },
  args: {
    label: "작성자 메뉴",
    items: [
      { label: "수정하기", onSelect: action("수정하기") },
      {
        label: "삭제하기",
        onSelect: action("삭제하기"),
        tone: "destructive",
      },
    ],
  },
};
