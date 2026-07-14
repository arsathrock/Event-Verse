import {z} from "zod";




export const eventSchemaSubEvent = z.object ({
  name: z.string().min(1, "name is required" ).trim(),
  type: z.string().optional(),
  posterUrl : z.string().url("Invaild url").optional(),
})


export const eventSchema = z.object ({
deviceId: z.string(),
  
type: z.enum(["individual","fest"]),
//------------------------------------------------------
  name: z.string().trim().min(1, "Name is required"),
  organizer: z.string().min(1, "organizer is required"),
  category : z.enum([
  "Internships",
  "Hackathons",
  "Bootcamps",
  "Workshops",
   "Symposiums",
    "Coding Contests",
  "Webinars",
  "Networking Events",
   "Startup Events",
  "Paper Presentations"
  ],{ message : "Invaild category"}) ,
  description: z.string().min(10).max(2000),
  registrationLink: z.string().url("Invaild url"),
  registrationEndDate:  z.string().regex(
    /^\d{4}-\d{2}-\d{2}$/,
    "Invalid date format (YYYY-MM-DD)"), 
  eventStartDate: z.string().regex(
 /^\d{4}-\d{2}-\d{2}$/,
 "Invalid date format (YYYY-MM-DD)"
),
  eventEndDate: z.string().regex(
    /^\d{4}-\d{2}-\d{2}$/,
    "Invalid date format (YYYY-MM-DD)"
),
  posterUrl : z.string().url("Invalid poster URL").optional(),
  isUserUploaded: z.boolean(),
  subEvents: z.array(eventSchemaSubEvent).optional(),
})


//Interface for .data/eventDate.ts
export type allEventInterface = z.infer<typeof eventSchema>;

export type allSubEventInterface = z.infer<typeof eventSchemaSubEvent>;


