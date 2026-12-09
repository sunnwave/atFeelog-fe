import type { RecordDetail } from "@/api/adapters/types/record";
import { ConfirmModalHost } from "@/components/commons/modal/confirmModal";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { graphql, HttpResponse } from "msw";
import { mswLoader } from "msw-storybook-addon";
import RecordDetailHeader from "./RecordDetailHeader";
import { HeaderSkeleton } from "../RecordDetailSkeleton";

const record: RecordDetail = {
  id: "record-1",
  title: "막이 내려도 여운은 남는다",
  showName: "헤드윅",
  mt20id: "PF220846",
  artistName: "조승우",
  showDate: "2026-03-14",
  boardAddress: { id: "place-1", placeName: "샤롯데씨어터" },
  contents: "커튼콜이 끝나고도 한동안 자리를 뜨기 어려웠다.",
  likeCount: 0,
  createdAt: "2026-03-14T12:00:00Z",
  updatedAt: "2026-03-14T12:00:00Z",
};

const meta = {
  title: "features/record-detail/RecordDetailHeader",
  component: RecordDetailHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "필로그 상세 화면 상단에 공연명·아티스트, 기록 제목, 관람 날짜·장소를 표시합니다. 작성자에게는 수정·삭제 메뉴를 제공합니다.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-background p-4">
        <div className="mx-auto max-w-2xl">
          <Story />
        </div>
      </div>
    ),
  ],
  args: { record, isWriter: false },
  argTypes: {
    record: {
      control: "object",
      description: "헤더에 표시할 기록 정보입니다.",
    },
    isWriter: {
      control: "boolean",
      description: "작성자 메뉴의 표시 여부입니다.",
    },
  },
} satisfies Meta<typeof RecordDetailHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visitor: Story = { name: "일반 방문자" };

export const Writer: Story = {
  name: "작성자 · 수정과 삭제 메뉴",
  args: { isWriter: true },
  loaders: [mswLoader],
  parameters: {
    msw: {
      handlers: [
        graphql.mutation("deleteBoard", ({ variables }) =>
          HttpResponse.json({ data: { deleteBoard: variables.boardId } }),
        ),
      ],
    },
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <ConfirmModalHost />
      </>
    ),
  ],
};

export const WithoutPerformanceId: Story = {
  name: "공연 상세 정보 미연결",
  args: { record: { ...record, mt20id: undefined } },
};

export const WithoutArtistOrPlace: Story = {
  name: "아티스트·관람 장소 없음",
  args: { record: { ...record, artistName: "", boardAddress: undefined } },
};

export const MobileLongTitle: Story = {
  ...Writer,
  name: "모바일 · 긴 공연 정보와 작성자 메뉴",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    ...Writer.args,
    record: {
      ...record,
      title:
        "막이 내리고 극장을 나서는 길에도 마지막 장면이 오래 마음에 남았다",
      showName: "서울재즈페스티벌개막공연그리고한밤의앙코르콘서트스페셜라이브",
      artistName: "서울재즈오케스트라, 김민준, 이서연, 박지우",
      boardAddress: {
        id: "place-1",
        placeName: "올림픽공원 체조경기장 공연장 메인홀",
      },
    },
  },
};

export const Skeleton: Story = {
  name: "로딩 스켈레톤",
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: "필로그 상세 데이터를 불러오는 동안 표시되는 헤더입니다.",
      },
    },
  },
  render: () => <HeaderSkeleton />,
};
