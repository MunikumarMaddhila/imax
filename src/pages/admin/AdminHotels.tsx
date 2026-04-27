import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Star, MapPin, MoreHorizontal } from "lucide-react";

const mockHotels = [
  { id: 1, name: "Grand Palace Hotel", city: "Paris", rating: 4.8, rooms: 120, price: "$250/night", status: "Active" },
  { id: 2, name: "Tokyo Sky Resort", city: "Tokyo", rating: 4.6, rooms: 85, price: "$180/night", status: "Active" },
  { id: 3, name: "Bali Zen Retreat", city: "Bali", rating: 4.9, rooms: 45, price: "$320/night", status: "Active" },
  { id: 4, name: "Santorini Cliff Suites", city: "Santorini", rating: 4.7, rooms: 30, price: "$450/night", status: "Inactive" },
  { id: 5, name: "London Bridge Inn", city: "London", rating: 4.3, rooms: 200, price: "$150/night", status: "Active" },
];

const AdminHotels = () => {
  const [search, setSearch] = useState("");
  const filtered = mockHotels.filter((h) => h.name.toLowerCase().includes(search.toLowerCase()) || h.city.toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Hotels</h1>
            <p className="text-muted-foreground text-sm">Manage hotel listings</p>
          </div>
          <Button className="hero-gradient border-0"><Plus className="h-4 w-4 mr-2" />Add Hotel</Button>
        </div>

        <Card className="card-shadow border-border">
          <CardContent className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search hotels..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((h) => (
                <Card key={h.id} className="border-border hover:card-shadow-hover transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-heading font-bold text-foreground">{h.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                          <MapPin className="h-3 w-3" />{h.city}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="h-4 w-4" /></Button>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-secondary font-semibold">
                        <Star className="h-3.5 w-3.5 fill-current" />{h.rating}
                      </span>
                      <span className="text-muted-foreground">{h.rooms} rooms</span>
                      <span className="font-medium text-foreground">{h.price}</span>
                    </div>
                    <div className="mt-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        h.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                      }`}>{h.status}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminHotels;
