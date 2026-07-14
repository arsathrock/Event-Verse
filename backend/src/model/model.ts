import mongoose from "mongoose";

const subEventSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    required: true,
  },
  posterUrl: {
    type: String,
    default: undefined,
  },
});

const eventSchema = new mongoose.Schema({

  deviceId: {
    type: String,
    required: true,
},
    type: {
        type: String,
        required: true,
        enum: ["individual", "fest"],
    },

    
    name: {
      type: String,
      required: true,
      trim: true,
    },

    organizer: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Internships",
        "Hackathons",
        "Bootcamps",
        "Workshops",
        "Symposiums",
        "Coding Contests",
        "Webinars",
        "Networking Events",
        "Startup Events",
        "Paper Presentations",
      ],
    },

    description: {
      type: String,
      required: true,
    },

    registrationLink: {
      type: String,
      required: true,
    },

    registrationEndDate: {
      type: String,
      required: true,
    },

    eventStartDate: {
      type: String,
      required: true,
    },

    eventEndDate: {
      type: String,
      required: true,
    },

    posterUrl: {
      type: String,
      default: undefined,
    },

    isUserUploaded: {
      type: Boolean,
      default: false,
    },

    subEvents:{ 
      type : [subEventSchema],
      default : [],
  
    }},
  {
    timestamps: true,
  }
);

export const Event = mongoose.model("Event", eventSchema);