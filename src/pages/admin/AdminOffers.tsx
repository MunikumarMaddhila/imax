import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Tag, MoreHorizontal, Clock, Percent, DollarSign } from "lucide-react";

const mockOffers = [
  { id: 1, code: "SUMMER40", title: "Summer Escape Sale", discount: "40%", type: "Percentage", usageLimit: 500, used: 312, expiry: "Jul 31, 2026", status: "Active" },
  { id: 2, code: "HOTEL25", title: "Hotel Weekend Deal", discount: "25%", type: "Percentage", usageLimit: 1000, used: 567, expiry: "Jun 30, 2026", status: "Active" },
  { id: 3, code: "FIRST500", title: "First Booking Bonus", discount: "$500", type: "Flat", usageLimit: 200, used: 200, expiry: "May 15, 2026", status: "Expired" },
  { id: 4, code: "FLY20", title: "Fly More Save More", discount: "20%", type: "Percentage", usageLimit: 300, used: 89, expiry: "Aug 15, 2026", status: "Active" },
];

const AdminOffers = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Offers & Coupons</h1>
            <p className="text-muted-foreground text-sm">Manage promotional offers</p>
          </div>
          <Button className="hero-gradient border-0"><Plus className="h-4 w-4 mr-2" />Create Offer</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockOffers.map((o) => (
            <Card key={o.id} className="card-shadow border-border hover:card-shadow-hover transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <Tag className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground">{o.title}</h3>
                      <p className="text-xs font-mono text-primary font-semibold">{o.code}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm mb-4">
                  <div>
                    <p className="text-muted-foreground text-xs">Discount</p>
                    <p className="font-semibold text-foreground flex items-center gap-1">
                      {o.type === "Percentage" ? <Percent className="h-3 w-3" /> : <DollarSign className="h-3 w-3" />}
                      {o.discount}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Usage</p>
                    <p className="font-semibold text-foreground">{o.used}/{o.usageLimit}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Expiry</p>
                    <p className="font-semibold text-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{o.expiry}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    o.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                  }`}>{o.status}</span>
                  <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${(o.used / o.usageLimit) * 100}%` }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminOffers;
