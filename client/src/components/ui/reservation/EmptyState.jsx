import { Button } from "../button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card"

const EmptyState = () => {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">No reservations yet</CardTitle>
        <CardDescription>Start by creating your first reservation for the day.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button>Create reservation</Button>
      </CardContent>
    </Card>
  )
}

export default EmptyState