import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RecoilRoot } from "recoil";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { loggedInUserState } from "@/shared/stores";
import ProfileEditScreen from "./ProfileEditScreen";

const { updateUser, uploadImages, showError } = vi.hoisted(() => ({
  updateUser: vi.fn(),
  uploadImages: vi.fn(),
  showError: vi.fn(),
}));

vi.mock("next/router", () => ({ useRouter: () => ({}) }));
vi.mock("@/api/config", () => ({ IS_NEW_API: true }));
vi.mock("@/components/commons/toast/ToastProvider", () => ({
  useToast: () => ({ success: vi.fn(), error: showError }),
}));
vi.mock("@/shared/hooks/image/useUploadImages", () => ({
  useUploadImages: () => ({ uploadImages, isUploading: false }),
}));
vi.mock("../../hooks", () => ({
  useUpdateUser: () => ({ onUpdateUser: updateUser, loading: false }),
}));

const savedUser = {
  id: "1",
  name: "선",
  email: "user@example.test",
  description: "기존 소개글",
  picture: "data:image/png;base64,c2F2ZWQ=",
};
const uploadedPicture = "data:image/png;base64,dXBsb2FkZWQ=";

beforeEach(() => {
  vi.stubGlobal("React", React);
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL(file: File) {
      return `blob:${file.name}`;
    }
    static revokeObjectURL = vi.fn();
  });
  uploadImages.mockResolvedValue([uploadedPicture]);
  updateUser.mockImplementation(async (changes) => ({ ...savedUser, ...changes }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

function renderProfile() {
  const user = userEvent.setup();
  const { container } = render(
    <RecoilRoot initializeState={({ set }) => set(loggedInUserState, savedUser)}>
      <ProfileEditScreen />
    </RecoilRoot>,
  );
  const pictureInput = container.querySelector<HTMLInputElement>('input[type="file"]')!;
  return { user, pictureInput };
}

const saveButton = () => screen.getByRole("button", { name: "프로필 저장" });
const resetPictureButton = () => screen.getByRole("button", { name: "사진 초기화" });
const descriptionInput = () => screen.getByLabelText("소개글");
const picturePreview = () => screen.queryByAltText("프로필 사진 미리보기");

it.each(["새 소개글", ""])("소개글만 변경하면 닉네임 없이 변경값을 전송 (%j)", async (description) => {
  const { user } = renderProfile();
  await user.clear(descriptionInput());
  if (description) await user.type(descriptionInput(), description);

  await user.click(saveButton());

  await waitFor(() => {
    expect(updateUser).toHaveBeenCalledExactlyOnceWith({ description });
    expect(saveButton()).toBeDisabled();
  });
  expect(uploadImages).not.toHaveBeenCalled();
});

it("저장할 때 마지막으로 선택한 사진만 업로드하고 사진 주소만 전송", async () => {
  const { user, pictureInput } = renderProfile();
  const first = new File(["first"], "first.png", { type: "image/png" });
  const last = new File(["last"], "last.png", { type: "image/png" });

  await user.upload(pictureInput, first);
  expect(picturePreview()).toHaveAttribute("src", "blob:first.png");
  await user.upload(pictureInput, last);
  expect(picturePreview()).toHaveAttribute("src", "blob:last.png");
  expect(uploadImages).not.toHaveBeenCalled();
  expect(updateUser).not.toHaveBeenCalled();

  await user.click(saveButton());

  await waitFor(() => {
    expect(screen.getByAltText("선 아바타")).toHaveAttribute("src", uploadedPicture);
  });
  expect(picturePreview()).not.toBeInTheDocument();
  expect(uploadImages).toHaveBeenCalledExactlyOnceWith([last]);
  expect(updateUser).toHaveBeenCalledExactlyOnceWith({ picture: uploadedPicture });
});

it("사진 초기화를 저장하면 업로드 없이 빈 사진 값을 전송", async () => {
  const { user } = renderProfile();
  await user.click(resetPictureButton());

  expect(screen.getByLabelText("선 아바타")).toHaveTextContent("선");
  expect(updateUser).not.toHaveBeenCalled();
  await user.click(saveButton());

  await waitFor(() => {
    expect(updateUser).toHaveBeenCalledExactlyOnceWith({ picture: "" });
    expect(saveButton()).toBeDisabled();
  });
  expect(screen.getByLabelText("선 아바타")).toHaveTextContent("선");
  expect(uploadImages).not.toHaveBeenCalled();
});

it("편집을 취소하면 서버 요청 없이 저장된 사진과 소개글로 복원", async () => {
  const { user } = renderProfile();
  await user.click(resetPictureButton());
  await user.clear(descriptionInput());

  await user.click(screen.getByRole("button", { name: "취소" }));

  expect(screen.getByAltText("선 아바타")).toHaveAttribute("src", savedUser.picture);
  expect(descriptionInput()).toHaveValue(savedUser.description);
  expect(saveButton()).toBeDisabled();
  expect(uploadImages).not.toHaveBeenCalled();
  expect(updateUser).not.toHaveBeenCalled();
});

it("업로드 실패 후 사진과 소개글을 유지하고 재시도 시 함께 저장", async () => {
  uploadImages.mockRejectedValueOnce(new Error("사진 업로드에 실패했어요."));
  const { user, pictureInput } = renderProfile();
  const file = new File(["photo"], "photo.png", { type: "image/png" });
  await user.upload(pictureInput, file);
  await user.clear(descriptionInput());
  await user.type(descriptionInput(), "새 소개글");

  await user.click(saveButton());

  await waitFor(() => expect(showError).toHaveBeenCalledWith("사진 업로드에 실패했어요."));
  expect(updateUser).not.toHaveBeenCalled();
  expect(picturePreview()).toHaveAttribute("src", "blob:photo.png");
  expect(descriptionInput()).toHaveValue("새 소개글");

  await user.click(saveButton());

  await waitFor(() => {
    expect(updateUser).toHaveBeenCalledExactlyOnceWith({
      description: "새 소개글",
      picture: uploadedPicture,
    });
  });
  expect(uploadImages).toHaveBeenNthCalledWith(2, [file]);
});
