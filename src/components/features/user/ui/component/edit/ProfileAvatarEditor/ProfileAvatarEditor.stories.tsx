import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState, type ChangeEvent, type ComponentProps } from "react";
import { action } from "storybook/actions";
import ProfileAvatarEditor from "./ProfileAvatarEditor";

const meta: Meta<typeof ProfileAvatarEditor> = {
  title: "features/user/ProfileAvatarEditor",
  component: ProfileAvatarEditor,
  tags: ["autodocs"],
  args: {
    onFileChange: action("사진 선택"),
    onPictureReset: action("사진 초기화"),
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: [
          "프로필 사진 한 장을 편집합니다. 카메라 버튼으로 파일을 고르면 상위 폼이 선택한 파일을 `pictureFile`로 전달하고, 편집기가 미리보기를 표시합니다.",
          "`사진 초기화`를 누르면 상위 폼이 선택한 파일을 비우고 기본 아바타를 표시합니다. 실제 업로드와 사진 초기화는 상위 폼의 `프로필 저장`에서 처리합니다.",
        ].join("\n\n"),
      },
    },
  },
  argTypes: {
    user: {
      control: "object",
      description:
        "현재 저장된 사진과 사용자 이름·이메일입니다. 사진 주소가 비어 있으면 기본 아바타를 표시합니다.",
    },
    pictureFile: {
      control: false,
      description:
        "사진 선택창에서 고른 파일 한 개입니다. 파일이 있으면 미리보기를 표시합니다.",
    },
    isPictureReset: {
      control: "boolean",
      description:
        "저장 전 사진 초기화 상태입니다. `pictureFile`이 비어 있으면 기본 아바타를 표시합니다.",
      table: { defaultValue: { summary: "false" } },
    },
    isUploading: {
      control: "boolean",
      description:
        "업로드 중 안내를 표시하고 사진 선택·초기화 버튼을 비활성화합니다.",
    },
    onFileChange: {
      control: false,
      description: "파일 입력이 바뀌면 상위 폼에 change 이벤트를 전달합니다.",
    },
    onPictureReset: {
      control: false,
      description: "사진 초기화 버튼을 누르면 상위 폼에 초기화를 요청합니다.",
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-background p-8">
        <div className="mx-auto w-full max-w-sm">
          <Story />
        </div>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProfileAvatarEditor>;

const mockUser = {
  id: "1",
  name: "홍길동",
  email: "hong@example.com",
  picture: undefined,
};

function PicturePreview(args: ComponentProps<typeof ProfileAvatarEditor>) {
  const [pictureFile, setPictureFile] = useState<File | null>(null);
  const [isPictureReset, setIsPictureReset] = useState(args.isPictureReset);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    args.onFileChange(event);

    const file = event.currentTarget.files?.[0];
    if (!file) return;

    event.currentTarget.value = "";
    setPictureFile(file);
    setIsPictureReset(false);
  };

  const handlePictureReset = () => {
    args.onPictureReset();
    setPictureFile(null);
    setIsPictureReset(Boolean(args.user?.picture?.trim()));
  };

  return (
    <ProfileAvatarEditor
      {...args}
      pictureFile={pictureFile}
      isPictureReset={isPictureReset}
      onFileChange={handleFileChange}
      onPictureReset={handlePictureReset}
    />
  );
}

const renderPicturePreview = (
  args: ComponentProps<typeof ProfileAvatarEditor>,
) => <PicturePreview key={String(args.isPictureReset)} {...args} />;

export const Default: Story = {
  args: {
    user: mockUser,
    isUploading: false,
  },
  render: renderPicturePreview,
};

export const WithPicture: Story = {
  args: {
    user: {
      ...mockUser,
      picture: "https://i.pravatar.cc/150?img=3",
    },
    isUploading: false,
  },
  render: renderPicturePreview,
};

export const Uploading: Story = {
  args: {
    user: mockUser,
    isUploading: true,
  },
};
