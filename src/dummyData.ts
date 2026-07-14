import { StudentEvent, EventCategory } from "./types";

export const CATEGORY_STYLES: Record<EventCategory, { gradient: string; icon: string; badgeBg: string; text: string }> = {
  [EventCategory.Internships]: {
    gradient: "from-red-600 via-amber-500 to-slate-950", // Stark Industries Iron Man
    icon: "",
    badgeBg: "bg-red-950/80 text-amber-400 border border-amber-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-amber-400"
  },
  [EventCategory.Hackathons]: {
    gradient: "from-red-600 via-blue-600 to-slate-950", // Spider-Man Web
    icon: "",
    badgeBg: "bg-red-950/80 text-red-400 border border-red-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-red-400"
  },
  [EventCategory.Bootcamps]: {
    gradient: "from-sky-600 via-blue-900 to-slate-950", // Thor Mjolnir Lightning
    icon: "",
    badgeBg: "bg-blue-950/80 text-sky-400 border border-sky-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-sky-400"
  },
  [EventCategory.Workshops]: {
    gradient: "from-emerald-600 via-green-800 to-slate-950", // Hulk Gamma
    icon: "",
    badgeBg: "bg-emerald-950/80 text-emerald-400 border border-emerald-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-emerald-400"
  },
  [EventCategory.Symposiums]: {
    gradient: "from-orange-600 via-red-800 to-slate-950", // Doctor Strange Magic
    icon: "",
    badgeBg: "bg-orange-950/80 text-orange-400 border border-orange-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-orange-400"
  },
  [EventCategory.CodingContests]: {
    gradient: "from-blue-700 via-red-600 to-slate-950", // Captain America Shield
    icon: "",
    badgeBg: "bg-blue-950/80 text-blue-400 border border-blue-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-blue-400"
  },
  [EventCategory.Webinars]: {
    gradient: "from-red-800 via-slate-900 to-slate-950", // Black Widow Stealth
    icon: "",
    badgeBg: "bg-zinc-900 text-red-500 border border-red-800/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-red-500"
  },
  [EventCategory.Networking]: {
    gradient: "from-blue-600 via-amber-500 to-slate-950", // Avengers Assemble
    icon: "",
    badgeBg: "bg-blue-950/80 text-amber-400 border border-amber-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-amber-400"
  },
  [EventCategory.Startups]: {
    gradient: "from-purple-800 via-indigo-950 to-slate-950", // Wakanda Vibranium
    icon: "",
    badgeBg: "bg-purple-950/80 text-purple-400 border border-purple-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-purple-400"
  },
  [EventCategory.PaperPresentations]: {
    gradient: "from-indigo-800 via-purple-900 to-slate-950", // Hawkeye Arrow
    icon: "",
    badgeBg: "bg-indigo-950/80 text-indigo-400 border border-indigo-500/50 font-bold uppercase tracking-widest italic text-[9px] px-2.5 py-1",
    text: "text-indigo-400"
  }
};

// export const INITIAL_EVENTS: StudentEvent[] = [
//   {
//     id: "1",
//     name: "Cyber Security Hackathon: CTF • VERSE",
//     category: EventCategory.Hackathons,
//     organizer: "Kalvium Dev Society",
//     description: "Get ready for the ultimate 48-hour cybersecurity challenge! CTF • VERSE pits the brightest security enthusiasts against realistic infrastructure vulnerabilities, reverse engineering puzzles, and cryptography challenges. Work in teams of up to 4 to capture flags, climb the real-time scoreboard, and win cash prizes up to $5,000. All skill levels are welcome, with dedicated tracks for beginners and advanced hackers.",
//     registrationLink: "https://kalvium.community/events/ctf-verse",
//     registrationEndDate: "2026-07-20",
//     eventStartDate: "2026-07-24",
//     eventEndDate: "2026-07-26",
//     bannerGradient: CATEGORY_STYLES[EventCategory.Hackathons].gradient,
//     subEvents: [
//       { name: "Symposium on Network Defense", type: "Symposium", posterUrl: "https://example.com/poster-symposium.jpg" },
//       { name: "Live Capture the Flag", type: "Coding Contest", posterUrl: "https://example.com/poster-ctf.jpg" },
//       { name: "Cyber Talent Showcase", type: "Talent Show", posterUrl: "https://example.com/poster-talent.jpg" }
//     ],
//     isUserUploaded: false
//   },
//   {
//     id: "2",
//     name: "Next-Gen AI & LLM Systems Internship",
//     category: EventCategory.Internships,
//     organizer: "Antigravity Research Labs",
//     description: "Looking for an immersive hands-on internship? Antigravity Research Labs is hiring Software Engineer Interns for a 6-month program starting Fall 2026. You will build and test state-of-the-art AI-powered applications, work closely with Senior Research Engineers, and contribute to open-source foundation model integrations. Remote-friendly, highly competitive stipend, and direct path to a full-time return offer.",
//     registrationLink: "https://antigravity.ai/careers/intern-nextgen",
//     registrationEndDate: "2026-07-31",
//     eventStartDate: "2026-09-01",
//     eventEndDate: "2027-02-28",
//     bannerGradient: CATEGORY_STYLES[EventCategory.Internships].gradient,
//     isUserUploaded: false
//   },
//   {
//     id: "3",
//     name: "Algorithmic Code Sprint: Elite 2026",
//     category: EventCategory.CodingContests,
//     organizer: "Google Developer Student Clubs",
//     description: "Test your speed, syntax, and spatial reasoning in our flagship 3-hour algorithmic coding contest! Featuring 8 problems ranging from basic array manipulation to complex graph theory and dynamic programming. Compete individually, write clean code, and stand a chance to win official tech gear, high-end mechanical keyboards, and exclusive internship interviews with top tech firms.",
//     registrationLink: "https://gdsc.community/events/elite-code-sprint",
//     registrationEndDate: "2026-07-15",
//     eventStartDate: "2026-07-18",
//     eventEndDate: "2026-07-18",
//     bannerGradient: CATEGORY_STYLES[EventCategory.CodingContests].gradient,
//     isUserUploaded: false
//   },
//   {
//     id: "4",
//     name: "Full-Stack Web Development Bootcamp",
//     category: EventCategory.Bootcamps,
//     organizer: "Kalvium Engineering Academy",
//     description: "A comprehensive, ultra-practical 4-week bootcamp designed to take your web development skills from base level to highly polished. Master modern React, advanced CSS layouts (Tailwind), Vite, serverless deployment, and robust backend integrations. Includes daily stand-ups, live code-alongs with industry veterans, and a capstone project reviewed by tech leads from unicorn startups.",
//     registrationLink: "https://kalvium.com/bootcamp/fullstack-v1",
//     registrationEndDate: "2026-08-05",
//     eventStartDate: "2026-08-10",
//     eventEndDate: "2026-09-07",
//     bannerGradient: CATEGORY_STYLES[EventCategory.Bootcamps].gradient,
//     isUserUploaded: false
//   },
//   {
//     id: "5",
//     name: "UI/UX Design Systems Workshop",
//     category: EventCategory.Workshops,
//     organizer: "Creative Tech Guild",
//     description: "Good design is a language. Join us for an intensive 4-hour hands-on workshop focused on building cohesive, scalable, and responsive design systems. Learn about typographic hierarchy, fluid layout grids, visual rhythm, micro-interactions, and setting up Figma variables for streamlined developer handoffs. Participants will build their own digital portfolio mockup during the workshop.",
//     registrationLink: "https://creativetech.guild/workshops/uiux-design",
//     registrationEndDate: "2026-07-12",
//     eventStartDate: "2026-07-14",
//     eventEndDate: "2026-07-14",
//     bannerGradient: CATEGORY_STYLES[EventCategory.Workshops].gradient,
//     isUserUploaded: false
//   },
//   {
//     id: "6",
//     name: "Decentralized Web & Startup Pitch Day",
//     category: EventCategory.Startups,
//     organizer: "Kalvium Ventures",
//     description: "Are you building the next big thing in tech, education, or healthcare? Pitch your startup or MVP to an expert panel of venture capitalists, angel investors, and seasoned founders. Get critical product-market-fit feedback, meet potential technical co-founders, and compete for a share of our $25,000 non-dilutive equity grant pool. Networking and appetizers will follow.",
//     registrationLink: "https://kalvium.ventures/pitch-day-2026",
//     registrationEndDate: "2026-08-15",
//     eventStartDate: "2026-08-20",
//     eventEndDate: "2026-08-20",
//     bannerGradient: CATEGORY_STYLES[EventCategory.Startups].gradient,
//     isUserUploaded: false
//   },
//   {
//     id: "7",
//     name: "National Student Research & Paper Symposium",
//     category: EventCategory.PaperPresentations,
//     organizer: "Faculty of Computer Science",
//     description: "Submit and present your research papers, capstone studies, or software engineering research at our annual National Symposium. Submissions are peer-reviewed by an esteemed committee of professors and researchers. Accepted papers will be published in the Digital Event Proceedings, and top presenters will receive prestigious Academic Excellence Awards.",
//     registrationLink: "https://cs.university.edu/symposium/call-for-papers",
//     registrationEndDate: "2026-08-01",
//     eventStartDate: "2026-08-25",
//     eventEndDate: "2026-08-27",
//     bannerGradient: CATEGORY_STYLES[EventCategory.PaperPresentations].gradient,
//     isUserUploaded: false
//   }
// ];


// import { useState, useEffect } from "react";
// import { StudentEvent, EventCategory, TabType } from "./types";
// import {  CATEGORY_STYLES } from "./dummyData";
// import EventCard from "./components/EventCard.tsx";
// import EventDetails from "./components/EventDetails.tsx";
// import UploadForm from "./components/UploadForm.tsx";
// import SplashScreen from "./components/SplashScreen.tsx";
// import MagicPortalTransition from "./components/MagicPortalTransition.tsx";
// import AboutHub from "./components/AboutHub.tsx";
// import InfinityStone from "./components/InfinityStone.tsx";
// import { Search, Plus,  FolderGit, Compass, Info,Shield,} from "lucide-react";
// import { motion, AnimatePresence } from "motion/react";

// export default function App() {
//   const [showSplashScreen, setShowSplashScreen] = useState(true);
//   const [showPortalTransition, setShowPortalTransition] = useState(false);

//   // Initialize state from LocalStorage
//   const [events, setEvents] = useState<StudentEvent[]>([]);
//   const [activeTab, setActiveTab] = useState<TabType>("all-events");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState<string>("All");
//   const [selectedEvent, setSelectedEvent] = useState<StudentEvent | null>(null);
//   const [eventToEdit, setEventToEdit] = useState<StudentEvent | null>(null);

//   // Status message state
//   const [toastMessage, setToastMessage] = useState<string | null>(null);

//  useEffect(() => {
//     const fetchEvents = async () => {
//         try {
//             const response = await getAllEvents();

//             setEvents(response.data);
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     fetchEvents();
// }, []);

//  

//   // Create or Update Event handler
//   const handleSaveEvent = (savedEventData: Omit<StudentEvent, "id"> & { id?: string }) => {
//     if (savedEventData.id) {
//       // Editing Mode
//       const updated = events.map((e) => 
//         e.id === savedEventData.id 
//           ? { ...e, ...savedEventData as StudentEvent } 
//           : e
//       );
//       saveEvents(updated);
//       showToast("Event successfully updated!");
//     } else {
//       const newEvent: StudentEvent = {
//         ...savedEventData,
//         id: `custom-${Date.now()}`
//       };
//       saveEvents([newEvent, ...events]);
//       showToast("New event published successfully!");
//     }

//     setEventToEdit(null);
//     setActiveTab("all-events");
//   };

//   // Delete event handler
//   const handleDeleteEvent = (id: string) => {
//     if (confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
//       const updated = events.filter((e) => e.id !== id);
//       saveEvents(updated);
//       showToast("Event deleted successfully!");
//     }
//   };

//   // Edit action trigger
//   const handleTriggerEdit = (event: StudentEvent) => {
//     setEventToEdit(event);
//     setActiveTab("upload-event");
//   };

//   // Filter and Search logic
//   const filteredEvents = events.filter((event) => {
//     const matchesSearch = 
//       event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       event.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       event.description.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesCategory = 
//       selectedCategory === "All" || 
//       event.category === selectedCategory;

//     return matchesSearch && matchesCategory;
//   });

//   // Sorting Logic
//   const sortedEvents = [...filteredEvents].sort((a, b) => {
//     // Default latest (based on start date descending or creation id)
//     return b.eventStartDate.localeCompare(a.eventStartDate);
//   });

//   if (showPortalTransition) {
//     return (
//       <MagicPortalTransition
//         isActive={showPortalTransition}
//         onComplete={() => setShowPortalTransition(false)}
//       />
//     );
//   }

//   if (showSplashScreen) {
//     return (
//       <SplashScreen
//         onEnter={() => {
//           setShowPortalTransition(true);
//           setShowSplashScreen(false);
//           sessionStorage.setItem("splash_dismissed", "true");
//         }}
//       />
//     );
//   }

//   return (
//     <div className="min-h-screen bg-brand-dark text-zinc-100 font-sans selection:bg-brand-red selection:text-white">
//       {/* Dynamic Toast System */}
//       <AnimatePresence>
//         {toastMessage && (
//           <motion.div
//             initial={{ opacity: 0, y: -50, scale: 0.9 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -20, scale: 0.95 }}
//             className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-950 border border-brand-red/40 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md"
//           >
//             <div className="h-2 w-2 rounded-full bg-brand-red animate-pulse" />
//             <span className="text-xs font-semibold text-white tracking-wide uppercase font-mono">{toastMessage}</span>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Futuristic Background Grids and Orbs with Spiderweb overlay */}
//       <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
//         {/* Subtle grid pattern */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
        
//         {/* Spiderweb SVG / CSS graphic effect */}
//         <div 
//           className="absolute inset-0 opacity-[0.03]"
//           style={{
//             backgroundImage: `
//               radial-gradient(circle, transparent 20%, #ffffff 20%, #ffffff 21%, transparent 21%),
//               radial-gradient(circle, transparent 40%, #ffffff 40%, #ffffff 41%, transparent 41%),
//               radial-gradient(circle, transparent 60%, #ffffff 60%, #ffffff 61%, transparent 61%),
//               radial-gradient(circle, transparent 80%, #ffffff 80%, #ffffff 81%, transparent 81%),
//               linear-gradient(0deg, transparent 49%, #ffffff 49%, #ffffff 51%, transparent 51%),
//               linear-gradient(90deg, transparent 49%, #ffffff 49%, #ffffff 51%, transparent 51%)
//             `,
//             backgroundSize: '240px 240px',
//             backgroundPosition: 'center center'
//           }}
//         />

//         {/* Glowing cyber spheres */}
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-brand-red/10 rounded-full blur-[120px] opacity-40" />
//         <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-brand-blue/10 rounded-full blur-[100px] opacity-30" />
//       </div>

//       {/* Interactive Top Notification Banner - Glowing Orange for Soul Stone */}
//       <div className="hidden md:block relative z-10 bg-slate-950 border-b-4 border-orange-500 py-2.5 px-4 text-center" style={{ boxShadow: '0 4px 25px rgba(249, 115, 22, 0.35)' }}>
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold tracking-wider text-orange-500 font-mono uppercase">
//           <div className="flex items-center justify-center gap-2 pl-16">
//             <Shield className="h-4 w-4 text-brand-blue animate-pulse" />
//             <span className="text-white">S.H.I.E.L.D.</span>
//           </div>

//           {/* Soul Stone (Orange) - Bigger size, No text label */}
//           <div className="absolute top-2 left-4 z-30 select-none pointer-events-auto">
//             <InfinityStone type="soul" size={55} />
//           </div>

//           <button 
//             id="btn-trigger-splash"
//             onClick={() => {
//               sessionStorage.removeItem("splash_dismissed");
//               setShowSplashScreen(true);
//             }}
//             className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-600/10 border border-orange-600/40 hover:bg-orange-600 hover:text-white text-[10px] text-orange-400 font-bold tracking-widest transition-all cursor-pointer font-sans"
//           >
//             <span>HULK SMASH</span>
//           </button>
//         </div>
//       </div>

//       {/* Primary Header & Logo Area */}
//       <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-4 sm:pb-6">
        
//         {/* Comic/Avengers Branding Block */}
//         <div className="text-center space-y-2 sm:space-y-4 mb-4 sm:mb-8">
//           <motion.div 
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             className="inline-block relative"
//           >
//             {/* Red & Blue comic frame border */}
//             <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-blue-600 to-amber-500 rounded-lg sm:rounded-2xl blur-lg opacity-40 -z-10" />
//             <div className="bg-slate-950 border-2 sm:border-4 border-red-600 rounded-lg sm:rounded-2xl px-3 sm:px-6 py-2.5 sm:py-4 md:px-10 md:py-6 shadow-2xl relative overflow-hidden">
//               {/* Web accent in the logo box */}
//               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
              
//               <h2 className="font-display text-2xl sm:text-4xl md:text-7xl font-black text-white tracking-tighter leading-none uppercase select-none flex items-center justify-center gap-2 sm:gap-3 md:gap-5">
//                 <span className="text-red-500">EVENT</span>
//                 <span className="inline-flex items-center justify-center align-middle relative -top-0.1">
//                   <InfinityStone type="space" size={75} className="hidden md:block" interactive={true} />
//                 </span>
//                 <span className="text-white">VERSE</span>
//               </h2>
            
//             </div>
//           </motion.div>
//         </div>

//         {/* Global Navigation Tabs - Optimized for mobile viewports using an elegant 3-column grid */}
//         <div className="flex items-center justify-center mt-3 sm:mt-6 md:mt-12 w-full max-w-4xl mx-auto">
//           <nav className="grid grid-cols-3 gap-0.5 sm:gap-1 md:flex md:flex-row items-center md:gap-3 p-1 sm:p-1.5 md:p-2 rounded-lg sm:rounded-2xl md:rounded-3xl bg-brand-slate border border-white/[0.04] shadow-2xl w-full">
//             <button
//               id="tab-all-events"
//               onClick={() => {
//                 setActiveTab("all-events");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "all-events" && !selectedEvent
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Compass className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">EXPLORE</span>
//             </button>

//             <button
//               id="tab-upload"
//               onClick={() => {
//                 setActiveTab("upload-event");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "upload-event"
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Plus className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">UPLOAD</span>
//             </button>

//             <button
//               id="tab-about-hub"
//               onClick={() => {
//                 setActiveTab("about-hub");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "about-hub" && !selectedEvent
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Info className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">CREATOR</span>
//             </button>
//           </nav>
//         </div>
//       </header>

//       {/* Main Container Section */}
//       <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
//         <AnimatePresence mode="wait">
//           {/* 1. Detail View Mode */}
//           {selectedEvent ? (
//             <EventDetails 
//               key="details"
//               event={selectedEvent} 
//               onBack={() => setSelectedEvent(null)} 
//             />
//           ) : activeTab === "upload-event" ? (
//             /* 2. Upload / Edit Form View */
//             <UploadForm
//               key="upload"
//               onSave={handleSaveEvent}
//               onCancel={() => {
//                 setEventToEdit(null);
//                 setActiveTab("all-events");
//               }}
//               eventToEdit={eventToEdit}
//             />
//           ) : activeTab === "about-hub" ? (
//             /* 3. About Hub Page */
//             <AboutHub
//               key="about"
//               onExplore={() => setActiveTab("all-events")}
//             />
//           ) : (
//              /* 4. Event List Board (Explore) */
//             <motion.div
//               key="listing"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="space-y-4 sm:space-y-6 md:space-y-8"
//             >
//               {/* Search, Filter & Sort Controls Grid - Responsive paddings */}
//               <div className="p-3 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl bg-brand-slate border border-white/[0.04] shadow-xl space-y-2.5 sm:space-y-3 md:space-y-4">
//                 <div className="w-full">
//                   {/* Input with search icon */}
//                   <div className="relative w-full">
//                     <Search className="absolute left-2.5 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-zinc-500 shrink-0" />
//                     <input
//                       id="search-input"
//                       type="text"
//                       placeholder="Search..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full pl-8 sm:pl-9 md:pl-11 pr-3 sm:pr-4 py-2 sm:py-2.5 md:py-3 bg-zinc-950 border border-white/[0.06] focus:border-brand-red/50 rounded-lg sm:rounded-lg md:rounded-2xl text-[11px] sm:text-xs md:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
//                     />
//                   </div>
//                 </div>

//                 {/* Bottom Row: Quick Category Filter Pills */}
//                 <div className="border-t border-white/[0.03] pt-2 sm:pt-2.5 md:pt-3">
//                   <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 md:gap-2 w-full">
//                     <button
//                       id="filter-cat-all"
//                       onClick={() => setSelectedCategory("All")}
//                       className={`px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[7px] sm:text-[8px] md:text-xs font-bold font-display uppercase tracking-wider whitespace-nowrap transition-all flex-shrink-0 ${
//                         selectedCategory === "All"
//                           ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                           : "bg-zinc-950/60 text-slate-400 hover:text-white border border-white/[0.03]"
//                       }`}
//                     >
//                       ALL
//                     </button>

//                     {Object.values(EventCategory).map((cat) => {
//                       const isSelected = selectedCategory === cat;
//                       const abbr = cat.substring(0, 4).toUpperCase();
//                       return (
//                         <button
//                           key={cat}
//                           id={`filter-cat-${cat.replace(/\s+/g, "-").toLowerCase()}`}
//                           onClick={() => setSelectedCategory(cat)}
//                           className={`px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded-lg sm:rounded-lg md:rounded-xl text-[7px] sm:text-[8px] md:text-xs font-bold font-display uppercase tracking-wider whitespace-nowrap flex items-center gap-0.5 transition-all flex-shrink-0 ${
//                             isSelected
//                               ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                               : "bg-zinc-950/60 text-slate-400 hover:text-white border border-white/[0.03]"
//                           }`}
//                           title={cat}
//                         >
//                           <span className="hidden sm:inline">{cat}</span>
//                           <span className="sm:hidden">{abbr}</span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>

//               {/* Grid of Event Cards */}
//               {sortedEvents.length === 0 ? (
//                 /* Empty State Block */
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   id="empty-state-container"
//                   className="p-6 sm:p-8 md:p-12 text-center rounded-2xl sm:rounded-3xl border border-dashed border-white/[0.08] bg-brand-slate max-w-md mx-auto space-y-3 sm:space-y-4"
//                 >
//                   <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-zinc-900 flex items-center justify-center mx-auto text-zinc-600">
//                     <FolderGit className="h-5 w-5 sm:h-6 sm:w-6" />
//                   </div>
//                   <h3 className="font-display text-sm sm:text-md font-bold text-white tracking-wide uppercase">
//                     No matching events found
//                   </h3>
//                   <p className="text-zinc-500 text-[11px] sm:text-xs">
//                     We couldn't find any events matching your filters. Try refining your search.
//                   </p>
//                   <button
//                     id="btn-reset-filters"
//                     onClick={() => {
//                       setSearchQuery("");
//                       setSelectedCategory("All");
//                     }}
//                     className="px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-red hover:bg-red-700 text-slate-950 font-display text-[9px] sm:text-[10px] font-bold tracking-widest rounded-lg sm:rounded-xl transition-colors uppercase"
//                   >
//                     RESET FILTERS
//                   </button>
//                 </motion.div>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//                   <AnimatePresence>
//                     {sortedEvents.map((event) => (
//                       <EventCard
//                         key={event.id}
//                         event={event}
//                         onViewDetails={(evt) => setSelectedEvent(evt)}
//                         onEdit={handleTriggerEdit}
//                         onDelete={handleDeleteEvent}
//                         isMyEventPage={activeTab === "my-events"}
//                       />
//                     ))}
//                   </AnimatePresence>
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

//       {/* Cybernetic Footer */}
    
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import { StudentEvent, EventCategory, TabType } from "./types";
// import { CATEGORY_STYLES } from "./dummyData";
// import EventCard from "./components/EventCard.tsx";
// import EventDetails from "./components/EventDetails.tsx";
// import UploadForm from "./components/UploadForm.tsx";
// import SplashScreen from "./components/SplashScreen.tsx";
// import MagicPortalTransition from "./components/MagicPortalTransition.tsx";
// import AboutHub from "./components/AboutHub.tsx";
// import InfinityStone from "./components/InfinityStone.tsx";
// import { Search, Plus,  FolderGit, Compass, Info,Shield,} from "lucide-react";
// import { motion, AnimatePresence } from "motion/react";

// export default function App() {
//   const [showSplashScreen, setShowSplashScreen] = useState(true);
//   const [showPortalTransition, setShowPortalTransition] = useState(false);

//   const API_BASE_URL = "http://localhost:3000/api/events";

//   const [events, setEvents] = useState<StudentEvent[]>([]);
//   const [activeTab, setActiveTab] = useState<TabType>("all-events");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState<string>("All");
//   const [selectedEvent, setSelectedEvent] = useState<StudentEvent | null>(null);
//   const [eventToEdit, setEventToEdit] = useState<StudentEvent | null>(null);

//   // Status message state
//   const [toastMessage, setToastMessage] = useState<string | null>(null);

//   const normalizeEvent = (item: any): StudentEvent => ({
//     ...item,
//     id: item._id || item.id,
//     name: item.name || "Untitled Event",
//     category: item.category || EventCategory.Workshops,
//     organizer: item.organizer || "Unknown Organizer",
//     description: item.description || "",
//     registrationLink: item.registrationLink || "",
//     registrationEndDate: item.registrationEndDate || "",
//     eventStartDate: item.eventStartDate || "",
//     eventEndDate: item.eventEndDate || "",
//     bannerGradient:
//       item.bannerGradient ||
//       CATEGORY_STYLES[item.category as EventCategory]?.gradient ||
//       CATEGORY_STYLES[EventCategory.Workshops].gradient,
//     isUserUploaded: item.isUserUploaded ?? true,
//     posterUrl: item.posterUrl,
//     subEvents: item.subEvents ?? [],
//   });

//   useEffect(() => {
//     const loadEvents = async () => {
//       try {
//         const response = await fetch(API_BASE_URL);
//         if (!response.ok) throw new Error("Failed to fetch events");

//         const result = await response.json();
//         const list = Array.isArray(result?.data) ? result.data : Array.isArray(result) ? result : [];
//         const normalizedEvents = list.map(normalizeEvent);

//         setEvents(normalizedEvents.length > 0 ? normalizedEvents : INITIAL_EVENTS);
//       } catch (error) {
//         console.error("Backend fetch failed:", error);
//       }
//     };

//     void loadEvents();
//   }, []);

//   const showToast = (msg: string) => {
//     setToastMessage(msg);
//     setTimeout(() => {
//       setToastMessage(null);
//     }, 4000);
//   };

//   // Create or Update Event handler
//   const handleSaveEvent = async (savedEventData: Omit<StudentEvent, "id"> & { id?: string }) => {
//     try {
//       const payload = {
//         ...savedEventData,
//         type: "individual",
//         posterUrl: savedEventData.posterUrl || "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
//         subEvents: (savedEventData.subEvents ?? []).map((subEvent) => ({
//           ...subEvent,
//           posterUrl: subEvent.posterUrl || "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
//         })),
//       };

//       if (savedEventData.id) {
//         const response = await fetch(`${API_BASE_URL}/${savedEventData.id}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         });

//         if (!response.ok) throw new Error("Could not update event");
//         const result = await response.json();
//         const updatedEvent = normalizeEvent(result?.data ?? result);

//         setEvents((prev) => prev.map((event) => (event.id === savedEventData.id ? updatedEvent : event)));
//         showToast("Event successfully updated!");
//       } else {
//         const response = await fetch(`${API_BASE_URL}/add`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         });

//         if (!response.ok) throw new Error("Could not create event");
//         const result = await response.json();
//         const createdEvent = normalizeEvent(result?.data ?? result);

//         setEvents((prev) => [createdEvent, ...prev]);
//         showToast("New event published successfully!");
//       }
//     } catch (error) {
//       console.error("Event save failed:", error);
//       showToast("Could not sync event with backend.");
//     }

//     setEventToEdit(null);
//     setActiveTab("all-events");
//   };

//   // Delete event handler
//   const handleDeleteEvent = async (id: string) => {
//     if (confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
//       try {
//         const response = await fetch(`${API_BASE_URL}/del/${id}`, {
//           method: "DELETE",
//         });

//         if (!response.ok) throw new Error("Could not delete event");

//         setEvents((prev) => prev.filter((event) => event.id !== id));
//         showToast("Event deleted successfully!");
//       } catch (error) {
//         console.error("Event delete failed:", error);
//         showToast("Could not delete event from backend.");
//       }
//     }
//   };

//   // Edit action trigger
//   const handleTriggerEdit = (event: StudentEvent) => {
//     setEventToEdit(event);
//     setActiveTab("upload-event");
//   };

//   // Filter and Search logic
//   const filteredEvents = events.filter((event) => {
//     const matchesSearch = 
//       event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       event.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       event.description.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesCategory = 
//       selectedCategory === "All" || 
//       event.category === selectedCategory;

//     return matchesSearch && matchesCategory;
//   });

//   // Sorting Logic
//   const sortedEvents = [...filteredEvents].sort((a, b) => {
//     // Default latest (based on start date descending or creation id)
//     return b.eventStartDate.localeCompare(a.eventStartDate);
//   });

//   if (showPortalTransition) {
//     return (
//       <MagicPortalTransition
//         isActive={showPortalTransition}
//         onComplete={() => setShowPortalTransition(false)}
//       />
//     );
//   }

//   if (showSplashScreen) {
//     return (
//       <SplashScreen
//         onEnter={() => {
//           setShowPortalTransition(true);
//           setShowSplashScreen(false);
//           sessionStorage.setItem("splash_dismissed", "true");
//         }}
//       />
//     );
//   }

//   return (
//     <div className="min-h-screen bg-brand-dark text-zinc-100 font-sans selection:bg-brand-red selection:text-white">
//       {/* Dynamic Toast System */}
//       <AnimatePresence>
//         {toastMessage && (
//           <motion.div
//             initial={{ opacity: 0, y: -50, scale: 0.9 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -20, scale: 0.95 }}
//             className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-950 border border-brand-red/40 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md"
//           >
//             <div className="h-2 w-2 rounded-full bg-brand-red animate-pulse" />
//             <span className="text-xs font-semibold text-white tracking-wide uppercase font-mono">{toastMessage}</span>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Futuristic Background Grids and Orbs with Spiderweb overlay */}
//       <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
//         {/* Subtle grid pattern */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
        
//         {/* Spiderweb SVG / CSS graphic effect */}
//         <div 
//           className="absolute inset-0 opacity-[0.03]"
//           style={{
//             backgroundImage: `
//               radial-gradient(circle, transparent 20%, #ffffff 20%, #ffffff 21%, transparent 21%),
//               radial-gradient(circle, transparent 40%, #ffffff 40%, #ffffff 41%, transparent 41%),
//               radial-gradient(circle, transparent 60%, #ffffff 60%, #ffffff 61%, transparent 61%),
//               radial-gradient(circle, transparent 80%, #ffffff 80%, #ffffff 81%, transparent 81%),
//               linear-gradient(0deg, transparent 49%, #ffffff 49%, #ffffff 51%, transparent 51%),
//               linear-gradient(90deg, transparent 49%, #ffffff 49%, #ffffff 51%, transparent 51%)
//             `,
//             backgroundSize: '240px 240px',
//             backgroundPosition: 'center center'
//           }}
//         />

//         {/* Glowing cyber spheres */}
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-brand-red/10 rounded-full blur-[120px] opacity-40" />
//         <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-brand-blue/10 rounded-full blur-[100px] opacity-30" />
//       </div>

//       {/* Interactive Top Notification Banner - Glowing Orange for Soul Stone */}
//       <div className="hidden md:block relative z-10 bg-slate-950 border-b-4 border-orange-500 py-2.5 px-4 text-center" style={{ boxShadow: '0 4px 25px rgba(249, 115, 22, 0.35)' }}>
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold tracking-wider text-orange-500 font-mono uppercase">
//           <div className="flex items-center justify-center gap-2 pl-16">
//             <Shield className="h-4 w-4 text-brand-blue animate-pulse" />
//             <span className="text-white">S.H.I.E.L.D.</span>
//           </div>

//           {/* Soul Stone (Orange) - Bigger size, No text label */}
//           <div className="absolute top-2 left-4 z-30 select-none pointer-events-auto">
//             <InfinityStone type="soul" size={55} />
//           </div>

//           <button 
//             id="btn-trigger-splash"
//             onClick={() => {
//               sessionStorage.removeItem("splash_dismissed");
//               setShowSplashScreen(true);
//             }}
//             className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-600/10 border border-orange-600/40 hover:bg-orange-600 hover:text-white text-[10px] text-orange-400 font-bold tracking-widest transition-all cursor-pointer font-sans"
//           >
//             <span>HULK SMASH</span>
//           </button>
//         </div>
//       </div>

//       {/* Primary Header & Logo Area */}
//       <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-4 sm:pb-6">
        
//         {/* Comic/Avengers Branding Block */}
//         <div className="text-center space-y-2 sm:space-y-4 mb-4 sm:mb-8">
//           <motion.div 
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             className="inline-block relative"
//           >
//             {/* Red & Blue comic frame border */}
//             <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-blue-600 to-amber-500 rounded-lg sm:rounded-2xl blur-lg opacity-40 -z-10" />
//             <div className="bg-slate-950 border-2 sm:border-4 border-red-600 rounded-lg sm:rounded-2xl px-3 sm:px-6 py-2.5 sm:py-4 md:px-10 md:py-6 shadow-2xl relative overflow-hidden">
//               {/* Web accent in the logo box */}
//               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
              
//               <h2 className="font-display text-2xl sm:text-4xl md:text-7xl font-black text-white tracking-tighter leading-none uppercase select-none flex items-center justify-center gap-2 sm:gap-3 md:gap-5">
//                 <span className="text-red-500">EVENT</span>
//                 <span className="inline-flex items-center justify-center align-middle relative -top-0.1">
//                   <InfinityStone type="space" size={75} className="hidden md:block" interactive={true} />
//                 </span>
//                 <span className="text-white">VERSE</span>
//               </h2>
            
//             </div>
//           </motion.div>
//         </div>

//         {/* Global Navigation Tabs - Optimized for mobile viewports using an elegant 3-column grid */}
//         <div className="flex items-center justify-center mt-3 sm:mt-6 md:mt-12 w-full max-w-4xl mx-auto">
//           <nav className="grid grid-cols-3 gap-0.5 sm:gap-1 md:flex md:flex-row items-center md:gap-3 p-1 sm:p-1.5 md:p-2 rounded-lg sm:rounded-2xl md:rounded-3xl bg-brand-slate border border-white/[0.04] shadow-2xl w-full">
//             <button
//               id="tab-all-events"
//               onClick={() => {
//                 setActiveTab("all-events");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "all-events" && !selectedEvent
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Compass className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">EXPLORE</span>
//             </button>

//             <button
//               id="tab-upload"
//               onClick={() => {
//                 setActiveTab("upload-event");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "upload-event"
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Plus className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">UPLOAD</span>
//             </button>

//             <button
//               id="tab-about-hub"
//               onClick={() => {
//                 setActiveTab("about-hub");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "about-hub" && !selectedEvent
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Info className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">CREATOR</span>
//             </button>
//           </nav>
//         </div>
//       </header>

//       {/* Main Container Section */}
//       <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
//         <AnimatePresence mode="wait">
//           {/* 1. Detail View Mode */}
//           {selectedEvent ? (
//             <EventDetails 
//               key="details"
//               event={selectedEvent} 
//               onBack={() => setSelectedEvent(null)} 
//             />
//           ) : activeTab === "upload-event" ? (
//             /* 2. Upload / Edit Form View */
//             <UploadForm
//               key="upload"
//               onSave={handleSaveEvent}
//               onCancel={() => {
//                 setEventToEdit(null);
//                 setActiveTab("all-events");
//               }}
//               eventToEdit={eventToEdit}
//             />
//           ) : activeTab === "about-hub" ? (
//             /* 3. About Hub Page */
//             <AboutHub
//               key="about"
//               onExplore={() => setActiveTab("all-events")}
//             />
//           ) : (
//              /* 4. Event List Board (Explore) */
//             <motion.div
//               key="listing"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="space-y-4 sm:space-y-6 md:space-y-8"
//             >
//               {/* Search, Filter & Sort Controls Grid - Responsive paddings */}
//               <div className="p-3 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl bg-brand-slate border border-white/[0.04] shadow-xl space-y-2.5 sm:space-y-3 md:space-y-4">
//                 <div className="w-full">
//                   {/* Input with search icon */}
//                   <div className="relative w-full">
//                     <Search className="absolute left-2.5 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-zinc-500 shrink-0" />
//                     <input
//                       id="search-input"
//                       type="text"
//                       placeholder="Search..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full pl-8 sm:pl-9 md:pl-11 pr-3 sm:pr-4 py-2 sm:py-2.5 md:py-3 bg-zinc-950 border border-white/[0.06] focus:border-brand-red/50 rounded-lg sm:rounded-lg md:rounded-2xl text-[11px] sm:text-xs md:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
//                     />
//                   </div>
//                 </div>

//                 {/* Bottom Row: Quick Category Filter Pills */}
//                 <div className="border-t border-white/[0.03] pt-2 sm:pt-2.5 md:pt-3">
//                   <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 md:gap-2 w-full">
//                     <button
//                       id="filter-cat-all"
//                       onClick={() => setSelectedCategory("All")}
//                       className={`px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[7px] sm:text-[8px] md:text-xs font-bold font-display uppercase tracking-wider whitespace-nowrap transition-all flex-shrink-0 ${
//                         selectedCategory === "All"
//                           ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                           : "bg-zinc-950/60 text-slate-400 hover:text-white border border-white/[0.03]"
//                       }`}
//                     >
//                       ALL
//                     </button>

//                     {Object.values(EventCategory).map((cat) => {
//                       const isSelected = selectedCategory === cat;
//                       const abbr = cat.substring(0, 4).toUpperCase();
//                       return (
//                         <button
//                           key={cat}
//                           id={`filter-cat-${cat.replace(/\s+/g, "-").toLowerCase()}`}
//                           onClick={() => setSelectedCategory(cat)}
//                           className={`px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded-lg sm:rounded-lg md:rounded-xl text-[7px] sm:text-[8px] md:text-xs font-bold font-display uppercase tracking-wider whitespace-nowrap flex items-center gap-0.5 transition-all flex-shrink-0 ${
//                             isSelected
//                               ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                               : "bg-zinc-950/60 text-slate-400 hover:text-white border border-white/[0.03]"
//                           }`}
//                           title={cat}
//                         >
//                           <span className="hidden sm:inline">{cat}</span>
//                           <span className="sm:hidden">{abbr}</span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>

//               {/* Grid of Event Cards */}
//               {sortedEvents.length === 0 ? (
//                 /* Empty State Block */
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   id="empty-state-container"
//                   className="p-6 sm:p-8 md:p-12 text-center rounded-2xl sm:rounded-3xl border border-dashed border-white/[0.08] bg-brand-slate max-w-md mx-auto space-y-3 sm:space-y-4"
//                 >
//                   <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-zinc-900 flex items-center justify-center mx-auto text-zinc-600">
//                     <FolderGit className="h-5 w-5 sm:h-6 sm:w-6" />
//                   </div>
//                   <h3 className="font-display text-sm sm:text-md font-bold text-white tracking-wide uppercase">
//                     No matching events found
//                   </h3>
//                   <p className="text-zinc-500 text-[11px] sm:text-xs">
//                     We couldn't find any events matching your filters. Try refining your search.
//                   </p>
//                   <button
//                     id="btn-reset-filters"
//                     onClick={() => {
//                       setSearchQuery("");
//                       setSelectedCategory("All");
//                     }}
//                     className="px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-red hover:bg-red-700 text-slate-950 font-display text-[9px] sm:text-[10px] font-bold tracking-widest rounded-lg sm:rounded-xl transition-colors uppercase"
//                   >
//                     RESET FILTERS
//                   </button>
//                 </motion.div>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//                   <AnimatePresence>
//                     {sortedEvents.map((event) => (
//                       <EventCard
//                         key={event.id}
//                         event={event}
//                         onViewDetails={(evt) => setSelectedEvent(evt)}
//                         onEdit={handleTriggerEdit}
//                         onDelete={handleDeleteEvent}
//                         isMyEventPage={activeTab === "my-events"}
//                       />
//                     ))}
//                   </AnimatePresence>
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

//       {/* Cybernetic Footer */}
    
//     </div>
//   );
// }





// import { useState, useEffect } from "react";
// import { StudentEvent, EventCategory, TabType } from "./types";
// import {  CATEGORY_STYLES } from "./dummyData";
// import EventCard from "./components/EventCard.tsx";
// import EventDetails from "./components/EventDetails.tsx";
// import UploadForm from "./components/UploadForm.tsx";
// import SplashScreen from "./components/SplashScreen.tsx";
// import MagicPortalTransition from "./components/MagicPortalTransition.tsx";
// import AboutHub from "./components/AboutHub.tsx";
// import InfinityStone from "./components/InfinityStone.tsx";
// import { Search, Plus,  FolderGit, Compass, Info,Shield,} from "lucide-react";
// import { motion, AnimatePresence } from "motion/react";
// import { getAllEvents ,createEvent , updateEvent  ,deleteEvent } from "./services/eventService.ts";


// export default function App() {
//   const [showSplashScreen, setShowSplashScreen] = useState(true);
//   const [showPortalTransition, setShowPortalTransition] = useState(false);

//   // Initialize state from LocalStorage
//   const [events, setEvents] = useState<StudentEvent[]>([]);
//   const [activeTab, setActiveTab] = useState<TabType>("all-events");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState<string>("All");
//   const [selectedEvent, setSelectedEvent] = useState<StudentEvent | null>(null);
//   const [eventToEdit, setEventToEdit] = useState<StudentEvent | null>(null);

//   // Status message state
//   const [toastMessage, setToastMessage] = useState<string | null>(null);

//   const normalizeEvent = (item: any): StudentEvent => ({
//   ...item,

//   id: item._id || item.id,

//   name: item.name || "Untitled Event",

//   category: item.category || EventCategory.Workshops,

//   organizer: item.organizer || "Unknown Organizer",

//   description: item.description || "",

//   registrationLink: item.registrationLink || "",

//   registrationEndDate: item.registrationEndDate || "",

//   eventStartDate: item.eventStartDate || "",

//   eventEndDate: item.eventEndDate || "",

//   bannerGradient:
//     item.bannerGradient ||
//     CATEGORY_STYLES[item.category as EventCategory]?.gradient ||
//     CATEGORY_STYLES[EventCategory.Workshops].gradient,

//   isUserUploaded: item.isUserUploaded ?? true,

//   posterUrl: item.posterUrl,

//   subEvents: item.subEvents ?? [],
// });


// const loadEvents = async () =>{
//   try {
//     const response = await getAllEvents();
// setEvents(response.data.map(normalizeEvent));
//   }catch(error){
// console.error(error);
//   }
// }


// useEffect(() => {
//   loadEvents();
// }, []);



//   const showToast = (msg: string) => {
//     setToastMessage(msg);
//     setTimeout(() => {
//       setToastMessage(null);
//     }, 4000);
//   };

//   // Create or Update Event handler
// const handleSaveEvent = async (
//   savedEventData: Omit<StudentEvent, "id"> & { id?: string }
// ) => {

//   if (savedEventData.id) {

//     await updateEvent(savedEventData.id, savedEventData);

//     await loadEvents();

//     showToast("Event successfully updated!");

//   } else {

//     await createEvent(savedEventData);

//     await loadEvents();

//     showToast("New event published successfully!");

//   }

//   setEventToEdit(null);

//   setActiveTab("all-events");
// };

//   // Delete event handler
// const handleDeleteEvent = async (id: string) => {

//     if (!confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
//         return;
//     }

//     try {

//         await deleteEvent(id);

//         await loadEvents();

//         showToast("Event deleted successfully!");

//     } catch (error) {

//         console.error(error);

//         showToast("Failed to delete event.");

//     }
// };
//   // Edit action trigger
//   const handleTriggerEdit = (event: StudentEvent) => {
//     setEventToEdit(event);
//     setActiveTab("upload-event");
//   };

//   // Filter and Search logic
//   const filteredEvents = events.filter((event) => {
//     const matchesSearch = 
//       event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       event.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       event.description.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesCategory = 
//       selectedCategory === "All" || 
//       event.category === selectedCategory;

//     return matchesSearch && matchesCategory;
//   });

//   // Sorting Logic
//   const sortedEvents = [...filteredEvents].sort((a, b) => {
//     // Default latest (based on start date descending or creation id)
//     return b.eventStartDate.localeCompare(a.eventStartDate);
//   });

//   if (showPortalTransition) {
//     return (
//       <MagicPortalTransition
//         isActive={showPortalTransition}
//         onComplete={() => setShowPortalTransition(false)}
//       />
//     );
//   }

//  if (showSplashScreen) {
//     return (
//       <SplashScreen
//         onEnter={() => {
//           setShowPortalTransition(true);
//           setShowSplashScreen(false);
//           sessionStorage.setItem("splash_dismissed", "true");
//         }}
//       />
//     );
//   }

//   return (
//     <div className="min-h-screen bg-brand-dark text-zinc-100 font-sans selection:bg-brand-red selection:text-white">
//       {/* Dynamic Toast System */}
//       <AnimatePresence>
//         {toastMessage && (
//           <motion.div
//             initial={{ opacity: 0, y: -50, scale: 0.9 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -20, scale: 0.95 }}
//             className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-950 border border-brand-red/40 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md"
//           >
//             <div className="h-2 w-2 rounded-full bg-brand-red animate-pulse" />
//             <span className="text-xs font-semibold text-white tracking-wide uppercase font-mono">{toastMessage}</span>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Futuristic Background Grids and Orbs with Spiderweb overlay */}
//       <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
//         {/* Subtle grid pattern */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
        
//         {/* Spiderweb SVG / CSS graphic effect */}
//         <div 
//           className="absolute inset-0 opacity-[0.03]"
//           style={{
//             backgroundImage: `
//               radial-gradient(circle, transparent 20%, #ffffff 20%, #ffffff 21%, transparent 21%),
//               radial-gradient(circle, transparent 40%, #ffffff 40%, #ffffff 41%, transparent 41%),
//               radial-gradient(circle, transparent 60%, #ffffff 60%, #ffffff 61%, transparent 61%),
//               radial-gradient(circle, transparent 80%, #ffffff 80%, #ffffff 81%, transparent 81%),
//               linear-gradient(0deg, transparent 49%, #ffffff 49%, #ffffff 51%, transparent 51%),
//               linear-gradient(90deg, transparent 49%, #ffffff 49%, #ffffff 51%, transparent 51%)
//             `,
//             backgroundSize: '240px 240px',
//             backgroundPosition: 'center center'
//           }}
//         />

//         {/* Glowing cyber spheres */}
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-brand-red/10 rounded-full blur-[120px] opacity-40" />
//         <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-brand-blue/10 rounded-full blur-[100px] opacity-30" />
//       </div>

//       {/* Interactive Top Notification Banner - Glowing Orange for Soul Stone */}
//       <div className="hidden md:block relative z-10 bg-slate-950 border-b-4 border-orange-500 py-2.5 px-4 text-center" style={{ boxShadow: '0 4px 25px rgba(249, 115, 22, 0.35)' }}>
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold tracking-wider text-orange-500 font-mono uppercase">
//           <div className="flex items-center justify-center gap-2 pl-16">
//             <Shield className="h-4 w-4 text-brand-blue animate-pulse" />
//             <span className="text-white">S.H.I.E.L.D.</span>
//           </div>

//           {/* Soul Stone (Orange) - Bigger size, No text label */}
//           <div className="absolute top-2 left-4 z-30 select-none pointer-events-auto">
//             <InfinityStone type="soul" size={55} />
//           </div>

//           <button 
//             id="btn-trigger-splash"
//             onClick={() => {
//               sessionStorage.removeItem("splash_dismissed");
//               setShowSplashScreen(true);
//             }}
//             className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-600/10 border border-orange-600/40 hover:bg-orange-600 hover:text-white text-[10px] text-orange-400 font-bold tracking-widest transition-all cursor-pointer font-sans"
//           >
//             <span>HULK SMASH</span>
//           </button>
//         </div>
//       </div>

//       {/* Primary Header & Logo Area */}
//       <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-4 sm:pb-6">
        
//         {/* Comic/Avengers Branding Block */}
//         <div className="text-center space-y-2 sm:space-y-4 mb-4 sm:mb-8">
//           <motion.div 
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             className="inline-block relative"
//           >
//             {/* Red & Blue comic frame border */}
//             <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-blue-600 to-amber-500 rounded-lg sm:rounded-2xl blur-lg opacity-40 -z-10" />
//             <div className="bg-slate-950 border-2 sm:border-4 border-red-600 rounded-lg sm:rounded-2xl px-3 sm:px-6 py-2.5 sm:py-4 md:px-10 md:py-6 shadow-2xl relative overflow-hidden">
//               {/* Web accent in the logo box */}
//               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
              
//               <h2 className="font-display text-2xl sm:text-4xl md:text-7xl font-black text-white tracking-tighter leading-none uppercase select-none flex items-center justify-center gap-2 sm:gap-3 md:gap-5">
//                 <span className="text-red-500">EVENT</span>
//                 <span className="inline-flex items-center justify-center align-middle relative -top-0.1">
//                   <InfinityStone type="space" size={75} className="hidden md:block" interactive={true} />
//                 </span>
//                 <span className="text-white">VERSE</span>
//               </h2>
            
//             </div>
//           </motion.div>
//         </div>

//         {/* Global Navigation Tabs - Optimized for mobile viewports using an elegant 3-column grid */}
//         <div className="flex items-center justify-center mt-3 sm:mt-6 md:mt-12 w-full max-w-4xl mx-auto">
//           <nav className="grid grid-cols-3 gap-0.5 sm:gap-1 md:flex md:flex-row items-center md:gap-3 p-1 sm:p-1.5 md:p-2 rounded-lg sm:rounded-2xl md:rounded-3xl bg-brand-slate border border-white/[0.04] shadow-2xl w-full">
//             <button
//               id="tab-all-events"
//               onClick={() => {
//                 setActiveTab("all-events");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "all-events" && !selectedEvent
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Compass className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">EXPLORE</span>
//             </button>

//             <button
//               id="tab-upload"
//               onClick={() => {
//                 setActiveTab("upload-event");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "upload-event"
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Plus className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">UPLOAD</span>
//             </button>

//             <button
//               id="tab-about-hub"
//               onClick={() => {
//                 setActiveTab("about-hub");
//                 setSelectedEvent(null);
//                 setEventToEdit(null);
//               }}
//               className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 px-0.5 sm:px-2 py-2 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-black font-display tracking-widest transition-all duration-250 w-full md:flex-1 cursor-pointer ${
//                 activeTab === "about-hub" && !selectedEvent
//                   ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               <Info className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
//               <span className="hidden sm:block text-center">CREATOR</span>
//             </button>
//           </nav>
//         </div>
//       </header>

//       {/* Main Container Section */}
//       <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
//         <AnimatePresence mode="wait">
//           {/* 1. Detail View Mode */}
//           {selectedEvent ? (
//             <EventDetails 
//               key="details"
//               event={selectedEvent} 
//               onBack={() => setSelectedEvent(null)} 
//             />
//           ) : activeTab === "upload-event" ? (
//             /* 2. Upload / Edit Form View */
//             <UploadForm
//               key="upload"
//               onSave={handleSaveEvent}
//               onCancel={() => {
//                 setEventToEdit(null);
//                 setActiveTab("all-events");
//               }}
//               eventToEdit={eventToEdit}
//             />
//           ) : activeTab === "about-hub" ? (
//             /* 3. About Hub Page */
//             <AboutHub
//               key="about"
//               onExplore={() => setActiveTab("all-events")}
//             />
//           ) : (
//              /* 4. Event List Board (Explore) */
//             <motion.div
//               key="listing"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="space-y-4 sm:space-y-6 md:space-y-8"
//             >
//               {/* Search, Filter & Sort Controls Grid - Responsive paddings */}
//               <div className="p-3 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl bg-brand-slate border border-white/[0.04] shadow-xl space-y-2.5 sm:space-y-3 md:space-y-4">
//                 <div className="w-full">
//                   {/* Input with search icon */}
//                   <div className="relative w-full">
//                     <Search className="absolute left-2.5 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-zinc-500 shrink-0" />
//                     <input
//                       id="search-input"
//                       type="text"
//                       placeholder="Search..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full pl-8 sm:pl-9 md:pl-11 pr-3 sm:pr-4 py-2 sm:py-2.5 md:py-3 bg-zinc-950 border border-white/[0.06] focus:border-brand-red/50 rounded-lg sm:rounded-lg md:rounded-2xl text-[11px] sm:text-xs md:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
//                     />
//                   </div>
//                 </div>

//                 {/* Bottom Row: Quick Category Filter Pills */}
//                 <div className="border-t border-white/[0.03] pt-2 sm:pt-2.5 md:pt-3">
//                   <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 md:gap-2 w-full">
//                     <button
//                       id="filter-cat-all"
//                       onClick={() => setSelectedCategory("All")}
//                       className={`px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[7px] sm:text-[8px] md:text-xs font-bold font-display uppercase tracking-wider whitespace-nowrap transition-all flex-shrink-0 ${
//                         selectedCategory === "All"
//                           ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                           : "bg-zinc-950/60 text-slate-400 hover:text-white border border-white/[0.03]"
//                       }`}
//                     >
//                       ALL
//                     </button>

//                     {Object.values(EventCategory).map((cat) => {
//                       const isSelected = selectedCategory === cat;
//                       const abbr = cat.substring(0, 4).toUpperCase();
//                       return (
//                         <button
//                           key={cat}
//                           id={`filter-cat-${cat.replace(/\s+/g, "-").toLowerCase()}`}
//                           onClick={() => setSelectedCategory(cat)}
//                           className={`px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded-lg sm:rounded-lg md:rounded-xl text-[7px] sm:text-[8px] md:text-xs font-bold font-display uppercase tracking-wider whitespace-nowrap flex items-center gap-0.5 transition-all flex-shrink-0 ${
//                             isSelected
//                               ? "bg-brand-red text-slate-950 shadow-lg shadow-brand-red/10"
//                               : "bg-zinc-950/60 text-slate-400 hover:text-white border border-white/[0.03]"
//                           }`}
//                           title={cat}
//                         >
//                           <span className="hidden sm:inline">{cat}</span>
//                           <span className="sm:hidden">{abbr}</span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>

//               {/* Grid of Event Cards */}
//               {sortedEvents.length === 0 ? (
//                 /* Empty State Block */
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   id="empty-state-container"
//                   className="p-6 sm:p-8 md:p-12 text-center rounded-2xl sm:rounded-3xl border border-dashed border-white/[0.08] bg-brand-slate max-w-md mx-auto space-y-3 sm:space-y-4"
//                 >
//                   <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-zinc-900 flex items-center justify-center mx-auto text-zinc-600">
//                     <FolderGit className="h-5 w-5 sm:h-6 sm:w-6" />
//                   </div>
//                   <h3 className="font-display text-sm sm:text-md font-bold text-white tracking-wide uppercase">
//                     No matching events found
//                   </h3>
//                   <p className="text-zinc-500 text-[11px] sm:text-xs">
//                     We couldn't find any events matching your filters. Try refining your search.
//                   </p>
//                   <button
//                     id="btn-reset-filters"
//                     onClick={() => {
//                       setSearchQuery("");
//                       setSelectedCategory("All");
//                     }}
//                     className="px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-red hover:bg-red-700 text-slate-950 font-display text-[9px] sm:text-[10px] font-bold tracking-widest rounded-lg sm:rounded-xl transition-colors uppercase"
//                   >
//                     RESET FILTERS
//                   </button>
//                 </motion.div>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//                   <AnimatePresence>
//                     {sortedEvents.map((event) => (
//                       <EventCard
//                         key={event.id}
//                         event={event}
//                         onViewDetails={(evt) => setSelectedEvent(evt)}
//                         onEdit={handleTriggerEdit}
//                         onDelete={handleDeleteEvent}
//                         isMyEventPage={activeTab === "my-events"}
//                       />
//                     ))}
//                   </AnimatePresence>
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

//       {/* Cybernetic Footer */}
    
//     </div>
//   );
// }
 