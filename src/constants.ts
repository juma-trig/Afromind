import { Home, Briefcase, MessageSquare, User, Sparkles, Bell, Search, PlusCircle, LayoutDashboard, Globe, BookOpen, Heart, Utensils, Compass, GraduationCap, Brain } from "lucide-react";

export const BOTTOM_NAV_ITEMS = [
  { label: "Home", icon: Home, path: "/" },
  { label: "Apprentice", icon: GraduationCap, path: "/apprenticeships" },
  { label: "Puzzles", icon: Brain, path: "/puzzles" },
  { label: "AI Master", icon: Sparkles, path: "/mentor" },
  { label: "Jobs", icon: Briefcase, path: "/jobs" },
  { label: "Hub", icon: Compass, path: "/explore" },
  { label: "Profile", icon: User, path: "/profile" },
];

export const MOCK_USER: any = {
  uid: "123",
  displayName: "Kofi Mensah",
  email: "kofi@example.com",
  photoURL: "https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=200&h=200&fit=crop", // Professional African Man
  headline: "Aspiring Cloud Architect | Tech Enthusiast",
  bio: "Passionate about building infrastructure that scales across Africa.",
  skills: ["React", "JavaScript", "Python", "AWS"],
  interests: ["Fintech", "Agrotech", "AI"],
  isPremium: false,
  greencoins: 1250,
  internetBundles: 2.4,
  connections: ["456", "789", "101", "112", "113", "114"],
  characterScores: {
    grit: 78,
    discipline: 85,
    hardwork: 92,
    creativity: 74,
    financial: 60
  },
  stats: {
    views: 1420,
    apprenticeships: 5
  }
};

export const MOCK_APPRENTICESHIPS: any[] = [
  {
    id: "a1",
    title: "Software Engineering & On-the-Job Training",
    company: "Safaricom",
    logo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&h=100&fit=crop",
    description: "A comprehensive program combining online curriculum with corporate practice at Safaricom headquarters.",
    type: "both",
    provider: "corporate",
    skills: ["Swift", "Kotlin", "Agile"],
    location: "Nairobi, Kenya",
    salary: "40,000 KES / mo",
    isSponsored: true,
    postedAt: new Date()
  },
  {
    id: "a2",
    title: "Technical Skills Mastery",
    company: "Ebusiralo TVET",
    logo: "https://picsum.photos/seed/tvet/100/100",
    description: "Intensive vocational training in Luanda Vihiga County.",
    type: "course",
    provider: "institution",
    skills: ["Electrical", "Plumbing", "Welding"],
    location: "Luanda, Vihiga County",
    salary: "Stipend Provided",
    isSponsored: false,
    postedAt: new Date()
  },
  {
    id: "a3",
    title: "Grooming & Business Management",
    company: "Jack Barbershop",
    logo: "https://picsum.photos/seed/barber/100/100",
    description: "Direct corporate practice and apprenticeship in high-end grooming.",
    type: "practice",
    provider: "smb",
    skills: ["Customer Service", "Grooming", "POS Systems"],
    location: "Lagos, Nigeria",
    salary: "Commissions",
    isSponsored: false,
    postedAt: new Date()
  }
];

export const MOCK_STUDENT_RANKING: any[] = [
  { userId: "u1", displayName: "Amara Okeke", photoURL: "https://images.unsplash.com/photo-1531123897727-8f129e16f99c?q=80&w=200&h=200&fit=crop", characterScores: { grit: 95, discipline: 98, hardwork: 94, creativity: 88, financial: 92 }, tier: 'Grandmaster' },
  { userId: "u2", displayName: "David Mwangi", photoURL: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&h=200&fit=crop", characterScores: { grit: 90, discipline: 92, hardwork: 96, creativity: 95, financial: 85 }, tier: 'Master' },
  { userId: "u3", displayName: "Chinua Adisa", photoURL: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=200&h=200&fit=crop", characterScores: { grit: 88, discipline: 85, hardwork: 90, creativity: 98, financial: 80 }, tier: 'Journeyman' },
];

export const MOCK_FOOD_ITEMS: any[] = [
  { id: "f1", name: "Pilau Special", description: "Fragrant Kenyan spiced rice with beef and kachumbari.", priceGC: 60, priceKES: 120, image: "https://images.unsplash.com/photo-1631515223370-ddec92d99721?q=80&w=400&h=400&fit=crop", category: "Meals" },
  { id: "f2", name: "Rice & Beans", description: "Steamed rice with savory coconut beans.", priceGC: 60, priceKES: 120, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&h=400&fit=crop", category: "Meals" },
  { id: "f3", name: "Chapati & Beans", description: "Soft handmade chapati served with yellow beans.", priceGC: 60, priceKES: 120, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&h=400&fit=crop", category: "Meals" },
  { id: "f4", name: "Ugali, Kales & Fish", description: "Traditional ugali with sautéed kales and fried tilapia.", priceGC: 100, priceKES: 250, image: "https://plus.unsplash.com/premium_photo-1694141253433-284347209f29?q=80&w=400&h=400&fit=crop", category: "Meals" },
  { id: "f5", name: "Hamburger & Fries", description: "Juicy beef burger with seasoned potato fries.", priceGC: 150, priceKES: 350, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&h=400&fit=crop", category: "Fast Food" },
  { id: "f6", name: "Kebab & Chips", description: "Spiced minced meat kebab with crispy chips.", priceGC: 80, priceKES: 180, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?q=80&w=400&h=400&fit=crop", category: "Fast Food" },
];

export const MOCK_LANGUAGES: any[] = [
  { id: "l1", name: "Swahili", flag: "🇰🇪", students: 12400 },
  { id: "l2", name: "Yoruba", flag: "🇳🇬", students: 8500 },
  { id: "l3", name: "Amharic", flag: "🇪🇹", students: 5200 },
  { id: "l4", name: "Zulu", flag: "🇿🇦", students: 7800 },
];

export const MOCK_STORIES: any[] = [
  { 
    id: "s1", 
    user: "Sarah M.", 
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e16f99c?q=80&w=100&h=100&fit=crop", 
    ringColor: "border-brand-primary",
    storyline: [
      { type: 'image', url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800", caption: "Migrating the M-Pesa ledger today. Resilience is priority." },
      { type: 'image', url: "https://images.unsplash.com/photo-1558444458-5cc098c683b0?auto=format&fit=crop&q=80&w=800", caption: "Node mapping complete in Luanda Corridor." },
      { type: 'text', content: "The future is decentralized and incredibly bright! 🚀", caption: "Final Thoughts" }
    ]
  },
  { 
    id: "s2", 
    user: "Kofi M.", 
    avatar: "https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=100&h=100&fit=crop", 
    ringColor: "border-emerald-500",
    storyline: [
      { type: 'image', url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800", caption: "30 days of coding! Grit score at 85%." },
      { type: 'image', url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800", caption: "Mastering the cloud, one pulse at a time." }
    ]
  },
  { 
    id: "s3", 
    user: "Amara O.", 
    avatar: "https://images.unsplash.com/photo-1531727991582-cfd25ce79613?q=80&w=100&h=100&fit=crop", 
    ringColor: "border-pink-500",
    storyline: [
      { type: 'image', url: "https://images.unsplash.com/photo-1509391366360-feaffa64dbe8?auto=format&fit=crop&q=80&w=800", caption: "Solar grid pilot in Vihiga. ☀️🔋" }
    ]
  },
  { 
    id: "s4", 
    user: "David M.", 
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&h=100&fit=crop", 
    ringColor: "border-brand-gold",
    storyline: [
        { type: 'image', url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800", caption: "Logistics data flow analysis." }
    ]
  },
];

export const MOCK_POSTS: any[] = [
  {
    id: "p1",
    author: {
      name: "Sarah Mwakideu",
      avatar: "https://images.unsplash.com/photo-1531123897727-8f129e16f99c?q=80&w=300&h=300&fit=crop",
      headline: "Master Infrastructure Engineer @ Safaricom PLC"
    },
    content: "Just completed the migration of our core M-Pesa ledger across East African nodes. Resilience is key when millions of users depend on you every second. We are building the backbone of a digital continent! 💻🇰🇪 #CloudExcellence #SiliconSavannah",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800",
    likes: 1245,
    comments: 134,
    time: "2h ago"
  },
  {
    id: "p2",
    author: {
      name: "Chidi Azevedo",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&fit=crop",
      headline: "Agricultural Tech Consultant"
    },
    content: "Just spent the day in the fields testing our new IoT soil sensors. Seeing real-time data helping local farmers optimize yield is what we live for. #AgroTech #AfricanExcellence",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    likes: 189,
    comments: 22,
    time: "5h ago"
  },
  {
    id: "p3",
    author: {
      name: "Fatima Njau",
      avatar: "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?q=80&w=200&h=200&fit=crop",
      headline: "FinTech Product Designer"
    },
    content: "Why building for the unbanked requires more than just code—it requires empathy. My latest article on 'Ubuntu Design' is out now. Link in bio! 🎨",
    type: "text",
    likes: 412,
    comments: 88,
    time: "8h ago"
  },
  {
    id: "p4",
    author: {
      name: "David Olatunji",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&h=200&fit=crop",
      headline: "Logistics Specialist @ Africar"
    },
    content: "Efficiency is the backbone of African trade. Harnessing data to solve port congestions one step at a time. #SupplyChain #Logistics",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    likes: 156,
    comments: 15,
    time: "12h ago"
  },
  {
    id: "p5",
    author: {
      name: "Zainab Abdi",
      avatar: "https://images.unsplash.com/photo-1531727991582-cfd25ce79613?q=80&w=200&h=200&fit=crop",
      headline: "Data Scientist"
    },
    content: "Deep learning models are only as good as the data they consume. We need more diverse datasets curated specifically for our local contexts. #AI #DiversityInTech",
    type: "text",
    likes: 302,
    comments: 45,
    time: "1d ago"
  },
  {
    id: "p6",
    author: {
      name: "Emmanuel Tetteh",
      avatar: "https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=200&h=200&fit=crop",
      headline: "Aspiring Full Stack Dev"
    },
    content: "Finished the 30-day coding challenge! Greencoins helped me stay disciplined. Onto the Journeyman tier in the Afrominds platform! 🏆 #CodingJourney",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    likes: 92,
    comments: 10,
    time: "2d ago"
  },
  {
    id: "p7",
    author: {
      name: "Nia Kilimani",
      avatar: "https://images.unsplash.com/photo-1563212803-fd896f634b0d?q=80&w=200&h=200&fit=crop",
      headline: "Luanda Corridor Workshop Trainer"
    },
    content: "Zion Fashion Workshop just onboarded 5 new apprentices! The talent coming out of Luanda is incredible. Ready to conquer the global market. 🧵✨ #FashionTech #LuandaSuccess",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800",
    likes: 567,
    comments: 42,
    time: "3h ago"
  },
  {
    id: "p8",
    author: {
      name: "Kwame Asante",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&fit=crop",
      headline: "Master Cybersecurity Apprentice"
    },
    content: "Just deployed a new security protocol at FlexPay. Protecting our users' data is our top priority. The Afrominds cybersecurity track prepared me well for this! 🛡️ #FintechSafety",
    type: "text",
    likes: 128,
    comments: 18,
    time: "1h ago"
  },
  {
    id: "p9",
    author: {
      name: "Abeni Okocha",
      avatar: "https://images.unsplash.com/photo-1601412436009-d964bd02edbc?q=80&w=200&h=200&fit=crop",
      headline: "Renewable Energy Researcher"
    },
    content: "Solar energy is the future of rural electrification. Our pilot project in Vihiga is showing promising results for small-scale irrigation. ☀️🔋 #SustainableAfrica",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1509391366360-feaffa64dbe8?auto=format&fit=crop&q=80&w=800",
    likes: 890,
    comments: 120,
    time: "10h ago"
  },
  {
    id: "p10",
    author: {
      name: "Jelani Ndlovu",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&fit=crop",
      headline: "Creative Arts Apprentice @ Keveye VTC"
    },
    content: "Digital storytelling is a powerful tool for social change. Working on a short film about Luanda's transformation through innovation. 🎬 #AfricanCinema #DigitalStorytelling",
    type: "text",
    likes: 231,
    comments: 54,
    time: "6h ago"
  }
];

export const MOCK_JOBS: any[] = [
  { id: "j1", title: "Junior Web Developer", company: "FlexPay Africa", logo: "https://logo.clearbit.com/flexpay.co.ke", description: "Join our fast-growing fintech team to build modern payment solutions.", requirements: ["HTML", "CSS", "JS", "React"], skills: ["React", "Tailwind", "REST API"], location: "Nairobi, Kenya", salary: "80k - 120k KES", isSponsored: true, postedAt: new Date() },
  { id: "j2", title: "Supply Chain Manager", company: "Africar Track", logo: "https://images.unsplash.com/photo-1614036417651-efe591214972?auto=format&fit=crop&q=80&w=100", description: "Lead our logistics network across East Africa with data-driven insights.", requirements: ["Logistics", "Operations"], skills: ["ERP", "Forecasting"], location: "Luanda, Kenya", salary: "150k - 200k KES", isSponsored: false, postedAt: new Date() },
  { id: "j3", title: "Mobile App Developer", company: "Safaricom PLC", logo: "https://logo.clearbit.com/safaricom.co.ke", description: "Help build the future of mobile money and telecommunications in Africa.", requirements: ["Flutter", "Dart"], skills: ["Mobile Dev", "Cloud"], location: "Nairobi, Kenya", salary: "120k - 180k KES", isSponsored: true, postedAt: new Date() },
  { id: "j4", title: "Mechanic Apprentice (Heavy Duty)", company: "Isuzu East Africa", logo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&h=100&fit=crop", description: "Master industrial diesel engines with Afrominds Institute onsite support.", requirements: ["High School Diploma", "Passion for Tech"], skills: ["Diesel", "Hydraulics"], location: "Nairobi (Enterprise Rd)", salary: "45k - 60k KES", isSponsored: true, postedAt: new Date() },
  { id: "j5", title: "Renewable Energy Assistant", company: "Zion Energy Luanda", logo: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?q=80&w=100&h=100&fit=crop", description: "Help deploy solar grids across the Luanda Corridor.", requirements: ["Basic Physics"], skills: ["Solar PV", "Grid Safety"], location: "Luanda, Vihiga", salary: "85k - 110k KES", isSponsored: false, postedAt: new Date() },
  { id: "j6", title: "FinTech UI Designer", company: "Equity Bank", logo: "https://logo.clearbit.com/equitybank.co.ke", description: "Craft the next generation of banking apps for millions of users.", requirements: ["Figma", "Portfolio"], skills: ["UI Design", "Design Systems"], location: "Nairobi", salary: "140k - 200k KES", isSponsored: true, postedAt: new Date() },
  { id: "j7", title: "Agricultural Data Analyst", company: "Twiga Foods", logo: "https://logo.clearbit.com/twigafoods.com", description: "Optimize food supply chains using advanced data science.", requirements: ["SQL", "Statistics"], skills: ["Python", "Tableau"], location: "Tatu City", salary: "110k - 145k KES", isSponsored: false, postedAt: new Date() },
  { id: "j8", title: "Mechanic Apprentice (Hybrid Systems)", company: "Toyota Kenya (CFAO)", logo: "https://logo.clearbit.com/toyotakenya.com", description: "Learn innovative hybrid and electric vehicle maintenance.", requirements: ["Technical Aptitude"], skills: ["EV Diagnostics", "Electronics"], location: "Mombasa Rd", salary: "40k - 55k KES", isSponsored: true, postedAt: new Date() },
  { id: "j9", title: "Cybersecurity Trainee", company: "Cellulant", logo: "https://logo.clearbit.com/cellulant.io", description: "Protect digital payments at scale across the continent.", requirements: ["Network Basics"], skills: ["Penetration Testing", "Security"], location: "Westlands, Nairobi", salary: "95k - 130k KES", isSponsored: true, postedAt: new Date() },
  { id: "j10", title: "Cloud Systems Engineer", company: "Microsoft ADC", logo: "https://logo.clearbit.com/microsoft.com", description: "Build scalable cloud services at the African Development Center.", requirements: ["Azure", "C#"], skills: ["Cloud Architecture", "DevOps"], location: "Dunhill Towers, Nairobi", salary: "220k - 350k KES", isSponsored: false, postedAt: new Date() },
  { id: "j11", title: "E-commerce Operations", company: "Wasoko", logo: "https://logo.clearbit.com/wasoko.com", description: "Manage B2B inventory for thousands of local shopkeepers.", requirements: ["Operations", "Efficiency"], skills: ["Inventory Management", "Supply Chain"], location: "Kiambu Rd", salary: "70k - 95k KES", isSponsored: false, postedAt: new Date() },
  { id: "j12", title: "Hospitality Trainee", company: "Serena Hotels", logo: "https://logo.clearbit.com/serenahotels.com", description: "World-class hospitality training in African luxury tourism.", requirements: ["Interpersonal Skills"], skills: ["Guest Relations", "Luxury F&B"], location: "Central Nairobi", salary: "50k - 75k KES", isSponsored: false, postedAt: new Date() },
  { id: "j13", title: "Warehouse Logistics Associate", company: "Bamburi Cement", logo: "https://logo.clearbit.com/lafarge.co.ke", description: "Oversee material flow in East Africa's leading cement producer.", requirements: ["Safety First", "Logistics"], skills: ["Logistics", "SAP"], location: "Mombasa", salary: "85k - 110k KES", isSponsored: false, postedAt: new Date() },
  { id: "j14", title: "Junior Accountant", company: "NCBA Group", logo: "https://logo.clearbit.com/ncbagroup.com", description: "Manage corporate accounts with precision and excellence.", requirements: ["CPA Part II", "Finance Degree"], skills: ["Auditing", "Taxation"], location: "Upperhill, Nairobi", salary: "105k - 145k KES", isSponsored: true, postedAt: new Date() },
  { id: "j15", title: "Content Writer", company: "Pulse Kenya", logo: "https://logo.clearbit.com/pulse.co.ke", description: "Tell the stories of the continent with impact and creativity.", requirements: ["Writing Portfolio"], skills: ["Copywriting", "SEO"], location: "Westlands", salary: "55k - 80k KES", isSponsored: false, postedAt: new Date() },
  { id: "j16", title: "Auto Electrician Apprentice", company: "Simba Corp", logo: "https://logo.clearbit.com/simbacorp.com", description: "Specialize in modern automotive wiring and battery systems.", requirements: ["Technical Diploma"], skills: ["Wiring", "Diagnosis"], location: "Mombasa Rd", salary: "42k - 58k KES", isSponsored: true, postedAt: new Date() },
  { id: "j17", title: "Embedded Systems Intern", company: "Gearbox Kenya", logo: "https://logo.clearbit.com/gearbox.co.ke", description: "Prototype IOT devices for the future of African industry.", requirements: ["C++", "Arduino"], skills: ["PCB Design", "Firmware"], location: "Industrial Area, Nairobi", salary: "50k - 70k KES", isSponsored: false, postedAt: new Date() },
  { id: "j18", title: "Sustainable Ag Trainee", company: "Twiga Foods", logo: "https://logo.clearbit.com/twigafoods.com", description: "Learn innovative farming tech for high-yield food systems.", requirements: ["Agriculture Passion"], skills: ["Farming Tech", "Quality Control"], location: "Central Province Plains", salary: "45k - 65k KES", isSponsored: false, postedAt: new Date() },
  { id: "j19", title: "Retail Lead", company: "Bidco Africa", logo: "https://logo.clearbit.com/bidcoafrica.com", description: "Drive commercial excellence in FMCG distribution.", requirements: ["Sales Experience"], skills: ["B2B Sales", "Channel Management"], location: "Thika", salary: "120k - 160k KES", isSponsored: false, postedAt: new Date() },
  { id: "j20", title: "Network Support", company: "Liquid Intelligent Tech", logo: "https://logo.clearbit.com/liquid.tech", description: "Support the fiber backbone connecting the continent.", requirements: ["CCNA", "Physics"], skills: ["Networking", "Fiber Maintenance"], location: "Nairobi", salary: "115k - 165k KES", isSponsored: true, postedAt: new Date() },
  { id: "j21", title: "Solar Sales Apprentice", company: "M-KOPA", logo: "https://logo.clearbit.com/m-kopa.com", description: "Bring affordable clean energy to those who need it most.", requirements: ["Grit", "Salesmanship"], skills: ["Direct Sales", "Customer Education"], location: "Kisumu/Eldoret", salary: "35k - 65k KES (Stipend + Commission)", isSponsored: true, postedAt: new Date() },
  { id: "j22", title: "Customer Success Rep", company: "Cellullant", logo: "https://logo.clearbit.com/cellulant.io", description: "Support merchants and users on our global payment platform.", requirements: ["Communication"], skills: ["CRM", "Problem Solving"], location: "Nairobi", salary: "65k - 90k KES", isSponsored: false, postedAt: new Date() },
  { id: "j23", title: "Mechanic Apprentice (Trucks)", company: "CFAO Motors", logo: "https://logo.clearbit.com/toyotakenya.com", description: "Specialize in large fleet maintenance and diagnostic tech.", requirements: ["Physical Strength", "Technical Mind"], skills: ["Fleet Repair", "Diagnostics"], location: "Nakuru Corridor", salary: "40k - 55k KES", isSponsored: true, postedAt: new Date() },
  { id: "j24", title: "Full Stack Dev Resident", company: "Moringa School", logo: "https://logo.clearbit.com/moringaschool.com", description: "In-house residency for top-tier graduates to build edtech.", requirements: ["HTML/CSS/JS/Python"], skills: ["React", "Django"], location: "Ngong Rd, Nairobi", salary: "75k - 100k KES", isSponsored: false, postedAt: new Date() },
  { id: "j25", title: "PR & Communications", company: "Safaricom PLC", logo: "https://logo.clearbit.com/safaricom.co.ke", description: "Shape the public image of Africa's most innovative telco.", requirements: ["Media Relations", "PR Strategy"], skills: ["Communications", "Crisis Mgmt"], location: "Nairobi HQ", salary: "135k - 190k KES", isSponsored: true, postedAt: new Date() },
];
