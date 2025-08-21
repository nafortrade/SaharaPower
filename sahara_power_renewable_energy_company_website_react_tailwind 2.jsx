import React from "react";
import { motion } from "framer-motion";
import {
  Sun,
  Wind,
  Leaf,
  Battery,
  PanelLeft,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  ExternalLink,
  Factory,
  ShieldCheck,
  Wrench,
  Users,
  LineChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Utility
const Section = ({ id, className = "", children }) => (
  <section id={id} className={`w-full py-20 ${className}`}>{children}</section>
);

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-7xl px-6 ${className}`}>{children}</div>
);

const Stat = ({ label, value }) => (
  <div className="rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur p-6 shadow-sm border border-black/5">
    <div className="text-3xl font-semibold tracking-tight">{value}</div>
    <div className="mt-1 text-sm text-muted-foreground">{label}</div>
  </div>
);

const growthData = [
  { year: "2021", mw: 20 },
  { year: "2022", mw: 45 },
  { year: "2023", mw: 90 },
  { year: "2024", mw: 160 },
  { year: "2025", mw: 250 },
];

export default function SaharaPowerSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-white text-neutral-900 dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-950">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur dark:bg-neutral-950/70">
        <Container className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <PanelLeft className="h-6 w-6" />
            <span className="font-semibold">SaharaPower</span>
          </a>
          <nav className="hidden gap-6 md:flex text-sm">
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#solutions" className="hover:opacity-80">Solutions</a>
            <a href="#projects" className="hover:opacity-80">Projects</a>
            <a href="#impact" className="hover:opacity-80">Impact</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-2xl">
              <a href="#contact">Get a Quote</a>
            </Button>
          </div>
        </Container>
      </header>

      {/* HERO */}
      <Section id="home" className="relative overflow-hidden pb-28 pt-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,230,138,0.35),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(34,197,94,0.25),transparent_55%)]" />
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-xs backdrop-blur dark:bg-white/5">
                <ShieldCheck className="h-4 w-4" />
                Utility‑scale & distributed renewables across Libya
              </div>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                Powering Libya’s future with sun, wind, and storage
              </h1>
              <p className="text-base text-muted-foreground md:text-lg">
                SaharaPower designs, finances, builds, and operates renewable energy projects—from desert solar farms to resilient microgrids for cities and industry.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button className="rounded-2xl" asChild>
                  <a href="#solutions" className="flex items-center gap-2">
                    Explore Solutions <ChevronRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="rounded-2xl" asChild>
                  <a href="#projects" className="flex items-center gap-2">
                    View Projects <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat label="Operational capacity" value="250+ MW" />
                <Stat label="CO₂ avoided" value="> 380k t/yr" />
                <Stat label="Uptime" value="> 99.5%" />
                <Stat label="Sites across Libya" value="35+" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <Card className="rounded-3xl border-black/5 bg-white/80 backdrop-blur dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <LineChart className="h-5 w-5" /> Capacity growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={growthData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.6} />
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="mw" stroke="#16a34a" fillOpacity={1} fill="url(#grad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Commissioned + contracted portfolio capacity (MW), indicative.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* ABOUT */}
      <Section id="about" className="bg-gradient-to-b from-white to-emerald-50/40 dark:from-neutral-950 dark:to-neutral-900/60">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">About SaharaPower</h2>
              <p className="text-muted-foreground">
                Founded in Tripoli, SaharaPower is a Libyan renewable energy company focused on solar PV, onshore wind, and battery energy storage systems. We deliver EPC and long‑term O&M services for utilities, industry, and communities—designed for the Sahara climate.
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: <Factory className="h-5 w-5" />, title: "Bankable EPC", text: "Tier‑1 equipment, utility QA/QC" },
                  { icon: <Wrench className="h-5 w-5" />, title: "O&M Excellence", text: "Predictive maintenance, 24/7 NOC" },
                  { icon: <ShieldCheck className="h-5 w-5" />, title: "HSE First", text: "ISO‑aligned safety culture" },
                  { icon: <Users className="h-5 w-5" />, title: "Local Talent", text: "Libyan engineers & partners" },
                ].map((f, i) => (
                  <li key={i} className="rounded-2xl border border-black/5 bg-white/70 p-4 backdrop-blur dark:bg-white/5">
                    <div className="flex items-center gap-3">
                      {f.icon}
                      <div>
                        <div className="font-medium">{f.title}</div>
                        <div className="text-sm text-muted-foreground">{f.text}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="rounded-3xl border-black/5 bg-white/80 backdrop-blur dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base"><Sun className="h-5 w-5" /> Solar PV</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Fixed‑tilt & single‑axis tracker plants optimized for high irradiance and dust conditions.
                </CardContent>
              </Card>
              <Card className="rounded-3xl border-black/5 bg-white/80 backdrop-blur dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base"><Wind className="h-5 w-5" /> Onshore Wind</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Bankable wind projects with grid services and curtailment‑aware control strategies.
                </CardContent>
              </Card>
              <Card className="rounded-3xl border-black/5 bg-white/80 backdrop-blur dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base"><Battery className="h-5 w-5" /> Battery Storage</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  LFP utility‑scale BESS for firm, dispatchable renewables and microgrid resiliency.
                </CardContent>
              </Card>
              <Card className="rounded-3xl border-black/5 bg-white/80 backdrop-blur dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base"><Leaf className="h-5 w-5" /> Hybrid Microgrids</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Solar‑wind‑storage hybrids for remote sites and critical loads, diesel offset up to 80%.
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* SOLUTIONS */}
      <Section id="solutions">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Solutions</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Sun className="h-6 w-6" />, title: "Utility Solar EPC",
                items: ["Feasibility & yield", "Design & procurement", "Construction & commissioning", "Grid interconnection"],
              },
              {
                icon: <Wind className="h-6 w-6" />, title: "Wind Development",
                items: ["Resource & micrositing", "Permitting", "TSA/BoP", "Owner’s engineering"],
              },
              {
                icon: <Battery className="h-6 w-6" />, title: "Storage & Microgrids",
                items: ["Sizing & EMS", "Hybrid controls", "BESS integration", "Black‑start & islanding"],
              },
            ].map((s, i) => (
              <Card key={i} className="rounded-3xl border-black/5 bg-white/80 backdrop-blur transition hover:shadow-lg dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">{s.icon} {s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {s.items.map((li, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <ChevronRight className="mt-0.5 h-4 w-4 flex-none" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" className="bg-gradient-to-b from-emerald-50/50 to-white dark:from-neutral-900/60 dark:to-neutral-950">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Featured Projects</h2>
            <Button variant="outline" className="rounded-2xl" asChild>
              <a href="#contact">Partner with us</a>
            </Button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Ghadames Solar Park",
                meta: "100 MWp • Single‑axis tracker",
                desc: "Utility‑scale PV with grid‑forming inverters and advanced soiling mitigation.",
              },
              {
                name: "Misrata Wind Farm",
                meta: "80 MW • 4 MW class turbines",
                desc: "Onshore wind with reactive power support and curtailment‑aware dispatch.",
              },
              {
                name: "Sabha Microgrid",
                meta: "10 MW solar + 20 MWh BESS",
                desc: "Islandable hybrid system for critical municipal services and industry.",
              },
            ].map((p, i) => (
              <Card key={i} className="group rounded-3xl border-black/5 bg-white/80 backdrop-blur transition hover:shadow-lg dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="text-lg">{p.name}</CardTitle>
                  <div className="text-sm text-muted-foreground">{p.meta}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* IMPACT */}
      <Section id="impact">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Climate & Economic Impact</h2>
              <p className="mt-4 text-muted-foreground">
                Our projects reduce emissions, stabilize the grid, and create skilled jobs across Libya. We prioritize local supply chains and training to build long‑term capacity.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "> 380,000 tCO₂e avoided annually",
                  "+1,200 direct & indirect jobs",
                  "Desert‑ready designs for harsh conditions",
                  "Grid services: inertia, VAR, black‑start",
                ].map((t, i) => (
                  <li key={i} className="rounded-2xl border border-black/5 bg-white/70 p-4 text-sm backdrop-blur dark:bg-white/5">{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <Card className="rounded-3xl border-black/5 bg-white/80 backdrop-blur dark:bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base"><Leaf className="h-5 w-5" /> Portfolio growth (MW)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={growthData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.6} />
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="mw" stroke="#0284c7" fillOpacity={1} fill="url(#grad2)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* CONTACT */}
      <Section id="contact" className="bg-gradient-to-b from-white to-amber-50/50 dark:from-neutral-950 dark:to-neutral-900/60">
        <Container>
          <div className="grid gap-8 md:grid-cols-5">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Let’s build together</h2>
              <p className="mt-4 text-muted-foreground">
                Tell us about your project. We’ll respond with a tailored proposal for your site conditions and grid needs.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +218 ••• •• ••••</div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@saharapower.ly</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Tripoli, Libya</div>
              </div>
            </div>
            <Card className="md:col-span-3 rounded-3xl border-black/5 bg-white/80 backdrop-blur dark:bg-white/5">
              <CardHeader>
                <CardTitle>Request a proposal</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4">
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input placeholder="Your name" required />
                    <Input type="email" placeholder="Work email" required />
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input placeholder="Company" />
                    <Input placeholder="Phone" />
                  </div>
                  <Input placeholder="Project location (e.g., Misrata)" />
                  <Textarea placeholder="Tell us about your goals, timeline, and available land/roof area…" rows={5} />
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-sm text-muted-foreground flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4" />
                      I agree to the privacy policy.
                    </label>
                    <Button className="rounded-2xl">Send Request</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </Container>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-black/5 py-10">
        <Container className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <PanelLeft className="h-5 w-5" />
              <span className="font-semibold">SaharaPower</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Reliable, clean energy for Libya’s homes, businesses, and industry.
            </p>
          </div>
          <div>
            <div className="font-medium">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#impact">Impact</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="font-medium">Solutions</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Solar EPC</li>
              <li>Wind Development</li>
              <li>BESS & Microgrids</li>
              <li>O&M Services</li>
            </ul>
          </div>
          <div>
            <div className="font-medium">Legal</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>HSE Policy</li>
            </ul>
          </div>
        </Container>
        <Container>
          <div className="mt-8 text-xs text-muted-foreground">© {new Date().getFullYear()} SaharaPower. All rights reserved.</div>
        </Container>
      </footer>
    </div>
  );
}
