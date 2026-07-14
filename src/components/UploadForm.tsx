import React, { useState, useEffect } from "react";
import { StudentEvent, EventCategory, SubEvent } from "../types";
import { CATEGORY_STYLES } from "../dummyData";
import { Sparkles, Calendar, Link, FileText, User, HelpCircle, ArrowLeft, Check, AlertCircle, Image as ImageIcon, Plus, Trash2, ListPlus } from "lucide-react";
import { motion } from "motion/react";
import InfinityStone from "./InfinityStone";

const POSTER_PRESETS = [
  {
    name: "Symposium / College Fest",
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Hackathon / Code Combat",
    url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "AI & Tech Innovations",
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Debate & Public Speaking",
    url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Talent Show & Cultural Night",
    url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Creative & Design Expo",
    url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600",
  },
];

interface UploadFormProps {
  key?: string | number;
onSave: (
    event: Omit<StudentEvent, "id" | "deviceId"> & { id?: string }
) => void;  onCancel: () => void;
  eventToEdit?: StudentEvent | null;
  theme?: "normal" | "avengers";
}

export default function UploadForm({ onSave, onCancel, eventToEdit = null, theme = "avengers" }: UploadFormProps) {
  const isEditing = !!eventToEdit;
  const isNormal = theme === "normal";

  // Form states
  const [formType, setFormType] = useState<"individual" | "program">(() => {
    if (eventToEdit) {
      return eventToEdit.type === "fest" ? "program" : "individual";
    }
    return "individual";
  });
  const [name, setName] = useState("");
  const [category, setCategory] = useState<EventCategory>(EventCategory.Hackathons);
  const [organizer, setOrganizer] = useState("");
  const [description, setDescription] = useState("");
  const [registrationLink, setRegistrationLink] = useState("");
  const [registrationEndDate, setRegistrationEndDate] = useState("");
  const [eventStartDate, setEventStartDate] = useState("");
  const [eventEndDate, setEventEndDate] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [subEvents, setSubEvents] = useState<SubEvent[]>([]);

  // Sub-event input states
  const [tempSubName, setTempSubName] = useState("");
  const [tempSubType, setTempSubType] = useState("Symposium");
  const [tempSubDesc, setTempSubDesc] = useState("");
  const [subEventError, setSubEventError] = useState("");

  // Error & Status states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Populate form if editing
  useEffect(() => {
    if (eventToEdit) {
      setFormType(eventToEdit.type === "fest" ? "program" : "individual");
      setName(eventToEdit.name);
      setCategory(eventToEdit.category);
      setOrganizer(eventToEdit.organizer);
      setDescription(eventToEdit.description);
      setRegistrationLink(eventToEdit.registrationLink);
      setRegistrationEndDate(eventToEdit.registrationEndDate);
      setEventStartDate(eventToEdit.eventStartDate);
      setEventEndDate(eventToEdit.eventEndDate);
      setPosterUrl(eventToEdit.posterUrl || "");
      setSubEvents(eventToEdit.subEvents || []);
    }
  }, [eventToEdit]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Event Name is required.";
    if (!organizer.trim()) newErrors.organizer = "Organizer name is required.";
    if (!description.trim() || description.length < 20) {
      newErrors.description = "Please write a descriptive overview (minimum 20 characters).";
    }
    
    // Simple URL validation
    if (!registrationLink.trim()) {
      newErrors.registrationLink = "Registration URL is required.";
    } else if (!/^https?:\/\/.+/i.test(registrationLink)) {
      newErrors.registrationLink = "Link must start with http:// or https://";
    }

    if (!registrationEndDate) newErrors.registrationEndDate = "Registration deadline is required.";
    if (!eventStartDate) newErrors.eventStartDate = "Event start date is required.";
    if (!eventEndDate) newErrors.eventEndDate = "Event end date is required.";

    // Date logical validations
    if (registrationEndDate && eventStartDate && registrationEndDate > eventStartDate) {
      newErrors.registrationEndDate = "Registration deadline must be before or on the start date.";
    }
    if (eventStartDate && eventEndDate && eventStartDate > eventEndDate) {
      newErrors.eventEndDate = "Event end date must be after or on the start date.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddSubEvent = () => {
    if (!tempSubName.trim()) {
      setSubEventError("Sub-event title is required.");
      return;
    }
    const newSub: SubEvent = {
      name: tempSubName.trim(),
      type: tempSubType,
      description: tempSubDesc.trim() || undefined,
    };
    setSubEvents((prev) => [...prev, newSub]);
    setTempSubName("");
    setTempSubDesc("");
    setSubEventError("");
  };

  const handleRemoveSubEvent = (index: number) => {
    setSubEvents((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      
      // Auto-assign category gradient
      const bannerGradient = CATEGORY_STYLES[category]?.gradient || CATEGORY_STYLES[EventCategory.Workshops].gradient;

      const eventType = formType === "individual" ? "individual" : "fest";

      setTimeout(() => {
        onSave({
          ...(eventToEdit && { id: eventToEdit.id }),
          type: eventType,
          name,
          category,
          organizer,
          description,
          registrationLink,
          registrationEndDate,
          eventStartDate,
          eventEndDate,
          bannerGradient,
          isUserUploaded: true,
          posterUrl: formType === "program" ? (posterUrl.trim() || undefined) : undefined,
          subEvents: formType === "program" && subEvents.length > 0 ? subEvents : undefined,
          
          
        });
      }, 300);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-3xl mx-auto"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          id="btn-upload-cancel"
          type="button"
          onClick={onCancel}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-900 text-xs font-bold text-slate-400 hover:text-white transition-all uppercase tracking-widest ${isNormal ? "font-sans" : "font-display"}`}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>CANCEL</span>
        </button>
       
      </div>

      <div className={`bg-slate-950 ${isNormal ? "border border-zinc-800 rounded-2xl shadow-xl" : "border-4 border-green-600 rounded-3xl shadow-[0_0_50px_rgba(34,197,94,0.35)]"} p-6 md:p-8 relative overflow-hidden`}>
        {/* Time Stone (Green) Floating Decorator - Only in Avengers theme */}
        {!isNormal && (
          <div className="absolute top-4 right-4 z-30 select-none pointer-events-auto">
            <InfinityStone type="time" size={60}  />
          </div>
        )}

        {/* Glow effect */}
        <div className={`absolute -left-32 -top-32 h-64 w-64 rounded-full ${isNormal ? "bg-indigo-500/5" : "bg-brand-red/5"} blur-3xl`} />

        <div className="relative mb-6 border-b border-white/[0.05] pb-5 flex items-center justify-between gap-4 pr-20">
          <div>
           
            <h2 className={`font-black tracking-wide uppercase ${isNormal ? "font-sans text-lg text-white" : "font-display text-xl md:text-2xl text-white"}`}>
              Upload EVENTS
            </h2>
          </div>
        </div>

        {isSubmitted ? (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center space-y-4"
          >
            <div className="h-16 w-16 rounded-full bg-brand-red flex items-center justify-center text-slate-950 text-3xl font-bold animate-bounce shadow-lg shadow-brand-red/30">
              <Check className="h-8 w-8" />
            </div>
            <h3 className="font-display text-lg font-black text-white tracking-wide uppercase">
              {isEditing ? "UPDATING CORE INTERFACE..." : "TRANSMITTING COMMAND DATA..."}
            </h3>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Form Mode Selector - Two Opening Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pb-2 sm:pb-4 border-b border-white/[0.04]">
              <button
                type="button"
                id="btn-select-individual"
                onClick={() => setFormType("individual")}
                className={`flex items-center gap-4 p-2 rounded-2xl border transition-all active:scale-[0.98] cursor-pointer text-left ${
                  formType === "individual"
                    ? (isNormal 
                        ? "bg-indigo-500/10 border-indigo-500 shadow-lg shadow-indigo-500/10" 
                        : "bg-green-600/15 border-green-500 shadow-lg shadow-green-500/15")
                    : "bg-slate-950/40 border-white/[0.04] hover:border-white/[0.1] hover:bg-slate-900/30"
                }`}
              >
                <div className={`p-3 rounded-xl shrink-0 ${
                  formType === "individual"
                    ? (isNormal ? "bg-indigo-600 text-white" : "bg-green-600 text-slate-950")
                    : "bg-zinc-900 text-slate-400"
                }`}>
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h1 className={`text-xs font-black uppercase tracking-wider ${
                    formType === "individual" ? "text-white" : "text-slate-400"
                  } ${isNormal ? "font-sans" : "font-display"}`}>
                    Individual Event
                  </h1>
                  {/* <p className="text-[10px] text-slate-500 uppercase tracking-wide mt-1 leading-normal">
                  </p> */}
                </div>
              </button>

              <button
                type="button"
                id="btn-select-program"
                onClick={() => {
                  setFormType("program");
                  // Default to Symposiums for programs
                  if (!isEditing) {
                    setCategory(EventCategory.Symposiums);
                  }
                }}
                className={`flex items-center gap-4 p-2 rounded-2xl border transition-all active:scale-[0.98] cursor-pointer text-left ${
                  formType === "program"
                    ? (isNormal 
                        ? "bg-indigo-500/10 border-indigo-500 shadow-lg shadow-indigo-500/10" 
                        : "bg-green-600/15 border-green-500 shadow-lg shadow-green-500/15")
                    : "bg-slate-950/40 border-white/[0.04] hover:border-white/[0.1] hover:bg-slate-900/30"
                }`}
              >
                <div className={`p-3 rounded-xl shrink-0 ${
                  formType === "program"
                    ? (isNormal ? "bg-indigo-600 text-white" : "bg-red-600 text-slate-90")
                    : "bg-zinc-900 text-slate-400"
                }`}>
                  <ListPlus className="h-5 w-5" />
                </div>
                <div>
                  <h2 className={`text-xs font-black uppercase tracking-wider   ${
                    formType === "program" ? "text-white" : "text-slate-400"
                  } ${isNormal ? "font-sans" : "font-display"}`}>
                    Program / College Fest
                  </h2>
                 
                </div>
              </button>
            </div>

            {/* Form Workspace */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {formType === "individual" ? (
                <div className="space-y-6">
              

                  {/* Row 1: Event Name & Category */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
                    <div className="md:col-span-2 space-y-1 sm:space-y-1.5">
                      <label className="text-[10px] sm:text-xs font-bold text-slate-300 flex items-center gap-1 sm:gap-1.5 uppercase tracking-wide">
                        <FileText className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-500 shrink-0" />
                        <span>Event Name <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-event-name"
                        type="text"
                        placeholder="e.g. Hackathon"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 bg-slate-900 border ${errors.name ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-lg sm:rounded-xl text-[11px] sm:text-xs text-white placeholder-slate-600 focus:outline-none transition-colors font-semibold uppercase tracking-wide`}
                      />
                      {errors.name && (
                        <p className="text-[9px] sm:text-[10px] text-brand-red flex items-center gap-1 mt-0.5 sm:mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-2.5 w-2.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1 sm:space-y-1.5">
                      <label className="text-[10px] sm:text-xs font-bold text-slate-300 flex items-center gap-1 sm:gap-1.5 uppercase tracking-wide">
                        <HelpCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-500 shrink-0" />
                        <span>Category <span className="text-brand-red">*</span></span>
                      </label>
                      <select
                        id="select-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as EventCategory)}
                        className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 bg-slate-900 border border-brand-border focus:border-brand-red/60 rounded-lg sm:rounded-xl text-[11px] sm:text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide"
                      >
                        {Object.values(EventCategory).map((cat) => (
                          <option key={cat} value={cat} className="bg-slate-950 text-white font-bold">
                            {CATEGORY_STYLES[cat]?.icon} {cat.toUpperCase()}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 2: Organizer & Registration Link */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <User className="h-3.5 w-3.5 text-slate-500" />
                  <span>Organizer Name <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-organizer"
                        type="text"
                        placeholder="e.g. Kalvium Dev Society"
                        value={organizer}
                        onChange={(e) => setOrganizer(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.organizer ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors font-semibold  tracking-wide text-[11px]`}
                      />
                      {errors.organizer && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.organizer}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Link className="h-3.5 w-3.5 text-slate-500" />
                        <span>Registration Link <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-registration-link"
                        type="text"
                        placeholder="e.g. https://kalvium.community/events/ctf"
                        value={registrationLink}
                        onChange={(e) => setRegistrationLink(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.registrationLink ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white placeholder-slate-6000 focus:outline-none transition-colors font-semibold  tracking-wide text-[11px]`}
                      />
                      {errors.registrationLink && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.registrationLink}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                      <FileText className="h-3.5 w-3.5 text-slate-500" />
                      <span>Event Description <span className="text-brand-red">*</span></span>
                    </label>
                    <textarea
                      id="textarea-description"
                      rows={4}
                      placeholder="Write something!"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className={`w-full px-4 py-2 bg-slate-900 border ${errors.description ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white placeholder-slate-60 focus:outline-none transition-colors resize-none font-semibold  tracking-wide text-[15px]`}
                    />
                    <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1 font-mono uppercase tracking-wider">
                      <span>Minimum 20 characters required.</span>
                      <span className={description.length >= 20 ? "text-emerald-500 font-bold" : "text-slate-500"}>
                        {description.length} chars
                      </span>
                    </div>
                    {errors.description && (
                      <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  {/* Dates: Registration End, Event Start, Event End */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 border-t border-white/[0.04]">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Calendar className="h-3.5 w-3.5 text-amber-500" />
                        <span>Registration End <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-reg-end-date"
                        type="date"
                        value={registrationEndDate}
                        onChange={(e) => setRegistrationEndDate(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.registrationEndDate ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.registrationEndDate && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.registrationEndDate}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Calendar className="h-3.5 w-3.5 text-brand-red" />
                        <span>Event Start Date <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-start-date"
                        type="date"
                        value={eventStartDate}
                        onChange={(e) => setEventStartDate(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.eventStartDate ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.eventStartDate && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.eventStartDate}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Calendar className="h-3.5 w-3.5 text-slate-500" />
                        <span>Event End Date <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-end-date"
                        type="date"
                        value={eventEndDate}
                        onChange={(e) => setEventEndDate(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.eventEndDate ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.eventEndDate && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.eventEndDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Individual Event Submit Action Block */}
                  <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/[0.05] mt-8">
                    <button
                      id="btn-individual-cancel"
                      type="button"
                      onClick={onCancel}
                      className={`px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border ${isNormal ? "border-zinc-800 font-sans" : "border-brand-border font-display"} text-xs font-bold text-slate-300 transition-colors uppercase tracking-widest cursor-pointer`}
                    >
                      CANCEL
                    </button>
                    <button
                      id="btn-individual-submit"
                      type="submit"
                      className={`px-6 py-2.5 rounded-xl ${isNormal ? "bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-semibold shadow-indigo-600/10" : "bg-brand-red hover:bg-sky-400 text-slate-950 font-display text-xs font-black tracking-widest shadow-brand-red/10"} transition-all duration-200 hover:scale-[1.02] shadow-lg uppercase cursor-pointer`}
                    >
                      {isEditing ? "SAVE CHANGES" : "PUBLISH EVENT"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <ListPlus className="h-4 w-4 animate-bounce" />
                    <span className="text-[10px] font-mono uppercase tracking-widest font-black">PROGRAM / FEST SPECIFICATION (WITH SUB-EVENTS)</span>
                  </div>

                  {/* Row 1: Program Name & Category */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <FileText className="h-3.5 w-3.5 text-slate-500" />
                        <span>Program/Fest Name <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-program-name"
                        type="text"
                        placeholder="e.g. Annual College Symposium or Cultural Fest"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.name ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors font-semibold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.name && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <HelpCircle className="h-3.5 w-3.5 text-slate-500" />
                        <span>Category <span className="text-brand-red">*</span></span>
                      </label>
                      <select
                        id="select-program-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as EventCategory)}
                        className="w-full px-4 py-2.5 bg-slate-900 border border-brand-border focus:border-brand-red/60 rounded-xl text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide text-[11px]"
                      >
                        {Object.values(EventCategory).map((cat) => (
                          <option key={cat} value={cat} className="bg-slate-950 text-white font-bold">
                            {CATEGORY_STYLES[cat]?.icon} {cat.toUpperCase()}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 2: Organizer & Registration Link */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <User className="h-3.5 w-3.5 text-slate-500" />
                        <span>Organizer Name <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-program-organizer"
                        type="text"
                        placeholder="e.g. Kalvium Dev Society"
                        value={organizer}
                        onChange={(e) => setOrganizer(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.organizer ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors font-semibold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.organizer && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.organizer}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Link className="h-3.5 w-3.5 text-slate-500" />
                        <span>Registration Link <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-program-registration-link"
                        type="text"
                        placeholder="e.g. https://kalvium.community/events/annualday"
                        value={registrationLink}
                        onChange={(e) => setRegistrationLink(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.registrationLink ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors font-semibold uppercase tracking-wide text-[10px]`}
                      />
                      {errors.registrationLink && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.registrationLink}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                      <FileText className="h-3.5 w-3.5 text-slate-500" />
                      <span>Program/Fest Description <span className="text-brand-red">*</span></span>
                    </label>
                    <textarea
                      id="textarea-program-description"
                      rows={4}
                      placeholder="Provide an overview of the festival theme, grand prizes, overall rules, and host details..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className={`w-full px-4 py-3 bg-slate-900 border ${errors.description ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors resize-none font-semibold uppercase tracking-wide text-[11px]`}
                    />
                    <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1 font-mono uppercase tracking-wider">
                      <span>Minimum 20 characters required.</span>
                      <span className={description.length >= 20 ? "text-emerald-500 font-bold" : "text-slate-500"}>
                        {description.length} chars
                      </span>
                    </div>
                    {errors.description && (
                      <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  {/* Dates: Registration End, Event Start, Event End */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 border-t border-white/[0.04]">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Calendar className="h-3.5 w-3.5 text-amber-500" />
                        <span>Registration End <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-program-reg-end-date"
                        type="date"
                        value={registrationEndDate}
                        onChange={(e) => setRegistrationEndDate(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.registrationEndDate ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.registrationEndDate && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.registrationEndDate}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Calendar className="h-3.5 w-3.5 text-brand-red" />
                        <span>Event Start Date <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-program-start-date"
                        type="date"
                        value={eventStartDate}
                        onChange={(e) => setEventStartDate(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.eventStartDate ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.eventStartDate && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.eventStartDate}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                        <Calendar className="h-3.5 w-3.5 text-slate-500" />
                        <span>Event End Date <span className="text-brand-red">*</span></span>
                      </label>
                      <input
                        id="input-program-end-date"
                        type="date"
                        value={eventEndDate}
                        onChange={(e) => setEventEndDate(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-slate-900 border ${errors.eventEndDate ? "border-brand-red" : "border-brand-border focus:border-brand-red/60"} rounded-xl text-xs text-white focus:outline-none transition-colors cursor-pointer font-bold uppercase tracking-wide text-[11px]`}
                      />
                      {errors.eventEndDate && (
                        <p className="text-[10px] text-brand-red flex items-center gap-1 mt-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.eventEndDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Poster Image Section */}
                  <div className={`p-5 rounded-2xl border ${isNormal ? "bg-zinc-900/30 border-zinc-800" : "bg-slate-900/40 border-slate-800"} space-y-4`}>
                    <div className="flex items-center gap-2">
                      <ImageIcon className={`h-4 w-4 ${isNormal ? "text-indigo-400" : "text-brand-red"}`} />
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Event Cover Poster</h3>
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide">
                      Add an optional custom poster image. Paste a URL or select one of our premium high-quality pre-designed posters below.
                    </p>

                    {/* URL Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wide text-[10px]">
                        Custom Poster Image URL
                      </label>
                      <input
                        id="input-poster-url"
                        type="text"
                        placeholder="e.g. https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format"
                        value={posterUrl}
                        onChange={(e) => setPosterUrl(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-900 border border-brand-border focus:border-brand-red/60 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors font-semibold uppercase tracking-wide text-[11px]"
                      />
                    </div>

                    {/* Preset Selection Gallery */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wide text-[10px] block">
                        Quick-Select From Poster Gallery
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                        {POSTER_PRESETS.map((preset, index) => {
                          const isSelected = posterUrl === preset.url;
                          return (
                            <button
                              key={index}
                              type="button"
                              onClick={() => setPosterUrl(preset.url)}
                              className={`group relative h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                                isSelected 
                                  ? (isNormal ? "border-indigo-500 scale-95 shadow-md shadow-indigo-500/10" : "border-brand-red scale-95 shadow-md shadow-brand-red/10") 
                                  : "border-transparent hover:border-white/20"
                              }`}
                              title={preset.name}
                            >
                              <img 
                                src={preset.url} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" 
                                alt={preset.name} 
                              />
                              <div className="absolute inset-0 bg-slate-950/40 flex items-end p-1">
                                <span className="text-[8px] font-mono font-bold leading-tight truncate text-white uppercase w-full bg-slate-950/70 p-0.5 rounded text-center">
                                  {preset.name.split(" ")[0]}
                                </span>
                              </div>
                              {isSelected && (
                                <div className={`absolute top-1 right-1 p-0.5 rounded-full ${isNormal ? "bg-indigo-500" : "bg-brand-red"} text-slate-950`}>
                                  <Check className="h-2.5 w-2.5 text-white" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Clear poster button */}
                    {posterUrl && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setPosterUrl("")}
                          className="text-[10px] font-mono text-slate-400 hover:text-white uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                        >
                          Clear Selected Poster
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Sub-Events List Creator Box */}
                  <div className={`p-5 rounded-2xl border ${isNormal ? "bg-zinc-900/30 border-zinc-800" : "bg-slate-900/40 border-slate-800"} space-y-4`}>
                    <div className="flex items-center gap-2">
                      <ListPlus className={`h-4 w-4 ${isNormal ? "text-indigo-400" : "text-brand-red"}`} />
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Sub-Events &amp; Lineup Creator</h3>
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide">
                      Does this Event have sub-activities or individual contests inside? (e.g. symposium, debate, talent show, quiz). Build your lineup below.
                    </p>

                    {/* Sub-event Input Area */}
                    <div className="p-4 rounded-xl bg-slate-950 border border-white/[0.04] space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="sm:col-span-2 space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wide">
                            Sub-Event Title <span className="text-brand-red">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Annual Day Keynote or Tech Quiz"
                            value={tempSubName}
                            onChange={(e) => setTempSubName(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-900 border border-brand-border focus:border-brand-red/60 rounded-lg text-xs text-white placeholder-slate-700 focus:outline-none font-semibold uppercase tracking-wide text-[11px]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wide">
                            Sub-Event Type
                          </label>
                          <select
                            value={tempSubType}
                            onChange={(e) => setTempSubType(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-900 border border-brand-border focus:border-brand-red/60 rounded-lg text-xs text-white focus:outline-none cursor-pointer font-bold uppercase text-[10px]"
                          >
                            <option value="Symposium">🏛️ Symposium</option>
                            <option value="Debate">🎙️ Debate</option>
                            <option value="Talent Show">🎭 Talent Show</option>
                            <option value="Quiz">🧩 Quiz</option>
                            <option value="Brainstorm">💡 Brainstorm Session</option>
                            <option value="Presentation">📊 Paper Presentation</option>
                            <option value="Coding Contest">💻 Coding Contest</option>
                            <option value="Other">⚡ Other Activity</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wide">
                          Sub-Event Description (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Brief description of rules, timing, or details of this sub-event..."
                          value={tempSubDesc}
                          onChange={(e) => setTempSubDesc(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-900 border border-brand-border focus:border-brand-red/60 rounded-lg text-xs text-white placeholder-slate-700 focus:outline-none font-semibold uppercase tracking-wide text-[11px]"
                        />
                      </div>

                      {subEventError && (
                        <p className="text-[9px] text-brand-red flex items-center gap-1 font-mono uppercase tracking-widest">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{subEventError}</span>
                        </p>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleAddSubEvent}
                          className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
                            isNormal 
                              ? "bg-indigo-600 hover:bg-indigo-500 text-white" 
                              : "bg-brand-red hover:bg-sky-400 text-slate-950"
                          }`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>ADD SUB-EVENT</span>
                        </button>
                      </div>
                    </div>

                    {/* Dynamic Lineup List Display */}
                    {subEvents.length > 0 ? (
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wide text-[10px]">
                          Current Lineup ({subEvents.length} added)
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[250px] overflow-y-auto pr-1">
                          {subEvents.map((sub, idx) => (
                            <div 
                              key={idx} 
                              className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-950 border border-white/[0.04]"
                            >
                              <div className="space-y-1 min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                                    isNormal ? "bg-indigo-500/15 text-indigo-300" : "bg-red-950 text-red-400"
                                  }`}>
                                    {sub.type}
                                  </span>
                                  <span className="text-[9px] font-mono text-slate-500 uppercase">#{idx + 1}</span>
                                </div>
                                <h4 className="text-xs font-bold text-white truncate uppercase tracking-wider">{sub.name}</h4>
                                {sub.description && (
                                  <p className="text-[10px] text-slate-500 leading-snug truncate uppercase tracking-wider">{sub.description}</p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveSubEvent(idx)}
                                className="text-slate-500 hover:text-brand-red p-1 shrink-0 cursor-pointer"
                                title="Remove from lineup"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-6 border border-dashed border-white/[0.06] rounded-xl text-slate-600 text-[10px] uppercase tracking-wider">
                        No sub-events added yet. Add some to build a lineup schedule!
                      </div>
                    )}
                  </div>

                  {/* Program Submit Action Block */}
                  <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/[0.05] mt-8">
                    <button
                      id="btn-program-cancel"
                      type="button"
                      onClick={onCancel}
                      className={`px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border ${isNormal ? "border-zinc-800 font-sans" : "border-brand-border font-display"} text-xs font-bold text-slate-300 transition-colors uppercase tracking-widest cursor-pointer`}
                    >
                      CANCEL
                    </button>
                    <button
                      id="btn-program-submit"
                      type="submit"
                      className={`px-6 py-2.5 rounded-xl ${isNormal ? "bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-semibold shadow-indigo-600/10" : "bg-brand-red hover:bg-sky-400 text-slate-950 font-display text-xs font-black tracking-widest shadow-brand-red/10"} transition-all duration-200 hover:scale-[1.02] shadow-lg uppercase cursor-pointer`}
                    >
                      {isEditing ? "SAVE CHANGES" : "PUBLISH EVENT"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </motion.div>
  );
}