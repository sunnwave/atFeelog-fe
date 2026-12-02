import { gql, useMutation } from "@apollo/client";
import { IS_NEW_API } from "@/api/config";
import {
  IMutation as INewMutation,
  IMutationUpdateUserArgs,
  IUpdateUserInput as INewUpdateUserInput,
} from "@/api/graphql/generated/types.new";
import {
  IMutation as ILegacyMutation,
  IMutationUpdateUserArgs as ILegacyUpdateUserArgs,
} from "@/api/graphql/generated/types";
import { toUser } from "@/api/adapters/user.adapter";

const UPDATE_USER_LEGACY = gql`
  mutation updateUser($updateUserInput: UpdateUserInput!) {
    updateUser(updateUserInput: $updateUserInput) {
      _id
      name
      email
      picture
    }
  }
`;

const UPDATE_USER_NEW = gql`
  mutation updateUser($updateUserInput: UpdateUserInput!) {
    updateUser(updateUserInput: $updateUserInput) {
      id
      name
      email
      picture
      description
    }
  }
`;

type LegacyUpdateUserResult = {
  updateUser: Pick<
    ILegacyMutation["updateUser"],
    "_id" | "name" | "email" | "picture"
  >;
};

type NewUpdateUserResult = {
  updateUser: Pick<
    INewMutation["updateUser"],
    "id" | "name" | "email" | "picture" | "description"
  >;
};

export const useUpdateUser = () => {
  const [updateUserLegacy, { loading: legacyLoading }] = useMutation<
    LegacyUpdateUserResult,
    ILegacyUpdateUserArgs
  >(UPDATE_USER_LEGACY, { errorPolicy: "all" });

  const [updateUserNew, { loading: newLoading }] = useMutation<
    NewUpdateUserResult,
    IMutationUpdateUserArgs
  >(UPDATE_USER_NEW, { errorPolicy: "all" });

  const onUpdateUser = async (updateUserInput: INewUpdateUserInput) => {
    const { name, picture } = updateUserInput;
    const result = IS_NEW_API
      ? await updateUserNew({ variables: { updateUserInput } })
      : await updateUserLegacy({
          variables: { updateUserInput: { name, picture } },
        });

    if (result.errors?.length) throw new Error(result.errors[0].message);
    if (!result.data?.updateUser) {
      throw new Error("프로필 수정 결과를 받지 못했어요.");
    }
    return toUser(result.data.updateUser);
  };

  return {
    onUpdateUser,
    loading: IS_NEW_API ? newLoading : legacyLoading,
  };
};
