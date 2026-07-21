import { Card, CardContent, CardHeader, CardTitle } from "../card"
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "../table"
import ReservationRow from "./ReservationRow"

const ReservationTable = ({ reservations = [] }) => {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">Upcoming reservations</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Guest</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Party</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservations.map((reservation) => (
              <ReservationRow key={reservation.id} reservation={reservation} />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default ReservationTable