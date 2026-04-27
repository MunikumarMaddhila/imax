import { motion } from "framer-motion";
import { Tag, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const deals = [
  {
    title: "Summer Escape Sale",
    description: "Get up to 40% off on international flights",
    code: "SUMMER40",
    expiry: "Valid till July 31",
    gradient: "from-primary to-accent",
  },
  {
    title: "Hotel Weekend Deal",
    description: "Flat 25% off on 5-star hotel bookings",
    code: "HOTEL25",
    expiry: "Limited time offer",
    gradient: "from-secondary to-destructive",
  },
  {
    title: "First Booking Bonus",
    description: "₹500 cashback on your first train booking",
    code: "FIRST500",
    expiry: "New users only",
    gradient: "from-accent to-primary",
  },
];

const DealsSection = () => {
  return (
    <section className="py-20" style={{ backgroundColor: "hsl(var(--surface-warm, var(--muted)))" }}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
              Exclusive Deals
            </h2>
            <p className="text-muted-foreground">Grab these offers before they expire</p>
          </div>
          <Button variant="ghost" className="hidden md:flex text-primary">
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl card-shadow hover:card-shadow-hover transition-shadow p-6 group cursor-pointer"
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${deal.gradient} mb-4`}>
                <Tag className="h-3.5 w-3.5 text-primary-foreground" />
                <span className="text-xs font-bold text-primary-foreground">{deal.code}</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">{deal.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{deal.description}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {deal.expiry}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DealsSection;
