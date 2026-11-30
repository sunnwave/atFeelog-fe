import RecordUpdateScreen from "@/components/features/record/update/ui/RecordUpdateScreen";

export default function RecordUpdatePage() {
  return <RecordUpdateScreen />;
}

RecordUpdatePage.noBottomNav = true;
RecordUpdatePage.requireAuth = true;
