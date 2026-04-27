import { useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Plane, Building2, Train, Search, CalendarIcon, MapPin, Users, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/hero-travel.jpg";

const tabs = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "hotels", label: "Hotels", icon: Building2 },
  { id: "trains", label: "Trains", icon: Train },
] as const;

type TabId = (typeof tabs)[number]["id"];

const travelerOptions = [
  { label: "1 Adult", value: "1-adult" },
  { label: "2 Adults", value: "2-adults" },
  { label: "2 Adults, 1 Child", value: "2a-1c" },
  { label: "2 Adults, 2 Children", value: "2a-2c" },
  { label: "3 Adults", value: "3-adults" },
  { label: "Family (2A + 2C + 1I)", value: "family" },
];

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<TabId>("flights");
  const [date, setDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [travelers, setTravelers] = useState("1-adult");
  const [travelersOpen, setTravelersOpen] = useState(false);

  const selectedTravelerLabel = travelerOptions.find(t => t.value === travelers)?.label ?? "1 Adult";

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroImage}
        alt="Beautiful tropical beach destination"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 container mx-auto px-4 pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">
            Explore the World,
            <br />
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Your Way
            </span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto">
            Book flights, hotels & trains at the best prices. Your next adventure starts here.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card/95 backdrop-blur-xl rounded-2xl card-shadow p-1">
            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-muted rounded-xl mb-4">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-all ${
                      activeTab === tab.id
                        ? "bg-card text-foreground card-shadow"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search form */}
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* From */}
                <div className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">From</p>
                    <input
                      type="text"
                      placeholder="City or Airport"
                      className="bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground/60 outline-none w-full"
                    />
                  </div>
                </div>

                {/* To */}
                <div className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3">
                  <MapPin className="h-5 w-5 text-secondary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">To</p>
                    <input
                      type="text"
                      placeholder="City or Airport"
                      className="bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground/60 outline-none w-full"
                    />
                  </div>
                </div>

                {/* Date Picker */}
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3 text-left w-full hover:bg-muted/80 transition-colors">
                      <CalendarIcon className="h-5 w-5 text-accent shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
                          {activeTab === "hotels" ? "Check-in" : "Departure"}
                        </p>
                        <p className={cn("text-sm font-medium truncate", date ? "text-foreground" : "text-muted-foreground/60")}>
                          {date ? format(date, "MMM dd, yyyy") : "Select date"}
                        </p>
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>

                {/* Travelers Dropdown */}
                <Popover open={travelersOpen} onOpenChange={setTravelersOpen}>
                  <PopoverTrigger asChild>
                    <button className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3 text-left w-full hover:bg-muted/80 transition-colors">
                      <Users className="h-5 w-5 text-muted-foreground shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">Travelers</p>
                        <p className="text-sm font-medium text-foreground truncate">{selectedTravelerLabel}</p>
                      </div>
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-56 p-1" align="start">
                    <div className="space-y-0.5">
                      {travelerOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => { setTravelers(opt.value); setTravelersOpen(false); }}
                          className={cn(
                            "w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                            travelers === opt.value
                              ? "bg-primary text-primary-foreground"
                              : "text-foreground hover:bg-muted"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Return date row for flights/trains */}
              {activeTab !== "hotels" && (
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3 text-left w-full hover:bg-muted/80 transition-colors">
                        <CalendarIcon className="h-5 w-5 text-accent shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">Return (optional)</p>
                          <p className={cn("text-sm font-medium truncate", returnDate ? "text-foreground" : "text-muted-foreground/60")}>
                            {returnDate ? format(returnDate, "MMM dd, yyyy") : "Add return date"}
                          </p>
                        </div>
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={returnDate}
                        onSelect={setReturnDate}
                        disabled={(d) => d < (date ?? new Date(new Date().setHours(0, 0, 0, 0)))}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              {/* Checkout date for hotels */}
              {activeTab === "hotels" && (
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3 text-left w-full hover:bg-muted/80 transition-colors">
                        <CalendarIcon className="h-5 w-5 text-accent shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">Check-out</p>
                          <p className={cn("text-sm font-medium truncate", returnDate ? "text-foreground" : "text-muted-foreground/60")}>
                            {returnDate ? format(returnDate, "MMM dd, yyyy") : "Select date"}
                          </p>
                        </div>
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={returnDate}
                        onSelect={setReturnDate}
                        disabled={(d) => d < (date ?? new Date(new Date().setHours(0, 0, 0, 0)))}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              <Button className="w-full mt-4 hero-gradient border-0 h-12 text-base font-semibold rounded-xl">
                <Search className="h-5 w-5 mr-2" />
                Search {tabs.find(t => t.id === activeTab)?.label}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
