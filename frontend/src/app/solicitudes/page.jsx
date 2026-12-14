import SolicitudesClient from "./SolicitudesClient";
import ProtectedRoute from "@/src/components/ProtectedRoute";

export const dynamic = "force-dynamic";

export default function SolicitudesPage() {
  return (
    <ProtectedRoute>
      <SolicitudesClient />
    </ProtectedRoute>
  );
}
