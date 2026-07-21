import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import ReservationForm from '../components/ui/reservation/ReservationForm'
import { getReservation, updateReservation } from '../lib/api'

const EditReservation = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [reservation, setReservation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) {
      return
    }

    const loadReservation = async () => {
      setLoading(true)

      try {
        const data = await getReservation(id)
        setReservation(data)
      } catch (error) {
        toast.error(error.response?.message || error.message)
      } finally {
        setLoading(false)
      }
    }

    loadReservation()
  }, [id])

  const handleSubmit = async (form) => {
    setSaving(true)

    try {
      await updateReservation(id, form)
      toast.success('Reservation updated successfully')
      navigate('/manage')
    } catch (error) {
      toast.error(error.response?.message || error.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p>Loading reservation...</p>
  }

  if (!reservation) {
    return <p className="text-sm text-slate-600">Reservation not found.</p>
  }

  return (
    <div className="space-y-4">
      <ReservationForm
        reservation={reservation}
        onSubmit={handleSubmit}
        submitLabel="Update reservation"
        loading={saving}
        onCancel={() => navigate('/manage')}
      />
    </div>
  )
}

export default EditReservation
