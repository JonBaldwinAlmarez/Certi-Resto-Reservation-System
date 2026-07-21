import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"

const NewReservation = () => {
  // Renders the page for creating a new reservation.
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Create a new reservation</CardTitle>
        <CardDescription>This page is ready for a reservation form.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-600">Add your reservation details here when the form is built.</p>
      </CardContent>
    </Card>
  )
}

export default NewReservation