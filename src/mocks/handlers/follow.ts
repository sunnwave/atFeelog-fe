import { delay, graphql, HttpResponse } from "msw";

export const emptyProfileId = "profile-without-follows";
export const loadingProfileId = "profile-with-delayed-follows";
export const slowFollowProfileId = "profile-with-slow-follows";

const mockUser = (id: string, name: string) => ({
  __typename: "User" as const,
  id,
  name,
  email: `${id}@example.com`,
  picture: null,
  createdAt: "2026-01-01T00:00:00Z",
});

type MockUser = ReturnType<typeof mockUser>;

export const mockFollowers = [
  mockUser("me", "나"),
  ...[
    "공연산책",
    "무대기록",
    "오늘의셋리스트",
    "객석의밤",
    "페스티벌노트",
    "첫공러",
    "장면수집가",
    "잔잔한재즈",
    "커튼콜",
    "밴드의계절",
    "나의공연일기",
    "뮤지컬노트",
    "다음공연",
    "막공기록",
  ].map((name, index) => mockUser(`follower-${index + 1}`, name)),
];

export const mockFollowings = [
  "라이브다이어리",
  "여름공연",
  "오후의음악",
  "극장산책",
  "박수갈채",
].map((name, index) => mockUser(`following-${index + 1}`, name));

async function resolveList(userId: string, users: MockUser[]) {
  if (userId === loadingProfileId) await delay("infinite");
  if (userId === slowFollowProfileId) await delay(2500);
  return userId === emptyProfileId ? [] : users;
}

export const followHandlers = [
  graphql.query<{ fetchFollowers: MockUser[] }, { userId: string }>(
    "fetchFollowers",
    async ({ variables }) => {
      const users = await resolveList(variables.userId, mockFollowers);
      return HttpResponse.json({ data: { fetchFollowers: users } });
    },
  ),
  graphql.query<{ fetchFollowings: MockUser[] }, { userId: string }>(
    "fetchFollowings",
    async ({ variables }) => {
      const users = await resolveList(variables.userId, mockFollowings);
      return HttpResponse.json({ data: { fetchFollowings: users } });
    },
  ),
  graphql.query("fetchBoardsCountByUser", () =>
    HttpResponse.json({ data: { fetchBoardsCountByUser: 6 } }),
  ),
  graphql.query<{ isConnected: boolean }, { followerId: string }>(
    "isConnected",
    ({ variables }) => {
      const { followerId } = variables;
      const isConnected =
        followerId.startsWith("following-") || followerId === "follower-1";
      return HttpResponse.json({ data: { isConnected } });
    },
  ),
];
