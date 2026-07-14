import { StudentEvent, EventCategory } from "../types";
import { CATEGORY_STYLES } from "../dummyData";
import { Calendar, Building, Clock, ArrowUpRight, Edit, Trash2 } from "lucide-react";
import { motion } from "motion/react";



interface EventCardProps {
  key?: string | number;
  event: StudentEvent;
  onViewDetails: (event: StudentEvent) => void;
  onEdit?: (event: StudentEvent) => void;
  onDelete?: (eventId: string) => void;
  isMyEventPage?: boolean;
  currentDeviceId: string;
}

export default function EventCard({
  event,
  onViewDetails,
  onEdit,
  onDelete,
  currentDeviceId,
  isMyEventPage = false
  
}: EventCardProps) {

  const isOwner = event.deviceId === currentDeviceId;

  const categoryStyle = CATEGORY_STYLES[event.category] || CATEGORY_STYLES[EventCategory.Workshops];

  // Format dates beautifully
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        day: "numeric",
      month: "short",

        year: "numeric"
      });
    } catch {
      return dateStr;
    }
  };
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      id={`event-card-${event.id}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-lg sm:rounded-2xl border border-brand-border bg-slate-950 p-3 sm:p-5 shadow-lg transition-all duration-300 hover:border-brand-red/50 hover:shadow-brand-red/10 hover:shadow-2xl"
    >
      {/* Top indicator bar matching requested theme */}
      <div className="absolute top-0 left-0 w-12 h-1 bg-brand-red transition-all duration-300 opacity-60 group-hover:w-full group-hover:opacity-100" />

      {/* Background Ambient Glow on Hover */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-brand-red/5 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      {/* Header section */}
      <div className="pt-2">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 text-[8px] sm:text-[9px] font-bold uppercase tracking-widest italic rounded-full ${categoryStyle.badgeBg}`}>
            <span>{event.category}</span>
          </span>
          
          <div className="flex items-center gap-1.5">
            <span className="text-[8px] sm:text-[10px] font-mono tracking-wider uppercase text-slate-500">
              ID: {event.id}
            </span>
          </div>
        </div>

        <h3 className="font-display text-base sm:text-lg font-black leading-snug tracking-tight text-white uppercase group-hover:text-brand-red transition-colors duration-200 line-clamp-2">
          {event.name}
        </h3>

        {/* Organizer */}
        <div className="flex items-center gap-1 mt-2 sm:mt-2.5 text-xs text-slate-400">
          <Building className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-500 shrink-0" />
          <span className="truncate font-medium uppercase tracking-wide text-[9px] sm:text-[11px]">{event.organizer}</span>
        </div>

        {/* Short Description */}
        <p className="mt-2 sm:mt-3.5 text-xs text-slate-400 leading-relaxed line-clamp-2 sm:line-clamp-3 uppercase tracking-wide text-[9px] sm:text-[11px]">
          {event.description}
        </p>
      </div>

      {/* Date Information and Buttons */}
      <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/[0.04]">
        <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4 text-xs font-medium">
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[8px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Starts</span>
            <div className="flex items-center gap-0.5 sm:gap-1 text-slate-300">
              <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-brand-red shrink-0" />
              <span className="truncate font-bold text-[8px] sm:text-[11px]">{formatDate(event.eventStartDate)}</span>
            </div>
          </div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[8px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Deadline</span>
            <div className="flex items-center gap-0.5 sm:gap-1 text-slate-300">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-500 shrink-0" />
              <span className="truncate font-black text-amber-400 text-[8px] sm:text-[11px]">{formatDate(event.registrationEndDate)}</span>
            </div>
          </div>
        </div>

        {/* Action button bar */}
        <div className="flex items-center gap-1.5 sm:gap-2 mt-2 sm:mt-3">
          <button
            id={`btn-view-${event.id}`}
            onClick={() => onViewDetails(event)}
            className="flex-1 flex items-center justify-center gap-1 sm:gap-1.5 py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-brand-red hover:bg-sky-400 text-slate-950 font-display text-[10px] sm:text-xs font-black tracking-widest transition-all duration-200 hover:scale-[1.02] shadow-md shadow-brand-red/10 cursor-pointer"
          >
            <span>VIEW</span>
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>
          
          {event.isUserUploaded &&  (
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <button
                id={`btn-edit-${event.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onEdit) onEdit(event);
                }}
                className="p-1.5 sm:p-2.5 text-xs font-bold rounded-lg sm:rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors duration-200 border border-slate-800 cursor-pointer min-h-[32px] sm:min-h-[40px] min-w-[32px] sm:min-w-[40px] flex items-center justify-center"
                title="Edit"
              >
                <Edit className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </button>
              <button
                id={`btn-delete-${event.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onDelete) onDelete(event.id );
                }}
                className="p-1.5 sm:p-2.5 text-xs font-bold rounded-lg sm:rounded-xl bg-slate-950 hover:bg-red-950 border border-brand-red/20 text-brand-red hover:text-red-400 transition-all duration-200 cursor-pointer min-h-[32px] sm:min-h-[40px] min-w-[32px] sm:min-w-[40px] flex items-center justify-center"
                title="Delete"
              >
                <Trash2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
