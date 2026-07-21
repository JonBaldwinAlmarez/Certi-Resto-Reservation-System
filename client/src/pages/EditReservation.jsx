import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"

const EditReservation = () => {
  // Renders the page used to edit an existing reservation.
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Edit reservation</CardTitle>
        <CardDescription>This route is ready for an edit form.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-600">Add reservation editing controls here when the form is ready.</p>
      </CardContent>
    </Card>
  )
}

export default EditReservation