// src/api/adapters/user.adapter.ts
import type { IUser as ILegacyUser } from "@/api/graphql/generated/types";
import type { IUser as INewUser } from "@/api/graphql/generated/types.new";
import { User } from "./types/user";

type UserDto = Pick<INewUser, "name" | "email" | "picture"> &
  Partial<Pick<INewUser, "createdAt">> &
  (Pick<INewUser, "id" | "description"> | Pick<ILegacyUser, "_id">);

export function toUser(dto: UserDto): User {
  return {
    id: "id" in dto ? dto.id : dto._id,
    name: dto.name,
    email: dto.email,
    picture: dto.picture ?? undefined,
    description: "description" in dto ? (dto.description ?? undefined) : undefined,
    createdAt: dto.createdAt ?? undefined,
  };
}
