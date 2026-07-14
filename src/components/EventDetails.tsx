import { useState } from "react";
import { StudentEvent, EventCategory } from "../types";
import { CATEGORY_STYLES } from "../dummyData";
import { ArrowLeft, Calendar, Clock, Building, Globe, Share2, Sparkles, Check } from "lucide-react";
import { motion } from "motion/react";
import InfinityStone from "./InfinityStone.tsx";

interface EventDetailsProps {
  key?: string | number;
  event: StudentEvent;
  onBack: () => void;
}

export default function EventDetails({ event, onBack }: EventDetailsProps) {
  const categoryStyle = CATEGORY_STYLES[event.category] || CATEGORY_STYLES[EventCategory.Workshops];
  const [copied, setCopied] = useState(false);

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      });
    } catch {
      return dateStr;
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(event.registrationLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      {/* Back Button */}
      <button
        id="btn-back-to-listing"
        onClick={onBack}
        className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-red/30 text-[9px] sm:text-xs font-bold text-slate-300 hover:text-white transition-all duration-200 uppercase tracking-widest font-display"
      >
        <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-red shrink-0" />
        <span className="hidden sm:inline">BACK TO EVENTS</span>
      </button>

      {/* Main Details Card */}
      <div className="bg-slate-950 border border-brand-border rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
        {/* Banner with Event Category Background */}
        <div className={`relative h-40 sm:h-64 md:h-80 bg-gradient-to-r ${event.bannerGradient} p-3 sm:p-6 md:p-8 flex flex-col justify-between overflow-hidden`}>
          {/* Futuristic Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          {/* Cyber Diagonal Accents */}
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rotate-45 transform translate-y-16 translate-x-16" />
          <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-brand-red to-transparent opacity-40" />

          {/* Category Tag */}
          <span className="self-start inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold tracking-widest uppercase bg-slate-950/80 backdrop-blur-md border border-white/10 text-brand-red z-10 italic">
            <span>{event.category}</span>
          </span>

          {/* Event Title on Banner */}
          <div className="space-y-1 sm:space-y-2 z-10">
            <h1 className="font-display text-lg sm:text-2xl md:text-4xl font-black text-white tracking-wide uppercase leading-tight drop-shadow-md line-clamp-2 sm:line-clamp-3">
              {event.name}
            </h1>
            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-1.5 sm:gap-4 text-[8px] sm:text-xs font-bold text-white/80 uppercase tracking-wide">
              <span className="flex items-center gap-1 bg-black/20 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md backdrop-blur-sm">
                <Building className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-brand-red shrink-0" />
                <span className="line-clamp-1">Hosted by {event.organizer}</span>
              </span>
              <span className="bg-black/20 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md backdrop-blur-sm font-mono text-[7px] sm:text-[10px]">
                ID: {event.id}
              </span>
            </div>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-3 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
          {/* Left Columns - Description & Details */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="font-display text-[9px] sm:text-xs font-bold tracking-widest text-brand-red uppercase mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>ABOUT</span>
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap uppercase tracking-wide text-[9px] sm:text-[11px]">
                {event.description}
              </p>
            </div>

            {event.subEvents && event.subEvents.length > 0 && (
              <div className="p-4 rounded-3xl border border-slate-800 bg-slate-900/50 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-black uppercase tracking-widest text-white">
                    Session List
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500">
                    {event.subEvents.length} sessions
                  </span>
                </div>
                <div className="grid gap-3">
                  {event.subEvents.map((item, index) => (
                    <div key={index} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 grid gap-3 sm:grid-cols-[1fr_auto] items-center">
                      <div>
                        <p className="text-sm font-bold uppercase tracking-wide text-white">
                          {item.name || `Session ${index + 1}`}
                        </p>
                        {item.posterUrl && (
                          <a
                            href={item.posterUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-brand-red hover:text-sky-400 transition-colors"
                          >
                            View poster
                          </a>
                        )}
                      </div>
                      {item.posterUrl && (
                        <div className="text-[10px] uppercase tracking-widest text-slate-400 text-right">
                          Poster URL
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest font-display">
                Event Benefits &amp; Expectations
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 uppercase tracking-wide text-[10px] font-semibold">
                <li className="flex items-start gap-1.5">
                  <span className="text-brand-red">•</span> Certifications and rewards for participation.
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-brand-red">•</span> Networking opportunities with fellow students.
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-brand-red">•</span> Mentorship and direct support from organizers.
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-brand-red">•</span> Direct link with top-tier internships.
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - Timings & CTA Card */}
          <div className="space-y-6">
            <div className="rounded-2xl border-4 border-yellow-500 bg-slate-950 p-5 space-y-4 shadow-[0_0_35px_rgba(234,179,8,0.35)] relative overflow-hidden">
              {/* Mind Stone (Yellow) Floating Decorator - Bigger size, No text label */}
              <div className="absolute top-4 right-4 z-30 select-none pointer-events-auto">
                <InfinityStone type="mind" size={80} />
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.05] pb-2 pr-20">
                <h3 className="font-display text-xs font-black tracking-widest text-white uppercase">
                  EVENT SPECIFICATIONS
                </h3>
              </div>

              {/* Start & End Dates */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    <Calendar className="h-4 w-4 text-brand-red" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">START DATE</span>
                    <span className="text-xs font-bold text-slate-200 uppercase">{formatDate(event.eventStartDate)}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    <Calendar className="h-4 w-4 text-slate-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">END DATE</span>
                    <span className="text-xs font-bold text-slate-200 uppercase">{formatDate(event.eventEndDate)}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    <Clock className="h-4 w-4 text-amber-500" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500 block font-semibold">REGISTRATION DEADLINE</span>
                    <span className="text-xs font-black text-amber-400 uppercase">{formatDate(event.registrationEndDate)}</span>
                  </div>
                </div>
              </div>

              {/* Register Button */}
              <div className="pt-2">
                <a
                  id="btn-register-external"
                  href={event.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-red hover:bg-sky-400 text-slate-950 font-display text-xs font-black tracking-widest transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-brand-red/10"
                >
                  <Globe className="h-4 w-4" />
                  <span>REGISTER NOW</span>
                </a>
                <p className="text-[10px] text-slate-500 text-center mt-2 font-mono">
                  This button redirects to the organizer's platform.
                </p>
              </div>
            </div>

            {/* Quick Share Widget */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Found this valuable?</span>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1 text-brand-red hover:text-sky-400 transition-colors duration-200 font-bold uppercase tracking-widest text-[10px]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
