import { useState } from 'react'
import toast from 'react-hot-toast'
import ReservationForm from '../components/ui/reservation/ReservationForm'
import { createReservation } from '../lib/api'

const NewReservation = () => {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (form) => {
    setLoading(true)

    try {
      await createReservation(form)
      toast.success('Reservation created successfully')
    } catch (error) {
      toast.error(error.response?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <ReservationForm
        onSubmit={handleSubmit}
        submitLabel="Create reservation"
        loading={loading}
      />
    </div>
  )
}

export default NewReservation
