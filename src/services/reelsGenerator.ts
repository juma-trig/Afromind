import { Reel } from "./db";

// Helper for realistic profile photo seeding
const getProfilePhoto = (gender: "m" | "f", seed: string) => {
  const num = Math.abs(hashCode(seed)) % 50;
  return `https://randomuser.me/api/portraits/${gender === "m" ? "men" : "women"}/${num}.jpg`;
};

function hashCode(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

// 1. Demographics definition: 100 creators
// Majority African (composed of Kenyans, Nigerians, Ghanaians, South Africans, Tanzanians),
// followed by White American, followed by Indian.
// Distribution: 
// - 65 African (Kenyans, Nigerians, Ghanaians, South Africans, Tanzanians)
// - 20 White American
// - 15 Indian
const CREATOR_SEEDS = [
  // --- KENYANS (African) --- 15
  { name: "Timothy Nasibi", country: "Kenya", gender: "m", category: "African" },
  { name: "Lulu Mwakideu", country: "Kenya", gender: "f", category: "African" },
  { name: "Sylvanus Kipruto", country: "Kenya", gender: "m", category: "African" },
  { name: "Mercy Chepchumba", country: "Kenya", gender: "f", category: "African" },
  { name: "Safar Gikuyu", country: "Kenya", gender: "m", category: "African" },
  { name: "Nelius Mwangi", country: "Kenya", gender: "f", category: "African" },
  { name: "Wandera Ouma", country: "Kenya", gender: "m", category: "African" },
  { name: "Frida Kerubo", country: "Kenya", gender: "f", category: "African" },
  { name: "Kelvin Mutua", country: "Kenya", gender: "m", category: "African" },
  { name: "Zuhura Juma", country: "Kenya", gender: "f", category: "African" },
  { name: "Abdi Mohammed", country: "Kenya", gender: "m", category: "African" },
  { name: "Hassan Omar", country: "Kenya", gender: "m", category: "African" },
  { name: "Joy Kemunto", country: "Kenya", gender: "f", category: "African" },
  { name: "Antony Otieno", country: "Kenya", gender: "m", category: "African" },
  { name: "Patricia Nduta", country: "Kenya", gender: "f", category: "African" },

  // --- NIGERIANS (African) --- 15
  { name: "Ezenwa Okafor", country: "Nigeria", gender: "m", category: "African" },
  { name: "Fadekemi Alao", country: "Nigeria", gender: "f", category: "African" },
  { name: "Chidi Nwachukwu", country: "Nigeria", gender: "m", category: "African" },
  { name: "Chioma Adeleke", country: "Nigeria", gender: "f", category: "African" },
  { name: "Olumide Balogun", country: "Nigeria", gender: "m", category: "African" },
  { name: "Ifunanya Nwosu", country: "Nigeria", gender: "f", category: "African" },
  { name: "Tunde Opeyemi", country: "Nigeria", gender: "m", category: "African" },
  { name: "Yinka Sogbamu", country: "Nigeria", gender: "f", category: "African" },
  { name: "Babajide Cole", country: "Nigeria", gender: "m", category: "African" },
  { name: "Amara Obi", country: "Nigeria", gender: "f", category: "African" },
  { name: "Damilola Coker", country: "Nigeria", gender: "m", category: "African" },
  { name: "Ngozi Eke", country: "Nigeria", gender: "f", category: "African" },
  { name: "Seyi Makinde", country: "Nigeria", gender: "m", category: "African" },
  { name: "Kemi Olori", country: "Nigeria", gender: "f", category: "African" },
  { name: "Olawale Sanusi", country: "Nigeria", gender: "m", category: "African" },

  // --- GHANAIANS (African) --- 12
  { name: "Kwame Boadu", country: "Ghana", gender: "m", category: "African" },
  { name: "Efua Mensah", country: "Ghana", gender: "f", category: "African" },
  { name: "Kofi Owusu", country: "Ghana", gender: "m", category: "African" },
  { name: "Ama Addo", country: "Ghana", gender: "f", category: "African" },
  { name: "Yaw Boateng", country: "Ghana", gender: "m", category: "African" },
  { name: "Akosua Appiah", country: "Ghana", gender: "f", category: "African" },
  { name: "Ekow Ansah", country: "Ghana", gender: "m", category: "African" },
  { name: "Abena Gyasi", country: "Ghana", gender: "f", category: "African" },
  { name: "Kweku Baah", country: "Ghana", gender: "m", category: "African" },
  { name: "Esi Cobbinah", country: "Ghana", gender: "f", category: "African" },
  { name: "Nii Lantei", country: "Ghana", gender: "m", category: "African" },
  { name: "Serwaa Bonsu", country: "Ghana", gender: "f", category: "African" },

  // --- SOUTH AFRICANS (African) --- 12
  { name: "Zola Ndlovu", country: "South Africa", gender: "m", category: "African" },
  { name: "Naledi Dlamini", country: "South Africa", gender: "f", category: "African" },
  { name: "Thabo Mokoena", country: "South Africa", gender: "m", category: "African" },
  { name: "Sipho Khumalo", country: "South Africa", gender: "m", category: "African" },
  { name: "Lerato Molefe", country: "South Africa", gender: "f", category: "African" },
  { name: "Bongani Cele", country: "South Africa", gender: "m", category: "African" },
  { name: "Nomvula Zulu", country: "South Africa", gender: "f", category: "African" },
  { name: "Kabelo Naidoo", country: "South Africa", gender: "m", category: "African" },
  { name: "Lungile Nkosi", country: "South Africa", gender: "f", category: "African" },
  { name: "Sizwe Buthelezi", country: "South Africa", gender: "m", category: "African" },
  { name: "Zenele Bhengu", country: "South Africa", gender: "f", category: "African" },
  { name: "Mzi Mtshali", country: "South Africa", gender: "m", category: "African" },

  // --- TANZANIANS (African) --- 11
  { name: "Juma Nyerere", country: "Tanzania", gender: "m", category: "African" },
  { name: "Neema Masawe", country: "Tanzania", gender: "f", category: "African" },
  { name: "Iddi Mwinyi", country: "Tanzania", gender: "m", category: "African" },
  { name: "Khadija Salum", country: "Tanzania", gender: "f", category: "African" },
  { name: "Baraka Mwangi", country: "Tanzania", gender: "m", category: "African" },
  { name: "Rehema Ally", country: "Tanzania", gender: "f", category: "African" },
  { name: "Geofrey Kikwete", country: "Tanzania", gender: "m", category: "African" },
  { name: "Farida Issa", country: "Tanzania", gender: "f", category: "African" },
  { name: "Saidi Ramadhani", country: "Tanzania", gender: "m", category: "African" },
  { name: "Aisha Bakari", country: "Tanzania", gender: "f", category: "African" },
  { name: "Josephat Shao", country: "Tanzania", gender: "m", category: "African" },

  // --- WHITE AMERICANS --- 20
  { name: "Alexander Miller", country: "USA", gender: "m", category: "White American" },
  { name: "Emily Watson", country: "USA", gender: "f", category: "White American" },
  { name: "Christopher Davis", country: "USA", gender: "m", category: "White American" },
  { name: "Sarah Jenkins", country: "USA", gender: "f", category: "White American" },
  { name: "Matthew Taylor", country: "USA", gender: "m", category: "White American" },
  { name: "Jessica Carter", country: "USA", gender: "f", category: "White American" },
  { name: "Daniel Thompson", country: "USA", gender: "m", category: "White American" },
  { name: "Amanda Stewart", country: "USA", gender: "f", category: "White American" },
  { name: "Andrew Collins", country: "USA", gender: "m", category: "White American" },
  { name: "Elizabeth Wood", country: "USA", gender: "f", category: "White American" },
  { name: "James Phillips", country: "USA", gender: "m", category: "White American" },
  { name: "Megan Rogers", country: "USA", gender: "f", category: "White American" },
  { name: "Ryan Powell", country: "USA", gender: "m", category: "White American" },
  { name: "Ashley Patterson", country: "USA", gender: "f", category: "White American" },
  { name: "Nicholas Flores", country: "USA", gender: "m", category: "White American" },
  { name: "Hannah Butler", country: "USA", gender: "f", category: "White American" },
  { name: "David Simmons", country: "USA", gender: "m", category: "White American" },
  { name: "Jennifer Price", country: "USA", gender: "f", category: "White American" },
  { name: "Rachel Diaz", country: "USA", gender: "f", category: "White American" },
  { name: "Tyler Baker", country: "USA", gender: "m", category: "White American" },

  // --- INDIANS --- 15
  { name: "Aarav Sharma", country: "India", gender: "m", category: "Indian" },
  { name: "Ananya Patel", country: "India", gender: "f", category: "Indian" },
  { name: "Rohan Gupta", country: "India", gender: "m", category: "Indian" },
  { name: "Priya Iyer", country: "India", gender: "f", category: "Indian" },
  { name: "Vivaan Mehta", country: "India", gender: "m", category: "Indian" },
  { name: "Diya Deshmukh", country: "India", gender: "f", category: "Indian" },
  { name: "Kabir Singh", country: "India", gender: "m", category: "Indian" },
  { name: "Aditi Rao", country: "India", gender: "f", category: "Indian" },
  { name: "Sai Krishna", country: "India", gender: "m", category: "Indian" },
  { name: "Meera Nair", country: "India", gender: "f", category: "Indian" },
  { name: "Devansh Varma", country: "India", gender: "m", category: "Indian" },
  { name: "Kavya Reddy", country: "India", gender: "f", category: "Indian" },
  { name: "Arjun Sen", country: "India", gender: "m", category: "Indian" },
  { name: "Riya Chawla", country: "India", gender: "f", category: "Indian" },
  { name: "Ishaan Bannerjee", country: "India", gender: "m", category: "Indian" }
];

// Content Templates for the 20 pieces of content per creator.
// We alternate through "Educative", "Creative", and "Entertaining" lines.
const CONTENT_TEMPLATES = [
  // EDUCATIVE (0-6)
  {
    title: "M-Pesa API Masterclass: Dynamic Webhooks 🔗",
    description: "Learn how to establish fault-tolerant M-Pesa Stk Push listeners using real-time Node endpoints. Full transparency, zero delays!",
    tag: "DarajaMastery",
    image: "https://images.unsplash.com/photo-1558444458-5cc098c683b0?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "How to Build an EV Battery cooling manifold 🔋🚗",
    description: "A step-by-step diagnostic view on hybrid transport coolant conduits. Perfect for Luanda Corridor apprentices.",
    tag: "EVMotors",
    image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?q=80&w=600"
  },
  {
    title: "SQL Query Tuning for High Load Ledgers 🗄️⚡",
    description: "Are your database reads sluggish? Here's my 3-step indexing technique to speed up transactions. Tested on 500k records.",
    tag: "DatabaseScaling",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Deploying Solar Micro-Grids in Rural Luanda ☀️💡",
    description: "Sizing solar capacity requires calculating battery autonomy times. Let's crunch the math in under 45 seconds.",
    tag: "SovereignEnergy",
    image: "https://images.unsplash.com/photo-1509391366360-feaffa64dbe8?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Cyber Security SOC Monitoring: Intrusion Defense 🛡️💻",
    description: "Live demo of setting up nmap scans at our security labs to isolate lateral movement inside standard server networks.",
    tag: "CyberSec",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Agriculture IoT: Soil Nitrates Calibration 🌾📊",
    description: "Calibrating sensor sensitivity for real-time nitrogen logs ensures precise fertilizer application. Agri-tech is the future!",
    tag: "SmartFarming",
    image: "https://images.unsplash.com/photo-1563212803-fd896f634b0d?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Flutter Custom Render Objects: Smooth Interfaces 📱🎨",
    description: "Ditch heavy layout hierarchies. Implement specialized canvas painting loops for beautiful, lag-free mobile frames.",
    tag: "MobileEngineers",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600"
  },

  // CREATIVE (7-13)
  {
    title: "Interactive UI: Designing Glassmorphic Dashboards ✨🌌",
    description: "Blending translucent card grids and dynamic color backdrops to create high-contrast, premium interfaces that click.",
    tag: "UIInspiration",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "African Futurist Logo Redesign: Vectors & Moods 🐘🎨",
    description: "Co-authoring visual guidelines combining modern Swiss grids with ancestral geometries. Watch my process!",
    tag: "AncestralGrid",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Prototyping a Solar Tracking Flower 🎛️🌸",
    description: "Using responsive servos and light-dependent resistors to design a self-adjusting PV structure. Beautiful movement!",
    tag: "CreativeHardware",
    image: "https://images.unsplash.com/photo-1518173946687-a4c8a3833923?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Cinematic Drone Tour: Mombasa Tech Corridors 🌊🚁",
    description: "Gazing down at fiber landing hubs and massive regional optical routers. Where the subsea pipes start running inland.",
    tag: "MombasaVibe",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Interactive WebGL Fluid simulations: Coding Art 🧪🖌️",
    description: "Writing fragment shaders to capture local heat maps of server clusters. Beautiful dynamic colors in real-time.",
    tag: "CreativeCoding",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Tailwind Hacks: Custom Theme Animation Curves 🌀💻",
    description: "Bypassing boring CSS transitions. Creating elastic bezier presets directly inside the config for punchy micro-interactions.",
    tag: "CSSTricks",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Zero-Waste PCB Design: Multi-Layer Etching 🌍🔌",
    description: "Optimizing grounding layers dynamically to avoid copper sludge waste during physical milling runs. Eco-conscious tech.",
    tag: "GreenHardware",
    image: "https://images.unsplash.com/photo-1517055720413-6342e43551ff?auto=format&fit=crop&q=80&w=600"
  },

  // ENTERTAINING (14-19)
  {
    title: "The Battle of the Apprentices: 10-Min Puzzles ⚔️🧩",
    description: "Two Luanda juniors go head-to-head on our advanced cybersecurity puzzle. The tension in the room is legendary!",
    tag: "PuzzlesBattle",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "POV: You forgot to commit an API environment block 🙃💔",
    description: "A funny narrative showing the cascading chaos when your production keys point to the secure sandbox. True story!",
    tag: "DeveloperHumor",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "We automated our office coffee machine: Epic Success! ☕🤖",
    description: "Wiring a smart actuator to trigger real-time double espressos whenever an apprentice finishes a module.",
    tag: "ApprenticeHacks",
    image: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "My 3 AM debugging session: Live & Unfiltered 😴⌨️",
    description: "Watching a logical loop trace logs in slow motion to find one missing bracket. We've all been here, right?",
    tag: "NightShift",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Afrominds Luanda Hub Unboxing Ceremony 📦🎉",
    description: "Unparalleled excitement as we unpack regional gigabit terminal kits and premium training hardware for incoming mentors.",
    tag: "LuandaHubVibe",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "The Smart-Contract Electric Scooter test run! 🛴⚡",
    description: "Locking and unlocking local transit scooters instantly using GreenCoin payment callbacks. Watch me speed off!",
    tag: "GreenCoinTech",
    image: "https://images.unsplash.com/photo-1558244661-d248897f7bc4?auto=format&fit=crop&q=80&w=600"
  }
];

// Generates exactly 100 creators, each with exactly 20 pieces of content (totaling 2,000 reels)
export function generate2000Reels(): Reel[] {
  const result: Reel[] = [];
  
  CREATOR_SEEDS.forEach((creator, cIndex) => {
    const creatorId = `creator-${cIndex + 1}`;
    const avatar = getProfilePhoto(creator.gender as "m" | "f", creator.name);
    
    // For each creator, generate exactly 20 pieces of content
    for (let rIndex = 0; rIndex < 20; rIndex++) {
      const reelId = `reel-c${cIndex + 1}-r${rIndex + 1}`;
      
      // Select template deterministically so every piece of content is unique and fits the creator
      const templateIndex = (rIndex + cIndex) % CONTENT_TEMPLATES.length;
      const t = CONTENT_TEMPLATES[templateIndex];
      
      // Calculate realistic counts based on indices
      const views = 500 + ((cIndex * 123 + rIndex * 97) % 8500);
      const likes = Math.floor(views * (0.05 + ((rIndex * 7) % 15) / 100));
      
      // Generate some interesting contextual comments
      const sampleComments = [
        {
          id: `comment-${reelId}-1`,
          user: CREATOR_SEEDS[(cIndex + 1) % CREATOR_SEEDS.length].name,
          avatar: getProfilePhoto(CREATOR_SEEDS[(cIndex + 1) % CREATOR_SEEDS.length].gender as "m" | "f", CREATOR_SEEDS[(cIndex + 1) % CREATOR_SEEDS.length].name),
          text: `Incredible! Fills a major gap in my curriculum in ${creator.country}. Outstanding.`,
          time: "1h ago",
          likes: (rIndex + 3) % 10
        },
        {
          id: `comment-${reelId}-2`,
          user: CREATOR_SEEDS[(cIndex + 4) % CREATOR_SEEDS.length].name,
          avatar: getProfilePhoto(CREATOR_SEEDS[(cIndex + 4) % CREATOR_SEEDS.length].gender as "m" | "f", CREATOR_SEEDS[(cIndex + 4) % CREATOR_SEEDS.length].name),
          text: `Tested this pattern today at our training grid. Flawless execution. Thanks, ${creator.name}!`,
          time: "4h ago",
          likes: rIndex % 6
        },
        {
          id: `comment-${reelId}-3`,
          user: CREATOR_SEEDS[(cIndex + 9) % CREATOR_SEEDS.length].name,
          avatar: getProfilePhoto(CREATOR_SEEDS[(cIndex + 9) % CREATOR_SEEDS.length].gender as "m" | "f", CREATOR_SEEDS[(cIndex + 9) % CREATOR_SEEDS.length].name),
          text: "Such visual sophistication! Pure art.",
          time: "1d ago",
          likes: 2
        }
      ];

      result.push({
        id: reelId,
        creator: creator.name,
        avatar: avatar,
        title: `${t.title} (Part ${rIndex + 1})`,
        description: `${t.description} Distributed directly from our technology desk in ${creator.country}. [Demographic: ${creator.category} creator]`,
        videoThumb: t.image,
        likes: likes,
        views: views,
        tags: [t.tag, creator.country.replace(" ", ""), creator.category.replace(" ", "")],
        comments: sampleComments
      });
    }
  });

  return result;
}
