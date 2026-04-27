import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MoreHorizontal, Download, RefreshCw } from "lucide-react";

const mockBookings = [
  { id: "BK-4821", user: "Sarah Johnson", type: "Flight", route: "NYC → Paris", date: "Apr 15, 2026", amount: "$649", payment: "Paid", status: "Confirmed" },
  { id: "BK-4820", user: "Mike Chen", type: "Hotel", route: "Tokyo Grand Hotel", date: "Apr 12, 2026", amount: "$1,200", payment: "Paid", status: "Pending" },
  { id: "BK-4819", user: "Emma Wilson", type: "Train", route: "London → Edinburgh", date: "Apr 10, 2026", amount: "$89", payment: "Paid", status: "Confirmed" },
  { id: "BK-4818", user: "James Brown", type: "Flight", route: "LA → Bali", date: "Apr 08, 2026", amount: "$890", payment: "Refunded", status: "Cancelled" },
  { id: "BK-4817", user: "Lisa Park", type: "Hotel", route: "Santorini Luxury Suite", date: "Apr 05, 2026", amount: "$2,100", payment: "Paid", status: "Confirmed" },
  { id: "BK-4816", user: "David Kim", type: "Flight", route: "Seoul → Tokyo", date: "Apr 03, 2026", amount: "$320", payment: "Pending", status: "Pending" },
];

const statusColors: Record<string, string> = {
  Confirmed: "bg-success/10 text-success",
  Pending: "bg-secondary/10 text-secondary",
  Cancelled: "bg-destructive/10 text-destructive",
};

const paymentColors: Record<string, string> = {
  Paid: "text-success",
  Pending: "text-secondary",
  Refunded: "text-destructive",
};

const AdminBookings = () => {
  const [search, setSearch] = useState("");
  const filtered = mockBookings.filter(
    (b) => b.id.toLowerCase().includes(search.toLowerCase()) || b.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Bookings</h1>
            <p className="text-muted-foreground text-sm">Manage all bookings and transactions</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><RefreshCw className="h-4 w-4 mr-2" />Refresh</Button>
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export</Button>
          </div>
        </div>

        <Card className="card-shadow border-border">
          <CardContent className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by ID or user..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {["ID", "User", "Type", "Route/Hotel", "Date", "Amount", "Payment", "Status", ""].map((h) => (
                      <th key={h} className="text-left py-3 px-2 text-muted-foreground font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => (
                    <tr key={b.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-2 font-medium text-foreground">{b.id}</td>
                      <td className="py-3 px-2 text-foreground">{b.user}</td>
                      <td className="py-3 px-2 text-muted-foreground">{b.type}</td>
                      <td className="py-3 px-2 text-muted-foreground">{b.route}</td>
                      <td className="py-3 px-2 text-muted-foreground">{b.date}</td>
                      <td className="py-3 px-2 font-medium text-foreground">{b.amount}</td>
                      <td className={`py-3 px-2 font-medium ${paymentColors[b.payment]}`}>{b.payment}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[b.status]}`}>{b.status}</span>
                      </td>
                      <td className="py-3 px-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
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

export default AdminBookings;
