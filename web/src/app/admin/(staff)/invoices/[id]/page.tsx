import { DocumentEditor } from "@/components/admin/DocumentEditor";

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DocumentEditor key={id} kind="invoice" id={id} />;
}
