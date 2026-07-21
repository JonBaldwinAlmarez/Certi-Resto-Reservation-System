import { useEffect } from "react"
import { Routes, Route } from "react-router-dom"
import toast from "react-hot-toast"
import Navbar from "./layout/Navbar"
import Footer from "./layout/Footer"
import PageContainer from "./layout/PageContainer"
import Home from "./pages/Home"
import NewReservation from "./pages/NewReservation"
import ManageReservations from "./pages/ManageReservations"
import EditReservation from "./pages/EditReservation"
import NotFound from "./pages/NotFound"

function App() {
  // Simple startup check to verify that the router and toast system are live.
  useEffect(() => {
    console.log("App mounted: reservation routes are ready.")
    toast.success("Reservation app is ready!")
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      <PageContainer>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<NewReservation />} />
          <Route path="/manage" element={<ManageReservations />} />
          <Route path="/edit/:id" element={<EditReservation />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageContainer>

      <Footer />
    </div>
  )
}

export default App
