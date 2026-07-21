import { Button } from "../button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card"
import { Input } from "../input"
import { Label } from "../label"
import { Textarea } from "../textarea"

const ReservationForm = () => {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">Reservation details</CardTitle>
        <CardDescription>Use this form template to capture guest booking information.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="guest">Guest name</Label>
            <Input id="guest" placeholder="Jane Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input id="phone" placeholder="(555) 123-4567" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">Time</Label>
            <Input id="time" type="time" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" placeholder="Special requests or seating notes" />
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button>Save reservation</Button>
          <Button variant="outline">Cancel</Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default ReservationForm