import PasswordEditScreen from "@/components/features/user/ui/screen/PasswordEditScreen";

export default function MyPasswordEditPage() {
  return <PasswordEditScreen />;
}
MyPasswordEditPage.noBottomNav = true;
MyPasswordEditPage.requireAuth = true;
