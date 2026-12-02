import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import PasswordEditScreen from "./PasswordEditScreen";

const { resetPassword, showSuccess, showError } = vi.hoisted(() => ({
  resetPassword: vi.fn(),
  showSuccess: vi.fn(),
  showError: vi.fn(),
}));

vi.mock("next/router", () => ({ useRouter: () => ({}) }));
vi.mock("@/components/commons/toast", () => ({
  useToast: () => ({ success: showSuccess, error: showError }),
}));
vi.mock("../../hooks", () => ({
  useResetUserPassword: () => ({ onResetUserPassword: resetPassword, loading: false }),
}));

beforeEach(() => {
  vi.stubGlobal("React", React);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

it("비밀번호 변경 응답이 false이면 실패를 알리고 입력값을 유지", async () => {
  resetPassword.mockResolvedValue(false);
  const user = userEvent.setup();
  render(<PasswordEditScreen />);

  const password = "test-password";
  const passwordInput = screen.getByLabelText("새 비밀번호");
  const confirmInput = screen.getByLabelText("비밀번호 확인");
  await user.type(passwordInput, password);
  await user.type(confirmInput, password);
  await user.click(screen.getByRole("button", { name: "비밀번호 변경" }));

  await waitFor(() => {
    expect(showError).toHaveBeenCalledExactlyOnceWith(
      "비밀번호 변경에 실패했어요. 다시 시도해주세요.",
    );
  });
  expect(resetPassword).toHaveBeenCalledExactlyOnceWith(password);
  expect(showSuccess).not.toHaveBeenCalled();
  expect(passwordInput).toHaveValue(password);
  expect(confirmInput).toHaveValue(password);
});
