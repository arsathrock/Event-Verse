export interface SubEvent {
  name: string;
  type: string;
  description?: string;
  posterUrl?: string;
}

export interface StudentEvent {
  id: string;
  type: "individual" | "fest";
  name: string;
  category: EventCategory;
  organizer: string;
  description: string;
  registrationLink: string;
  registrationEndDate: string; // ISO date string or YYYY-MM-DD
  eventStartDate: string;
  eventEndDate: string;
  bannerGradient: string; // Tailind gradient classes or inline styling for rich placeholders
  subEvents?: SubEvent[];
  posterUrl?: string;
  isUserUploaded?: boolean;
    deviceId: string;  

}

export enum EventCategory {
  Internships = "Internships",
  Hackathons = "Hackathons",
  Bootcamps = "Bootcamps",
  Workshops = "Workshops",
  Symposiums = "Symposiums",
  CodingContests = "Coding Contests",
  Webinars = "Webinars",
  Networking = "Networking Events",
  Startups = "Startup Events",
  PaperPresentations = "Paper Presentations"
}

export type TabType = "all-events" | "my-events" | "about-hub" | "upload-event";
