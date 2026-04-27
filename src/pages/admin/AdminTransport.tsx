import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Plane, Train } from "lucide-react";

const mockTransport = [
  { id: 1, type: "Flight", name: "Air Express API", provider: "AirAPI", routes: 2400, status: "Connected" },
  { id: 2, type: "Flight", name: "SkyConnect", provider: "SkyNet", routes: 1800, status: "Connected" },
  { id: 3, type: "Train", name: "RailEurope API", provider: "RailConnect", routes: 950, status: "Connected" },
  { id: 4, type: "Train", name: "India Rail", provider: "IRCTC", routes: 3200, status: "Disconnected" },
];

const AdminTransport = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Flights & Trains</h1>
            <p className="text-muted-foreground text-sm">Manage API configurations</p>
          </div>
          <Button className="hero-gradient border-0"><Plus className="h-4 w-4 mr-2" />Add Provider</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockTransport.map((t) => (
            <Card key={t.id} className="card-shadow border-border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${t.type === "Flight" ? "bg-primary/10" : "bg-accent/10"}`}>
                      {t.type === "Flight" ? <Plane className="h-5 w-5 text-primary" /> : <Train className="h-5 w-5 text-accent" />}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground">{t.name}</h3>
                      <p className="text-sm text-muted-foreground">{t.provider} · {t.routes.toLocaleString()} routes</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    t.status === "Connected" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                  }`}>{t.status}</span>
                  <Button variant="outline" size="sm">Configure</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminTransport;
