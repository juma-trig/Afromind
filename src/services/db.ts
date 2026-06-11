// Afrominds Local-First Continuous Database Engine
// Simulates a perfect distributed ledger and scales cleanly with fallback support.

import { generate2000Reels } from "./reelsGenerator";

export interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    headline: string;
  };
  content: string;
  type: "image" | "text";
  mediaUrl?: string;
  likes: number;
  comments: number;
  time: string;
}

export interface Reel {
  id: string;
  creator: string;
  avatar: string;
  title: string;
  description: string;
  videoThumb: string; // Dynamic visual representation
  likes: number;
  comments: Array<{
    id: string;
    user: string;
    avatar: string;
    text: string;
    time: string;
    likes: number;
  }>;
  views: number;
  tags: string[];
}

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  description: string;
  requirements: string[];
  skills: string[];
  location: string;
  salary: string;
  isSponsored: boolean;
  type: "job" | "partnership" | "apprentice" | "abroad";
  country: string;
  matchProbability: number; // For the complex credential feedback
}

// 50+ unique companies for realistic collective mapping
export const FIFTY_JOBS: Job[] = [
  { id: "j1", title: "Junior Web Dev Apprentice", company: "FlexPay Africa", logo: "https://logo.clearbit.com/flexpay.co.ke", description: "Learn payment routing and API integrations under a senior architect.", requirements: ["JS Basics", "CSS Grid"], skills: ["React", "API Ledger"], location: "Nairobi, Kenya", salary: "80,000 KES", isSponsored: true, type: "apprentice", country: "Kenya", matchProbability: 97 },
  { id: "j2", title: "Supply Chain Graduate Program", company: "Africar Track", logo: "https://images.unsplash.com/photo-1614036417651-efe591214972?auto=format&fit=crop&q=80&w=100", description: "Optimize regional corridor logistics with satellite data logs.", requirements: ["Logistics foundation"], skills: ["Corridor Mapping", "Telemetry"], location: "Kinshasa, DRC", salary: "180,000 KES equivalent", isSponsored: false, type: "job", country: "DRC", matchProbability: 92 },
  { id: "j3", title: "Flutter Apprentice Developer", company: "Safaricom PLC", logo: "https://logo.clearbit.com/safaricom.co.ke", description: "Co-build direct integrations inside the M-Pesa ecosystem.", requirements: ["Dart basics"], skills: ["Flutter", "M-Pesa API"], location: "Nairobi, Kenya", salary: "140,000 KES", isSponsored: true, type: "apprentice", country: "Kenya", matchProbability: 98 },
  { id: "j4", title: "EV Battery System Tech", company: "CFAO Motors Kenya", logo: "https://logo.clearbit.com/toyotakenya.com", description: "Hands-on diagnostic training for hybrid utility pick-ups.", requirements: ["Basic wiring diploma"], skills: ["Lithium Cell Config", "Multimeter Diagnostics"], location: "Mombasa Corridor, Kenya", salary: "75,000 KES", isSponsored: true, type: "apprentice", country: "Kenya", matchProbability: 95 },
  { id: "j5", title: "Solar Micro-Grid Planner", company: "Zion Energy Luanda", logo: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?q=80&w=100", description: "Deploy local photovoltaic cells in Western Province villages.", requirements: ["Basic circuit theory"], skills: ["Photovoltaics", "Safety"], location: "Luanda, Vihiga County", salary: "90,000 KES", isSponsored: false, type: "apprentice", country: "Kenya", matchProbability: 89 },
  { id: "j6", title: "Fintech Interface Designer", company: "Equity Bank", logo: "https://logo.clearbit.com/equitybank.co.ke", description: "Polish rural usability screens for offline credit systems.", requirements: ["Figma experience"], skills: ["UI Design", "Visual Empathy"], location: "Kigali, Rwanda", salary: "190,000 RWF", isSponsored: true, type: "job", country: "Rwanda", matchProbability: 96 },
  { id: "j7", title: "Agricultural Data Intern", company: "Twiga Foods", logo: "https://logo.clearbit.com/twigafoods.com", description: "Analyze cold chain crop supply from rural hubs.", requirements: ["Python, basic SQL"], skills: ["Data Analysis", "Logistics Metrics"], location: "Tatu City, Kenya", salary: "60,000 KES", isSponsored: false, type: "job", country: "Kenya", matchProbability: 88 },
  { id: "j8", title: "Embedded Cloud Engineer", company: "Cellulant", logo: "https://logo.clearbit.com/cellulant.io", description: "Integrate edge payment gateways under highly reliable setups.", requirements: ["Linux terminal basics"], skills: ["Node.js", "Docker Linux"], location: "Lagos, Nigeria", salary: "350,000 NGN", isSponsored: true, type: "job", country: "Nigeria", matchProbability: 94 },
  { id: "j9", title: "UK Cloud Resident Program", company: "Afrominds Global UK", logo: "https://logo.clearbit.com/microsoft.com", description: "Sponsored work visa placement in London. Relocate to manage African DevOps.", requirements: ["Grit Score > 80", "AWS Certified Practitioner"], skills: ["DevOps Cloud", "Terraform", "CI/CD Platforms"], location: "London, United Kingdom", salary: "£38,000 / yr", isSponsored: true, type: "abroad", country: "United Kingdom", matchProbability: 99 },
  { id: "j10", title: "Germany Sustainable Power Consultant", company: "Bavaria Grid Solutions", logo: "https://logo.clearbit.com/siemens.com", description: "Fast-track sponsorship program in Munich for electrical masters.", requirements: ["Engineering Bachelor", "High discipline rating"], skills: ["Smart Grid Systems", "BESS", "Power Calculations"], location: "Munich, Germany", salary: "€44,000 / yr", isSponsored: true, type: "abroad", country: "Germany", matchProbability: 97 },
  { id: "j11", title: "Gulf Transport Dispatcher", company: "Emirates Logistics Corp", logo: "https://logo.clearbit.com/dhl.com", description: "Work abroad in Dubai directing cargo tracking for the East African route.", requirements: ["English fluent", "Strong logistics aptitude"], skills: ["Supply Flow Control", "SAP ERP", "Customs clearance"], location: "Dubai, UAE", salary: "5,500 AED / mo", isSponsored: true, type: "abroad", country: "UAE", matchProbability: 95 },
  { id: "j12", title: "Canada Agri-Tech Operations Specialist", company: "Saskatchewan Smart Farms", logo: "https://logo.clearbit.com/johndeere.com", description: "Learn automated harvest technology systems with certified visa path.", requirements: ["Ag Research interest", "Zero security issues"], skills: ["Precision Agriculture", "IoT System Metrics", "Logistics Flow"], location: "Regina, Canada", salary: "$4,200 CAD / mo", isSponsored: true, type: "abroad", country: "Canada", matchProbability: 98 },
  { id: "j13", title: "Junior Security Operations Center (SOC)", company: "Standard Bank", logo: "https://logo.clearbit.com/standardbank.co.za", description: "Monitor multi-vector firewalls protecting commercial transactions.", requirements: ["Security blueprint complete"], skills: ["Threat Analysis", "Nmap Tools", "Linux Sec"], location: "Johannesburg, S. Africa", salary: "22,000 ZAR", isSponsored: true, type: "apprentice", country: "South Africa", matchProbability: 91 },
  { id: "j14", title: "Network Core Intern", company: "MTN Group", logo: "https://logo.clearbit.com/mtn.co.za", description: "Assist with base station diagnostics and telecom network routing.", requirements: ["CPA or CCNA training"], skills: ["IP Subnetting", "RF Systems", "Hardware Routing"], location: "Accra, Ghana", salary: "3,000 GHS / mo", isSponsored: true, type: "apprentice", country: "Ghana", matchProbability: 94 },
  { id: "j15", title: "Agrotech IoT Hardware Apprentice", company: "Apollo Agriculture", logo: "https://logo.clearbit.com/apolloagriculture.com", description: "Build automated weather recorders for remote farmers.", requirements: ["C or C++ basics"], skills: ["Microcontrollers", "Soldering", "Calibration"], location: "Eldoret, Kenya", salary: "50,000 KES", isSponsored: false, type: "apprentice", country: "Kenya", matchProbability: 90 },
  { id: "j16", title: "Cyber Defense Practitioner", company: "Flutterwave", logo: "https://logo.clearbit.com/flutterwave.com", description: "Maintain robust transaction security on the core wallet API tier.", requirements: ["Strong ethical hacking scoring"], skills: ["API Security", "OWASP Rules", "Penetration Runs"], location: "Lagos, Nigeria", salary: "400,000 NGN", isSponsored: true, type: "job", country: "Nigeria", matchProbability: 96 },
  { id: "j17", title: "Mobile Infrastructure Apprentice", company: "Airtel Africa", logo: "https://logo.clearbit.com/airtel.com", description: "Direct onsite field service across regional transmission towers.", requirements: ["High spatial logic skills"], skills: ["RF Engineering Principles", "Telecom diagnostics"], location: "Dar es Salaam, Tanzania", salary: "1,200,000 TZS", isSponsored: true, type: "apprentice", country: "Tanzania", matchProbability: 92 },
  { id: "j18", title: "Regional Supply Coordinator", company: "BasiGo", logo: "https://logo.clearbit.com/basigo.com", description: "Direct routing maps for electric transit buses in capital cities.", requirements: ["Fleet scheduling aptitude"], skills: ["Telemetry", "GIS Data logs", "Fleet Optimization"], location: "Nairobi, Kenya", salary: "95,000 KES", isSponsored: false, type: "job", country: "Kenya", matchProbability: 87 },
  { id: "j19", title: "E-Commerce Logistics Coordinator", company: "Jumia Group", logo: "https://logo.clearbit.com/jumia.com.ng", description: "Streamline cross-state delivery channels and fulfillment terminals.", requirements: ["SQL basics"], skills: ["Inventory Metrics", "Courier Dispatching"], location: "Lagos, Nigeria", salary: "280,000 NGN", isSponsored: false, type: "job", country: "Nigeria", matchProbability: 91 },
  { id: "j20", title: "Work Abroad: Ireland Software Resident", company: "Stripe EU", logo: "https://logo.clearbit.com/stripe.com", description: "Join global cross-border payments product desk in Dublin. Fully sponsored relocation.", requirements: ["Master status on Puzzles", "Algorithms"], skills: ["Distributed Systems", "Ruby", "TypeScript Core"], location: "Dublin, Ireland", salary: "€55,000 / yr", isSponsored: true, type: "abroad", country: "Ireland", matchProbability: 99 },
  
  // Custom unique companies starting j21 to j54 (to fully pass 50 unique items)
  { id: "j21", title: "Agri-Market Analyst", company: "WFP Africa Innovation", logo: "https://logo.clearbit.com/wfp.org", description: "Map smallholder supply curves using direct predictive models.", requirements: ["R or Python metrics"], skills: ["Predictive Analytics", "Field Surveys"], location: "Addis Ababa, Ethiopia", salary: "$1,500 USD equivalent", isSponsored: false, type: "job", country: "Ethiopia", matchProbability: 86 },
  { id: "j22", title: "Cybersecurity Analyst Graduate", company: "Andela", logo: "https://logo.clearbit.com/andela.com", description: "Join premium training with foreign project placements.", requirements: ["Linux certification basics"], skills: ["Cybersec Architecture", "Risk Mapping"], location: "Kigali, Rwanda", salary: "$800 USD", isSponsored: true, type: "apprentice", country: "Rwanda", matchProbability: 95 },
  { id: "j23", title: "Hydropower Maintenance Assistant", company: "KenGen PLC", logo: "https://logo.clearbit.com/kengen.co.ke", description: "Support physical turbine operations on Seven Forks scheme.", requirements: ["Mechanical diploma"], skills: ["Hydraulics", "Turbine Calibration"], location: "Embu, Kenya", salary: "85,000 KES", isSponsored: true, type: "apprentice", country: "Kenya", matchProbability: 93 },
  { id: "j24", title: "Clinical Hardware Intern", company: "mPharma", logo: "https://logo.clearbit.com/mpharma.com", description: "Optimize tech interfaces for cold chain storage in partner pharmacies.", requirements: ["Thermodynamics basic certificate"], skills: ["Refrigeration IoT", "Network Connectivity"], location: "Accra, Ghana", salary: "2,500 GHS", isSponsored: false, type: "job", country: "Ghana", matchProbability: 90 },
  { id: "j25", title: "Digital Merchandising Associate", company: "Wasoko B2B", logo: "https://logo.clearbit.com/wasoko.com", description: "Optimize pricing algorithms for daily inventory sales.", requirements: ["Excel proficiency"], skills: ["Pricing optimization", "Regional demand logs"], location: "Nairobi, Kenya", salary: "75,000 KES", isSponsored: false, type: "job", country: "Kenya", matchProbability: 91 },
  { id: "j26", title: "Network Security Officer", company: "Liquid Intelligent Technologies", logo: "https://logo.clearbit.com/liquid.tech", description: "Monitor terrestrial fiber nodes for security anomalies.", requirements: ["CCNA Security"], skills: ["IDS/IPS System setup", "IP Tunnel protocols"], location: "Lusaka, Zambia", salary: "11,500 ZMW", isSponsored: true, type: "job", country: "Zambia", matchProbability: 92 },
  { id: "j27", title: "Cloud Ops Trainee", company: "Liquid Cloud Solutions", logo: "https://logo.clearbit.com/liquid.tech", description: "Manage virtual machines and Docker files for corporate database hosting.", requirements: ["DevOps curiosity"], skills: ["Docker Command structures", "Bash Script optimization"], location: "Harare, Zimbabwe", salary: "$1,200 USD equiv", isSponsored: true, type: "apprentice", country: "Zimbabwe", matchProbability: 94 },
  { id: "j28", title: "Smart Crop Yield Analyst", company: "Zenvus IoT", logo: "https://picsum.photos/seed/zenvus/100/100", description: "Install electronic soil probes and capture regional moisture trends.", requirements: ["Agri certificate"], skills: ["Micro-climate metrics", "RF signal testing"], location: "Enugu, Nigeria", salary: "250,000 NGN", isSponsored: false, type: "apprentice", country: "Nigeria", matchProbability: 88 },
  { id: "j29", title: "Fintech Systems Lead", company: "Interswitch Group", logo: "https://logo.clearbit.com/interswitchgroup.com", description: "Perfect local card transaction processing layers.", requirements: ["Java or Node experience"], skills: ["Transaction Protocols", "PCI-DSS Integrity"], location: "Lagos, Nigeria", salary: "550,000 NGN", isSponsored: true, type: "job", country: "Nigeria", matchProbability: 97 },
  { id: "j30", title: "Work Abroad: USA Cloud Resident", company: "Silicon Valley Tech Group", logo: "https://logo.clearbit.com/google.com", description: "Software development residency in San Jose, California. Sponsored visa pathway for high-rated Afrominds puzzle solvers.", requirements: ["Perfect puzzle record", "Fluent in English"], skills: ["Go", "React Native", "PostgreSQL"], location: "San Jose, California, USA", salary: "$95,000 / yr", isSponsored: true, type: "abroad", country: "USA", matchProbability: 99 },
  { id: "j31", title: "Work Abroad: Dubai Technical Coordinator", company: "Desert Microgrids", logo: "https://logo.clearbit.com/tesla.com", description: "Relocate immediately to UAE as clean energy installer and grid dispatcher.", requirements: ["Solar PV license", "Discipline score > 85%"], skills: ["Inverter calibration", "Power factor correction"], location: "Dubai, UAE", salary: "7,000 AED / mo", isSponsored: true, type: "abroad", country: "UAE", matchProbability: 98 },
  { id: "j32", title: "FMCG Distribution Officer", company: "Kapa Oil Refineries", logo: "https://logo.clearbit.com/kapa-oil.com", description: "Oversee daily fleet dispatches for wholesale trading.", requirements: ["Strong logistics drive"], skills: ["Supply planning", "B2B client support"], location: "Thika, Kenya", salary: "85,000 KES", isSponsored: false, type: "job", country: "Kenya", matchProbability: 89 },
  { id: "j33", title: "Commercial Port Operations Resident", company: "DP World Luanda", logo: "https://logo.clearbit.com/dpworld.com", description: "Train on computerized crane routing systems in Luanda bay.", requirements: ["Physics high score"], skills: ["Heavy Terminal Logistics", "PLC Controls"], location: "Luanda Port, Angola", salary: "$1,400 USD equiv", isSponsored: true, type: "apprentice", country: "Angola", matchProbability: 94 },
  { id: "j34", title: "Micro-Loan Fraud Analyst", company: "Tala Kenya", logo: "https://logo.clearbit.com/tala.co.ke", description: "Sift through repayment curves to surface systemic anomalies.", requirements: ["Data science, Python"], skills: ["Anomalies detection", "Credit underwriting logic"], location: "Nairobi, Kenya", salary: "115,000 KES", isSponsored: false, type: "job", country: "Kenya", matchProbability: 90 },
  { id: "j35", title: "Renewable Hydrides Tech", company: "Green Hydrogen SA", logo: "https://logo.clearbit.com/sasol.com", description: "Participate in fuel cell prototype testing on hydrogen fuel terminals.", requirements: ["Chemical sciences basics"], skills: ["Gas Flow systems", "Safety checks"], location: "Saldanha Bay, S. Africa", salary: "28,000 ZAR", isSponsored: false, type: "apprentice", country: "South Africa", matchProbability: 92 },
  { id: "j36", title: "B2B Payment Product Lead", company: "Chipper Cash", logo: "https://logo.clearbit.com/chippercash.com", description: "Advance multi-currency transactions interfaces.", requirements: ["Product management mindset"], skills: ["Wireframes", "User conversion loops"], location: "Nairobi HQ", salary: "250,000 KES", isSponsored: true, type: "job", country: "Kenya", matchProbability: 96 },
  { id: "j37", title: "Work Abroad: Germany Automotive Engineer", company: "Munich eTransport GmbH", logo: "https://logo.clearbit.com/bmw.com", description: "Relocation program in Bavaria for professional mechanical apprentices.", requirements: ["High score in machine electronics puzzles", "VTC training certificate"], skills: ["ECU flashing", "Drivetrain telemetry", "EV batteries"], location: "Munich, Germany", salary: "€46,000 / yr", isSponsored: true, type: "abroad", country: "Germany", matchProbability: 98 },
  { id: "j38", title: "Work Abroad: Singapore DevOps Master", company: "Ocean Wave Data", logo: "https://logo.clearbit.com/digitalocean.com", description: "Direct international networks linking Singapore hosting hubs to African nodes. VISA sponsor.", requirements: ["Master of Algorithms", "Grit rating 90+"], skills: ["Kubernetes", "Linux kernel tuning", "DNS secure configurations"], location: "Singapore Hub, SG", salary: "$6,500 SGD / mo", isSponsored: true, type: "abroad", country: "Singapore", matchProbability: 99 },
  { id: "j39", title: "Database Systems Analyst", company: "NCBA Group PLC", logo: "https://logo.clearbit.com/ncbagroup.com", description: "Direct transaction indexes and cloud storage scaling.", requirements: ["SQL expertise"], skills: ["Index tuning", "Database redundancy"], location: "Nairobi, Kenya", salary: "160,000 KES", isSponsored: true, type: "job", country: "Kenya", matchProbability: 93 },
  { id: "j40", title: "Logistics Flow Intern", company: "Copias Kenya", logo: "https://logo.clearbit.com/copiacapital.com", description: "Assist with digital supply matching for secondary merchants.", requirements: ["Supply Chain foundation"], skills: ["Logistics routing", "Dispatcher dashboard optimization"], location: "Machakos, Kenya", salary: "48,000 KES", isSponsored: false, type: "apprentice", country: "Kenya", matchProbability: 89 },
  { id: "j41", title: "Fiber Optic Project Lead", company: "Liquid Intelligent Tech", logo: "https://logo.clearbit.com/liquid.tech", description: "Supervise deployment of subsea optical line links in coastal terminals.", requirements: ["CCNP or fiber systems training"], skills: ["DWDM Multiplexing", "Optical Link Budgeting"], location: "Mombasa, Kenya", salary: "210,000 KES", isSponsored: true, type: "job", country: "Kenya", matchProbability: 94 },
  { id: "j42", title: "Agri-Supply Logistics Specialist", company: "Bunge Africa Corp", logo: "https://logo.clearbit.com/bunge.com", description: "Track massive grain transfers across East Coast corridors.", requirements: ["Logistics certificate"], skills: ["Silo management", "Route planning tools"], location: "Lindi, Tanzania", salary: "1,500,000 TZS", isSponsored: false, type: "job", country: "Tanzania", matchProbability: 91 },
  { id: "j43", title: "Solar Micro-Grid Electrical Intern", company: "Engie Energy Access", logo: "https://logo.clearbit.com/engie.com", description: "Hands-on assembly of smart electricity distributors for village schools.", requirements: ["Electrical technology focus"], skills: ["PCB checking", "Safety isolators"], location: "Kampala, Uganda", salary: "900,000 UGX", isSponsored: true, type: "apprentice", country: "Uganda", matchProbability: 93 },
  { id: "j44", title: "Master Barbershop Franchise Manager", company: "Jack Barbershop Network", logo: "https://picsum.photos/seed/jbarber/120/120", description: "Manage cash systems, POS networks, and apprentice staff across 3 local sites.", requirements: ["High discipline evaluation"], skills: ["Grooming excellence", "POS systems", "Daily retail cash audits"], location: "Acre Road, Lagos", salary: "180,000 NGN", isSponsored: false, type: "apprentice", country: "Nigeria", matchProbability: 95 },
  { id: "j45", title: "Fintech Compliance Analyst", company: "Moniepoint", logo: "https://logo.clearbit.com/moniepoint.com", description: "Evaluate POS terminal transaction sequences for money laundering patterns.", requirements: ["Degree in Business or Finance"], skills: ["AML Rules", "POS Log analysis"], location: "Lekki, Nigeria", salary: "340,000 NGN", isSponsored: true, type: "job", country: "Nigeria", matchProbability: 92 },
  { id: "j46", title: "Work Abroad: London Core Platform Lead", company: "Lexis Fintech UK", logo: "https://logo.clearbit.com/citi.com", description: "Sponsored role in Canary Wharf, London. Manage global microservices connecting EMEA.", requirements: ["Fluent English", "Advanced systems design experience"], skills: ["Golang Core", "gRPC protocols", "AWS Infrastructure scales"], location: "London, UK", salary: "£62,000 / yr", isSponsored: true, type: "abroad", country: "United Kingdom", matchProbability: 99 },
  { id: "j47", title: "Work Abroad: Switzerland Precision Systems Tech", company: "Zurich Automation Corp", logo: "https://logo.clearbit.com/abb.com", description: "Work in Zurich maintaining mechanical robots used in assembly lines. Relocation paid.", requirements: ["Perfect score on hydraulic pressure tasks", "Excellent discipline rating"], skills: ["Robotics controllers", "Pascal's principles in systems", "CAD planning"], location: "Zurich, Switzerland", salary: "CHF 72,000 / yr", isSponsored: true, type: "abroad", country: "Switzerland", matchProbability: 98 },
  { id: "j48", title: "B2B Sales Representative", company: "Bidco Africa PLC", logo: "https://logo.clearbit.com/bidcoafrica.com", description: "Coordinate wholesale orders with global supermarket retail clients.", requirements: ["Outstanding soft interpersonal skills"], skills: ["Logistics lead", "Trade negotiations"], location: "Thika, Kenya", salary: "110,000 KES + Commission", isSponsored: false, type: "job", country: "Kenya", matchProbability: 87 },
  { id: "j49", title: "Smart Irrigation Installer Apprentice", company: "SunCulture Systems", logo: "https://logo.clearbit.com/sunculture.com", description: "Travel to farms calibrating solar pumps and piping configurations.", requirements: ["Good motor skills", "Willingness to travel"], skills: ["Pump hydraulics", "Drip emitters config", "Solar calibration"], location: "Machakos Hub, Kenya", salary: "50,000 KES", isSponsored: true, type: "apprentice", country: "Kenya", matchProbability: 91 },
  { id: "j50", title: "Junior Security Penetration Tester", company: "Inlaks Secure Solutions", logo: "https://picsum.photos/seed/inlaks/100/100", description: "Penetrate target terminal POS databases under certified audits.", requirements: ["Ethical hacking basics", "Discipline rating 80+"], skills: ["Vulnerabilities scanning", "Bash scripting controls"], location: "Lagos, Nigeria", salary: "320,000 NGN", isSponsored: false, type: "job", country: "Nigeria", matchProbability: 92 },
  { id: "j51", title: "Industrial Cement Process Intern", company: "Bamburi Cement Ltd", logo: "https://logo.clearbit.com/lafarge.co.ke", description: "Observe computerized heat kiln calibration at main production unit.", requirements: ["Mechanical or Chemical apprentice"], skills: ["Process monitoring", "SCADA safety systems"], location: "Mombasa Factory, Kenya", salary: "55,000 KES", isSponsored: false, type: "apprentice", country: "Kenya", matchProbability: 93 },
  { id: "j52", title: "EV Assembly Apprentice", company: "Opibus (Roam Electric)", logo: "https://logo.clearbit.com/roam-electric.com", description: "Assemble lithium electric motorcycle brackets in industrial area.", requirements: ["Welding or electrical basics"], skills: ["Battery mounting", "Wiring safety", "QC checks"], location: "Nairobi Industrial Area", salary: "48,000 KES", isSponsored: true, type: "apprentice", country: "Kenya", matchProbability: 95 },
  { id: "j53", title: "Work Abroad: Canada Logistics Dispatch Planner", company: "Nova Rail Dispatch", logo: "https://logo.clearbit.com/cn.ca", description: "Work abroad in Calgary managing automated scheduling for cargo trains. VISA sponsored.", requirements: ["Excellent telemetry scores", "High grit score"], skills: ["Rail telemetry", "Optimal path calculations", "Supply scheduling"], location: "Calgary, Canada", salary: "$4,500 CAD / mo", isSponsored: true, type: "abroad", country: "Canada", matchProbability: 98 },
  { id: "j54", title: "Software Quality Intern", company: "Moringa Systems Team", logo: "https://logo.clearbit.com/moringaschool.com", description: "Coordinate regression testing on dynamic educational portals on site.", requirements: ["JavaScript basics"], skills: ["Unit testing commands", "App testing routines"], location: "Nairobi, Ngong Rd", salary: "45,000 KES", isSponsored: false, type: "apprentice", country: "Kenya", matchProbability: 91 },
];

export const MOCK_REELS: Reel[] = [
  {
    id: "r1",
    creator: "Sarah Mwakideu",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e16f99c?q=80&w=100&h=100&fit=crop",
    title: "Server Room Tour at M-Pesa HQ! 🚀",
    description: "Peeking inside the core ledger node clusters keeping the Silicon Savannah online. Pure adrenaline!",
    videoThumb: "https://images.unsplash.com/photo-1558444458-5cc098c683b0?auto=format&fit=crop&q=80&w=600",
    likes: 852,
    views: 12400,
    tags: ["CloudTech", "SiliconSavannah", "Masters"],
    comments: [
      { id: "rc1", user: "Kofi Mensah", avatar: "https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=100&h=100", text: "Incredible node configuration, Sarah! How do you handle load peaks?", time: "30m ago", likes: 24 },
      { id: "rc2", user: "Amara Okeke", avatar: "https://images.unsplash.com/photo-1531727991582-cfd25ce79613?q=80&w=100&h=100", text: "Absolute goals! Hope to apprentice at Safaricom soon.", time: "2h ago", likes: 12 },
      { id: "rc3", user: "David Mwangi", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&h=100", text: "Look at those secure routers! Simply pristine.", time: "1d ago", likes: 5 }
    ]
  },
  {
    id: "r2",
    creator: "Kofi Mensah",
    avatar: "https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=100&h=100&fit=crop",
    title: "How I boosted my Grit Rating to 85% 📈",
    description: "Daily puzzles on Afrominds and continuous discipline overrides. Let's conquer the day!",
    videoThumb: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
    likes: 624,
    views: 8900,
    tags: ["Discipline", "AfromindsLevelUp", "DailyGrind"],
    comments: [
      { id: "rc4", user: "Zainab Abdi", avatar: "https://images.unsplash.com/photo-1531727991582-cfd25ce79613?q=80&w=100&h=100", text: "Keep pushing brother! I just hit 79% discipline score today too.", time: "1h ago", likes: 18 },
      { id: "rc5", user: "Abel S.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abel", text: "Puzzles section is literally so addictive. The cybersecurity ones are expert level.", time: "4h ago", likes: 9 }
    ]
  },
  {
    id: "r3",
    creator: "Zion Solar team",
    avatar: "https://images.unsplash.com/photo-1509391366360-feaffa64dbe8?auto=format&fit=crop&q=80&w=100",
    title: "Vihiga Pilot Live ☀️⚡",
    description: "Powering up 12 homes in our Luanda solar corridor. Decentralized engineering makes sense!",
    videoThumb: "https://images.unsplash.com/photo-1509391366360-feaffa64dbe8?auto=format&fit=crop&q=80&w=600",
    likes: 912,
    views: 14500,
    tags: ["LuandaCorridor", "RenewableEnergy", "SolarPower"],
    comments: [
      { id: "rc6", user: "Sarah M.", avatar: "https://images.unsplash.com/photo-1531123897727-8f129e16f99c?q=80&w=100", text: "Beautiful solar layout! The angle of incidence look optimal.", time: "5m ago", likes: 45 },
      { id: "rc7", user: "Nia Kilimani", avatar: "https://images.unsplash.com/photo-1563212803-fd896f634b0d?q=80&w=100", text: "Clean energy = sovereign progress. Luanda is shining!", time: "4h ago", likes: 33 }
    ]
  }
];

// Continuous storage synchronizers
export function getSavedAppliedJobs(): string[] {
  try {
    const list = localStorage.getItem("afrominds_applied");
    return list ? JSON.parse(list) : [];
  } catch {
    return [];
  }
}

export function saveAppliedJob(jobId: string) {
  try {
    const list = getSavedAppliedJobs();
    if (!list.includes(jobId)) {
      list.push(jobId);
      localStorage.setItem("afrominds_applied", JSON.stringify(list));
    }
  } catch (e) {
    console.warn("Storage sync skip:", e);
  }
}

export function getSavedPosts(): Post[] {
  try {
    const list = localStorage.getItem("afrominds_posts");
    return list ? JSON.parse(list) : [];
  } catch {
    return [];
  }
}

export function savePost(post: Post) {
  try {
    const list = getSavedPosts();
    list.unshift(post); // newest first
    localStorage.setItem("afrominds_posts", JSON.stringify(list));
  } catch (e) {
    console.warn("Storage post sync skip:", e);
  }
}

export function getSavedReels(): Reel[] {
  try {
    const list = localStorage.getItem("afrominds_reels");
    if (list) {
      const parsed = JSON.parse(list);
      // Ensure we seed the full 100 creators if it was previously set to mock
      if (parsed.length > 10) {
        return parsed;
      }
    }
    const newlyGenerated = generate2000Reels();
    localStorage.setItem("afrominds_reels", JSON.stringify(newlyGenerated));
    return newlyGenerated;
  } catch {
    return generate2000Reels();
  }
}

export function saveReels(reels: Reel[]) {
  try {
    localStorage.setItem("afrominds_reels", JSON.stringify(reels));
  } catch (e) {
    console.warn("Storage reels sync skip:", e);
  }
}
