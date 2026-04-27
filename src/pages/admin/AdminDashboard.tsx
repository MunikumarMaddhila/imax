import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DollarSign,
  Users,
  CalendarCheck,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const stats = [
  { title: "Total Revenue", value: "$128,430", change: "+12.5%", up: true, icon: DollarSign },
  { title: "Total Bookings", value: "3,842", change: "+8.2%", up: true, icon: CalendarCheck },
  { title: "Active Users", value: "12,543", change: "+23.1%", up: true, icon: Users },
  { title: "Conversion Rate", value: "3.24%", change: "-0.4%", up: false, icon: TrendingUp },
];

const revenueData = [
  { month: "Jan", revenue: 18200 },
  { month: "Feb", revenue: 22100 },
  { month: "Mar", revenue: 19800 },
  { month: "Apr", revenue: 24300 },
  { month: "May", revenue: 28900 },
  { month: "Jun", revenue: 32400 },
  { month: "Jul", revenue: 29100 },
];

const bookingsByType = [
  { type: "Flights", count: 1420 },
  { type: "Hotels", count: 1180 },
  { type: "Trains", count: 890 },
  { type: "Packages", count: 352 },
];

const recentBookings = [
  { id: "BK-4821", user: "Sarah Johnson", type: "Flight", destination: "Paris", amount: "$649", status: "Confirmed" },
  { id: "BK-4820", user: "Mike Chen", type: "Hotel", destination: "Tokyo", amount: "$1,200", status: "Pending" },
  { id: "BK-4819", user: "Emma Wilson", type: "Train", destination: "London", amount: "$89", status: "Confirmed" },
  { id: "BK-4818", user: "James Brown", type: "Flight", destination: "Bali", amount: "$890", status: "Cancelled" },
  { id: "BK-4817", user: "Lisa Park", type: "Hotel", destination: "Santorini", amount: "$2,100", status: "Confirmed" },
];

const statusColors: Record<string, string> = {
  Confirmed: "bg-success/10 text-success",
  Pending: "bg-secondary/10 text-secondary",
  Cancelled: "bg-destructive/10 text-destructive",
};

const AdminDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Overview of your travel platform</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="card-shadow border-border">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className={`flex items-center gap-1 text-xs font-semibold ${stat.up ? "text-success" : "text-destructive"}`}>
                      {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-heading font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2 card-shadow border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-heading">Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(220, 80%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(220, 80%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 45%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 45%)" />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(220, 80%, 50%)" fill="url(#revGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="card-shadow border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-heading">Bookings by Type</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={bookingsByType} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                  <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 45%)" />
                  <YAxis dataKey="type" type="category" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 45%)" width={60} />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(220, 80%, 50%)" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent bookings */}
        <Card className="card-shadow border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-heading">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">ID</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">User</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Type</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Destination</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Amount</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((b) => (
                    <tr key={b.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-2 font-medium text-foreground">{b.id}</td>
                      <td className="py-3 px-2 text-foreground">{b.user}</td>
                      <td className="py-3 px-2 text-muted-foreground">{b.type}</td>
                      <td className="py-3 px-2 text-muted-foreground">{b.destination}</td>
                      <td className="py-3 px-2 font-medium text-foreground">{b.amount}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[b.status]}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
