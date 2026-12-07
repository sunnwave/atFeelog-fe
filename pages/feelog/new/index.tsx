import RecordWriteScreen from "@/components/features/record/write/ui/RecordWriteScreen";

export default function NewRecordPage() {
  return <RecordWriteScreen />;
}

NewRecordPage.noBottomNav = true;
NewRecordPage.requireAuth = true;
