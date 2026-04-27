import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MoreHorizontal, Shield, Ban, CheckCircle } from "lucide-react";

const mockUsers = [
  { id: 1, name: "Sarah Johnson", email: "sarah@example.com", role: "User", status: "Active", bookings: 12, joined: "Jan 15, 2026" },
  { id: 2, name: "Mike Chen", email: "mike@example.com", role: "User", status: "Active", bookings: 8, joined: "Feb 03, 2026" },
  { id: 3, name: "Emma Wilson", email: "emma@example.com", role: "Admin", status: "Active", bookings: 3, joined: "Dec 20, 2025" },
  { id: 4, name: "James Brown", email: "james@example.com", role: "User", status: "Inactive", bookings: 0, joined: "Mar 11, 2026" },
  { id: 5, name: "Lisa Park", email: "lisa@example.com", role: "User", status: "Active", bookings: 22, joined: "Nov 05, 2025" },
  { id: 6, name: "David Kim", email: "david@example.com", role: "Super Admin", status: "Active", bookings: 5, joined: "Oct 01, 2025" },
];

const AdminUsers = () => {
  const [search, setSearch] = useState("");
  const filtered = mockUsers.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">User Management</h1>
            <p className="text-muted-foreground text-sm">{mockUsers.length} total users</p>
          </div>
          <Button className="hero-gradient border-0">Add User</Button>
        </div>

        <Card className="card-shadow border-border">
          <CardContent className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Name</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Email</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Role</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Status</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Bookings</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Joined</th>
                    <th className="py-3 px-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u) => (
                    <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-2 font-medium text-foreground">{u.name}</td>
                      <td className="py-3 px-2 text-muted-foreground">{u.email}</td>
                      <td className="py-3 px-2">
                        <span className="flex items-center gap-1.5 text-xs font-medium">
                          {u.role.includes("Admin") && <Shield className="h-3 w-3 text-primary" />}
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                          u.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                        }`}>
                          {u.status === "Active" ? <CheckCircle className="h-3 w-3" /> : <Ban className="h-3 w-3" />}
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-foreground">{u.bookings}</td>
                      <td className="py-3 px-2 text-muted-foreground">{u.joined}</td>
                      <td className="py-3 px-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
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

export default AdminUsers;
