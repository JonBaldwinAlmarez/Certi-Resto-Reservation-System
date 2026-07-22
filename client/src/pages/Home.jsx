import toast from "react-hot-toast";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { useEffect, useState } from "react";
import { getDashboardStatistics } from "../lib/api";

const Home = () => {
  const [statistics, setStatistics] = useState({
    confirmed_bookings: 0,
    pending_requests: 0,
  });

  async function loadStatistics() {
    try {
      const data = await getDashboardStatistics();
      setStatistics(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load dashboard statistics.");
    }
  }

  useEffect(() => {
    loadStatistics();
  }, []);

  // Quick toast check for development testing.
  const handleLogin = () => {
    console.log("Login triggered from the home page.");
    toast.success("Login test worked!");
  };

  const handleCreateAccount = () => {
    console.log("Create Account triggered from the home page.");
    toast.success("Account creation test worked!");
  };

  return (
    <div className="space-y-4">
      <Card className="shadow-sm">
        <CardHeader className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-600">
            Reservation dashboard
          </p>
          <CardTitle className="text-3xl leading-tight">
            Welcome to Certi Resto Admin Panel
          </CardTitle>
          <CardDescription className="max-w-2xl text-base">
            Manage table bookings with a simple and calm experience for guests,
            staff, and restaurant owners.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3">
          <Button onClick={handleLogin}>Log in</Button>
          <Button variant="outline" onClick={handleCreateAccount}>
            Create Account
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardContent className="grid gap-4 py-6 md:grid-cols-[1.4fr_0.8fr] md:items-center">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900">
              Plan your next service with ease
            </h2>
            <p className="text-sm leading-6 text-slate-600">
              Keep reservations organized, create new bookings quickly, and
              review upcoming visits from one clean dashboard.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-medium text-slate-900">Today’s overview</p>
            <ul className="mt-2 space-y-2">
              <li>• {statistics.confirmed_bookings} confirmed bookings</li>
              <li>• {statistics.pending_requests} pending requests</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;
