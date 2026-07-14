import "dotenv/config";
import mongoose from "mongoose";
import { Event } from "./model/model";

export const events = [
  {
    type: "fest",
    name: "Cyber Security Hackathon: CTF • VERSE",
    organizer: "Kalvium Dev Society",
    category: "Hackathons",
    description: "48 hour cyber security challenge.",
    registrationLink: "https://kalvium.community/events/ctf-verse",
    registrationEndDate: "2026-07-20",
    eventStartDate: "2026-07-24",
    eventEndDate: "2026-07-26",
    posterUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    isUserUploaded: false,
    subEvents: [
      {
        name: "Capture The Flag",
        type: "Coding Contest",
        posterUrl:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      },
      {
        name: "Cyber Symposium",
        type: "Symposium",
        posterUrl:
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5",
      },
    ],
  },

  {
    type: "individual",
    name: "Next Gen AI Internship",
    organizer: "Antigravity Labs",
    category: "Internships",
    description: "6 month AI Internship.",
    registrationLink: "https://example.com",
    registrationEndDate: "2026-07-30",
    eventStartDate: "2026-08-01",
    eventEndDate: "2027-02-01",
    posterUrl:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
    isUserUploaded: false,
    subEvents: [],
  },

  {
    type: "individual",
    name: "Elite Coding Contest",
    organizer: "Google DSC",
    category: "Coding Contests",
    description: "Competitive coding contest.",
    registrationLink: "https://example.com",
    registrationEndDate: "2026-07-15",
    eventStartDate: "2026-07-18",
    eventEndDate: "2026-07-18",
    posterUrl:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    isUserUploaded: false,
    subEvents: [],
  },

  {
    type: "individual",
    name: "Full Stack Bootcamp",
    organizer: "Kalvium",
    category: "Bootcamps",
    description: "Complete MERN Bootcamp.",
    registrationLink: "https://example.com",
    registrationEndDate: "2026-08-05",
    eventStartDate: "2026-08-10",
    eventEndDate: "2026-09-10",
    posterUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    isUserUploaded: false,
    subEvents: [],
  },

  {
    type: "individual",
    name: "UI UX Workshop",
    organizer: "Creative Guild",
    category: "Workshops",
    description: "Hands-on UI workshop.",
    registrationLink: "https://example.com",
    registrationEndDate: "2026-07-12",
    eventStartDate: "2026-07-14",
    eventEndDate: "2026-07-14",
    posterUrl:
      "https://images.unsplash.com/photo-1558655146-d09347e92766",
    isUserUploaded: false,
    subEvents: [],
  },

  {
    type: "individual",
    name: "Startup Pitch Day",
    organizer: "Kalvium Ventures",
    category: "Startup Events",
    description: "Pitch your startup.",
    registrationLink: "https://example.com",
    registrationEndDate: "2026-08-15",
    eventStartDate: "2026-08-20",
    eventEndDate: "2026-08-20",
    posterUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978",
    isUserUploaded: false,
    subEvents: [],
  },

  {
    type: "individual",
    name: "National Paper Presentation",
    organizer: "Computer Science Department",
    category: "Paper Presentations",
    description: "Present your research paper.",
    registrationLink: "https://example.com",
    registrationEndDate: "2026-08-01",
    eventStartDate: "2026-08-25",
    eventEndDate: "2026-08-27",
    posterUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    isUserUploaded: false,
    subEvents: [],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URL!);

  await Event.deleteMany();

  await Event.insertMany(events);

  console.log("Seeded Successfully");

}

seed();