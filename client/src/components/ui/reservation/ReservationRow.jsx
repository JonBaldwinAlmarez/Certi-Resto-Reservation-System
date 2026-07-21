import { Link } from 'react-router-dom'
import { Button } from '../button'
import { TableCell, TableRow } from '../table'
import StatusBadge from './StatusBadge'

const ReservationRow = ({ reservation, onDelete }) => {
  return (
    <TableRow>
      <TableCell className="font-medium">{reservation.guest}</TableCell>
      <TableCell>{reservation.date}</TableCell>
      <TableCell>{reservation.time}</TableCell>
      <TableCell>{reservation.party_size}</TableCell>
      <TableCell>
        <StatusBadge status={reservation.status} />
      </TableCell>
      <TableCell className="text-right space-x-2">
        <Link to={`/edit/${reservation.id}`}>
          <Button variant="outline" size="sm">Edit</Button>
        </Link>
        <Button variant="destructive" size="sm" onClick={() => onDelete(reservation.id)}>
          Delete
        </Button>
      </TableCell>
    </TableRow>
  )
}

export default ReservationRow
