import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "../components/ui/table";
import SearchBar from "../components/ui/reservation/SearchBar";
import ReservationRow from "../components/ui/reservation/ReservationRow";
import { deleteReservation, getReservations } from "../lib/api";
import toast from "react-hot-toast";

const ManageReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadReservations = async () => {
      setLoading(true);

      try {
        const data = await getReservations();
        setReservations(data);
      } catch (error) {
        toast.error(error.response?.message || error.message);
      } finally {
        setLoading(false);
      }
    };

    loadReservations();
  }, []);

  const filteredReservations = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) {
      return reservations;
    }

    return reservations.filter((reservation) => {
      return (
        reservation.guest.toLowerCase().includes(query) ||
        reservation.date.toLowerCase().includes(query)
      );
    });
  }, [reservations, search]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this reservation?")) {
      return;
    }

    try {
      await deleteReservation(id);
      setReservations((current) =>
        current.filter((reservation) => reservation.id !== id),
      );
      toast.success("Reservation deleted");
    } catch (error) {
      toast.error(error.response?.message || error.message);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Manage reservations</CardTitle>
          <CardDescription>
            List, search, and update reservations from this screen.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">
            Review existing reservations and make quick updates.
          </p>
          <Link to="/new">
            <Button>Create reservation</Button>
          </Link>
        </CardContent>
      </Card>

      <SearchBar
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onSearch={() => {}}
      />

      {loading ? (
        <p className="text-sm text-slate-600">Loading reservations…</p>
      ) : filteredReservations.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600 shadow-sm">
          <p className="text-lg font-medium">No reservations found</p>
          <p className="mt-2 text-sm">
            Create your first reservation or clear the search filter.
          </p>
        </div>
      ) : (
        <Table className="bg-white">
          <TableHeader>
            <TableRow>
              <TableCell>Guest</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Time</TableCell>
              <TableCell>Party</TableCell>
              <TableCell>Status</TableCell>
              <TableCell className="text-right">Actions</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReservations.map((reservation) => (
              <ReservationRow
                key={reservation.id}
                reservation={reservation}
                onDelete={handleDelete}
              />
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default ManageReservations;
