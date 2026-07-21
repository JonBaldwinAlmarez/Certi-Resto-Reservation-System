import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"

const NotFound = () => {
  const navigate = useNavigate()

  // Handles unknown URLs with a friendly fallback page.
  return (
    <Card className="text-center shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Page not found</CardTitle>
        <CardDescription>The route you requested does not exist yet.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={() => navigate("/")}>Go back home</Button>
      </CardContent>
    </Card>
  )
}

export default NotFound