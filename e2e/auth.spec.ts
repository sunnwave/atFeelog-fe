import { test, expect, type Page } from "@playwright/test";
import { EMAIL, PASSWORD } from "./helpers";

// Desktop Chrome viewport(1280px)는 Tailwind lg(1024px) 이상이므로 SideNav가 렌더됨
async function submitLogin(page: Page) {
  // FormLabel(htmlFor) + input(id) 매핑 기반 셀렉터
  await page.getByTestId("login-email").fill(EMAIL);
  await page.getByTestId("login-password").fill(PASSWORD);

  await expect(page.getByTestId("login-email")).toHaveValue(EMAIL);
  await expect(page.getByTestId("login-password")).toHaveValue(PASSWORD);

  await expect(page.getByTestId("login-submit")).toBeEnabled();
  await page.getByTestId("login-submit").click();
}

async function login(page: Page) {
  await page.goto("/login");
  await submitLogin(page);
  await page.waitForURL("/");
}

test.describe("인증 (E2E)", () => {
  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
  });

  test("로그인 성공 시 refreshToken 쿠키가 저장됨", async ({
    page,
    context,
  }) => {
    await login(page);

    const cookies = await context.cookies();
    const refreshToken = cookies.find((c) => c.name === "refreshToken");
    expect(refreshToken).toBeDefined();
  });

  test("새로고침 후 로그인이 유지됨", async ({ page }) => {
    await login(page);

    await page.reload();

    // 데스크탑 SideNav에 로그아웃 버튼이 보이면 로그인 상태 유지됨
    await expect(page.getByTestId("logout-button")).toBeVisible();
  });

  test("비로그인 상태로 기록 작성에 진입하면 로그인 후 원래 주소로 복귀", async ({
    page,
  }) => {
    const writePath = "/feelog/new?source=auth-test";
    const writeForm = page.locator('input[name="showName"]');

    await page.goto(writePath);
    await expect(page).toHaveURL(
      `/login?redirect=${encodeURIComponent(writePath)}`,
    );
    const loginNotice = page.getByText(
      "이 페이지를 이용하려면 로그인이 필요해요",
      { exact: true },
    );
    await expect(loginNotice).toBeVisible();
    await expect(loginNotice).toHaveCount(1);
    await expect(writeForm).toHaveCount(0);

    await submitLogin(page);
    await expect(page).toHaveURL(writePath);
    await expect(writeForm).toBeVisible();

    await page.reload();
    await expect(writeForm).toBeVisible();
    await expect(page).toHaveURL(writePath);
  });

  test("사이드바 프로필 영역에서 로그인하면 보던 페이지로 복귀", async ({
    page,
  }) => {
    const feedPath = "/feelog?source=sidebar-avatar";
    await page.goto(feedPath);

    const loginHref = `/login?redirect=${encodeURIComponent(feedPath)}`;
    const profileEntry = page.getByRole("link", { name: "로그인해주세요" });
    await expect(profileEntry).toHaveAttribute("href", loginHref);
    await profileEntry.hover();
    await profileEntry.getByText("로그인해주세요", { exact: true }).click();
    await expect(page).toHaveURL(loginHref);

    await submitLogin(page);
    await expect(page).toHaveURL(feedPath);
  });

  test("로그아웃 후 쿠키가 삭제됨", async ({ page, context }) => {
    await login(page);

    // SideNav 로그아웃 버튼 클릭 → 확인 모달의 "로그아웃" 버튼 클릭
    await page.getByTestId("logout-button").click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "로그아웃" })
      .click();

    await page.waitForResponse(
      (res) => res.url().includes("/api/logout") && res.ok(),
    );

    const cookies = await context.cookies();
    const refreshToken = cookies.find((c) => c.name === "refreshToken");
    expect(refreshToken).toBeUndefined();
  });
});
