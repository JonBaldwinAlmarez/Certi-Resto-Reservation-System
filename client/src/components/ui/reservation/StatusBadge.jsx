import { Badge } from "../badge"

const statusStyles = {
  Confirmed: "default",
  Pending: "secondary",
  Cancelled: "destructive",
  Completed: "outline",
}

const StatusBadge = ({ status = "Pending" }) => {
  return <Badge variant={statusStyles[status] || "secondary"}>{status}</Badge>
}

export default StatusBadge