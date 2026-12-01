import NoteDetails from "@/components/NoteDetails";

interface NotePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;

  return <NoteDetails noteId={id} />;
}