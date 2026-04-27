import { motion } from "framer-motion";
import destSantorini from "@/assets/dest-santorini.jpg";
import destTokyo from "@/assets/dest-tokyo.jpg";
import destBali from "@/assets/dest-bali.jpg";
import destParis from "@/assets/dest-paris.jpg";

const destinations = [
  { name: "Santorini", country: "Greece", price: "From Rs.49999/-", image: destSantorini },
  { name: "Tokyo", country: "Japan", price: "From Rs.79999/-", image: destTokyo },
  { name: "Bali", country: "Indonesia", price: "From Rs.39999/-", image: destBali },
  { name: "Paris", country: "France", price: "From Rs.54999/-", image: destParis },
];

const DestinationsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
            Popular Destinations
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Handpicked destinations loved by millions of travelers worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <img
                src={dest.image}
                alt={`${dest.name}, ${dest.country}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                width={640}
                height={800}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="font-heading font-bold text-lg md:text-xl text-primary-foreground">{dest.name}</h3>
                <p className="text-primary-foreground/70 text-sm">{dest.country}</p>
                <p className="text-secondary font-semibold text-sm mt-1">{dest.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
