import { motion } from "framer-motion";
import { Shield, Headphones, CreditCard, Globe } from "lucide-react";

const features = [
  { icon: Shield, title: "Secure Booking", description: "Your data is protected with bank-level encryption" },
  { icon: Headphones, title: "24/7 Support", description: "Round-the-clock assistance for all your travel needs" },
  { icon: CreditCard, title: "Easy Payments", description: "Multiple payment options including wallets & UPI" },
  { icon: Globe, title: "Best Prices", description: "Price match guarantee across all bookings" },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto w-14 h-14 rounded-2xl hero-gradient flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-1">{feat.title}</h3>
                <p className="text-sm text-muted-foreground">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
