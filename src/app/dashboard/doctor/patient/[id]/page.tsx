import PatientChartClient from "@/components/dashboard/PatientChartClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PatientProfile({ params }: Props) {
  const { id } = await params;
  return <PatientChartClient id={id} />;
}
