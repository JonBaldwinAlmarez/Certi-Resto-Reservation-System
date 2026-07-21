import { Button } from "../button"
import { TableCell, TableRow } from "../table"
import StatusBadge from "./StatusBadge"

const ReservationRow = ({ reservation }) => {
  return (
    <TableRow>
      <TableCell className="font-medium">{reservation.guest}</TableCell>
      <TableCell>{reservation.date}</TableCell>
      <TableCell>{reservation.time}</TableCell>
      <TableCell>{reservation.partySize}</TableCell>
      <TableCell>
        <StatusBadge status={reservation.status} />
      </TableCell>
      <TableCell className="text-right">
        <Button variant="outline" size="sm">
          View
        </Button>
      </TableCell>
    </TableRow>
  )
}

export default ReservationRow