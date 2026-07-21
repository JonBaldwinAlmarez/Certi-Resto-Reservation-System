import ReservationForm from "@/components/ui/reservation/ReservationForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import EmptyState from "../components/ui/reservation/EmptyState";
import SearchBar from "@/components/ui/reservation/SearchBar";
import StatusBadge from "@/components/ui/reservation/StatusBadge";

const ManageReservations = () => {
  // Renders the reservation management view.
  return (
    <div>
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Manage reservations</CardTitle>
          <CardDescription>
            List, search, and update reservations from this screen.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600">
            This section can later hold your reservations table.
          </p>
        </CardContent>
      </Card>

      <EmptyState />
      <ReservationForm />
      <SearchBar />
      <StatusBadge status="destructive" />
    </div>
  );
};

export default ManageReservations;
