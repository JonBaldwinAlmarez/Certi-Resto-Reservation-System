import { useEffect, useState } from 'react'
import { Button } from '../button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../card'
import { Input } from '../input'
import { Label } from '../label'
import { Textarea } from '../textarea'

const defaultForm = {
  guest: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  party_size: 1,
  status: 'Pending',
  notes: '',
}

const ReservationForm = ({ reservation = null, onSubmit, submitLabel = 'Save reservation', loading = false, onCancel }) => {
  const [form, setForm] = useState(defaultForm)

  useEffect(() => {
    if (reservation) {
      setForm({
        guest: reservation.guest ?? '',
        phone: reservation.phone ?? '',
        email: reservation.email ?? '',
        date: reservation.date ?? '',
        time: reservation.time ?? '',
        party_size: reservation.party_size ?? 1,
        status: reservation.status ?? 'Pending',
        notes: reservation.notes ?? '',
      })
    }
  }, [reservation])

  const handleChange = (field) => (event) => {
    const value = field === 'party_size' ? Number(event.target.value) : event.target.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">Reservation details</CardTitle>
        <CardDescription>Use this form template to capture guest booking information.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="guest">Guest name</Label>
              <Input id="guest" value={form.guest} onChange={handleChange('guest')} placeholder="Jane Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" value={form.phone} onChange={handleChange('phone')} placeholder="(555) 123-4567" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={handleChange('email')} placeholder="guest@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" value={form.date} onChange={handleChange('date')} required />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input id="time" type="time" value={form.time} onChange={handleChange('time')} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="party_size">Party size</Label>
              <Input id="party_size" type="number" min="1" value={form.party_size} onChange={handleChange('party_size')} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Input id="status" value={form.status} onChange={handleChange('status')} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" value={form.notes} onChange={handleChange('notes')} placeholder="Special requests or seating notes" />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : submitLabel}</Button>
            {onCancel ? (
              <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            ) : null}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default ReservationForm
