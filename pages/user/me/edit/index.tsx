import ProfileEditScreen from "@/components/features/user/ui/screen/ProfileEditScreen";

export default function MyProfileEditPage() {
  return <ProfileEditScreen />;
}

MyProfileEditPage.noBottomNav = true;
MyProfileEditPage.requireAuth = true;
