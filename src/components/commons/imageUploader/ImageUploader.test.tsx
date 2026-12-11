import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ImageUploader } from "./ImageUploader";

const image = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

beforeEach(() => {
  vi.stubGlobal("React", React);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it("기존 사진의 제거 버튼에 해당 사진의 인덱스를 전달한다", () => {
  const onRemoveExistingImage = vi.fn();
  const onNewFilesChange = vi.fn();

  render(
    <ImageUploader
      existingImages={[image, image]}
      newFiles={[]}
      onRemoveExistingImage={onRemoveExistingImage}
      onNewFilesChange={onNewFilesChange}
    />,
  );

  const removeButtons = screen.getAllByRole("button", { name: "이미지 제거" });
  fireEvent.click(removeButtons[1]);

  expect(onRemoveExistingImage).toHaveBeenCalledExactlyOnceWith(1);
  expect(onNewFilesChange).not.toHaveBeenCalled();
});

it("기존 사진 4장이 있으면 새 파일 한 장만 추가한다", () => {
  const onNewFilesChange = vi.fn();
  const first = new File(["first"], "first.jpg", { type: "image/jpeg" });
  const second = new File(["second"], "second.jpg", { type: "image/jpeg" });
  const { container } = render(
    <ImageUploader
      existingImages={[image, image, image, image]}
      newFiles={[]}
      onNewFilesChange={onNewFilesChange}
    />,
  );

  expect(screen.getByText("4 / 5")).toBeVisible();
  const input = container.querySelector('input[type="file"]');
  if (!input) throw new Error("사진 파일 입력란을 찾을 수 없음");

  fireEvent.change(input, { target: { files: [first, second] } });

  expect(onNewFilesChange).toHaveBeenCalledExactlyOnceWith([first]);
});
