import { useState, useMemo } from "react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, parseISO, isBefore, startOfDay } from "date-fns";
import { ChevronLeft, ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
import { useGetSlots, useBookSlot } from "@workspace/api-client-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function BookingWidget() {
  const [currentMonth, setCurrentMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Select Date/Time, 2: Details, 3: Success
  
  // Form state
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState("");

  const monthParam = format(currentMonth, 'yyyy-MM');
  const { data: slotsData, isLoading: isLoadingSlots } = useGetSlots({ month: monthParam });
  const bookMutation = useBookSlot();

  const slots = slotsData?.slots || [];
  
  // Get days for the current month view
  const daysInMonth = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  // Find which dates have available slots
  const availableDates = useMemo(() => {
    const datesWithSlots = new Set<string>();
    slots.forEach(slot => {
      if (slot.available) {
        datesWithSlots.add(format(parseISO(slot.startTime), 'yyyy-MM-dd'));
      }
    });
    return datesWithSlots;
  }, [slots]);

  const slotsForSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    return slots
      .filter(s => s.available && isSameDay(parseISO(s.startTime), selectedDate))
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }, [slots, selectedDate]);

  const handlePrevMonth = () => {
    const prev = subMonths(currentMonth, 1);
    if (!isBefore(prev, startOfMonth(new Date()))) {
      setCurrentMonth(prev);
      setSelectedDate(null);
      setSelectedSlotId(null);
    }
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
    setSelectedDate(null);
    setSelectedSlotId(null);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedSlotId(null);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlotId || !email || !phone || !need) return;

    bookMutation.mutate({
      data: {
        slotId: selectedSlotId,
        email,
        phone,
        need
      }
    }, {
      onSuccess: () => {
        setStep(3);
      }
    });
  };

  const selectedSlotInfo = useMemo(() => {
    return slots.find(s => s.id === selectedSlotId);
  }, [slots, selectedSlotId]);

  return (
    <div className="bg-ink-2 border border-rule-hi p-6 md:p-10 relative overflow-hidden">
      {/* Top rainbow rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rb-bg" />
      
      <div className="font-mono text-[9px] tracking-[3px] uppercase mb-6 pb-5 border-b border-rule rb-text">
        Book a discovery call · 25 min · No commitment
      </div>

      {step === 1 && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl">{format(currentMonth, 'MMMM yyyy')}</h3>
            <div className="flex gap-2">
              <button 
                onClick={handlePrevMonth}
                disabled={isBefore(subMonths(currentMonth, 1), startOfMonth(new Date()))}
                className="p-2 border border-rule hover:bg-ink-3 disabled:opacity-30 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={handleNextMonth}
                className="p-2 border border-rule hover:bg-ink-3 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-mid mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
              <div key={d} className="py-2">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: daysInMonth[0].getDay() }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            
            {daysInMonth.map(date => {
              const isPast = isBefore(date, startOfDay(new Date()));
              const isAvailable = availableDates.has(format(date, 'yyyy-MM-dd'));
              const isSelected = selectedDate && isSameDay(date, selectedDate);
              
              return (
                <button
                  key={date.toISOString()}
                  disabled={isPast || !isAvailable}
                  onClick={() => handleDateSelect(date)}
                  className={cn(
                    "aspect-square flex items-center justify-center text-sm font-sans transition-all border",
                    isSelected 
                      ? "rb-border text-white" 
                      : isAvailable 
                        ? "border-rule text-white hover:bg-ink-3" 
                        : "border-transparent text-dim opacity-40 cursor-not-allowed"
                  )}
                >
                  {format(date, 'd')}
                </button>
              );
            })}
          </div>

          {isLoadingSlots && (
            <div className="py-8 flex justify-center text-dim">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          )}

          {selectedDate && !isLoadingSlots && (
            <div className="mt-4 pt-6 border-t border-rule animate-in fade-in slide-in-from-top-2">
              <h4 className="font-mono text-[10px] text-mid uppercase tracking-wider mb-4">
                Available Times for {format(selectedDate, 'MMM d')}
              </h4>
              <div className="flex flex-col gap-2">
                {slotsForSelectedDate.length === 0 ? (
                  <div className="text-sm text-dim italic">No slots available on this date.</div>
                ) : (
                  slotsForSelectedDate.map(slot => (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedSlotId(slot.id)}
                      className={cn(
                        "p-3 text-[12px] flex justify-between items-center transition-all border",
                        selectedSlotId === slot.id
                          ? "rb-border text-white"
                          : "border-rule text-mid hover:text-white hover:border-rule-hi hover:bg-ink-3"
                      )}
                    >
                      <span className="tracking-wide">
                        {format(parseISO(slot.startTime), 'h:mm a')} PT
                      </span>
                      {selectedSlotId === slot.id && (
                        <span className="font-mono text-[9px] uppercase tracking-wider rb-text">
                          Selected
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          <button
            disabled={!selectedSlotId}
            onClick={() => setStep(2)}
            className="w-full p-4 mt-4 text-ink border-none font-mono text-[10px] tracking-[2.5px] uppercase transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed hover:opacity-85 hover:-translate-y-[1px] rb-bg"
          >
            Continue to Details →
          </button>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleBook} className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4">
          <div className="flex items-start gap-4 p-4 border border-rule bg-ink-3">
            <div className="flex-1">
              <div className="font-mono text-[10px] text-dim uppercase tracking-wider mb-1">Selected Time</div>
              <div className="font-serif text-lg text-pale">
                {selectedSlotInfo && format(parseISO(selectedSlotInfo.startTime), 'EEEE, MMMM d')}
              </div>
              <div className="text-sm text-mid">
                {selectedSlotInfo && format(parseISO(selectedSlotInfo.startTime), 'h:mm a')} Pacific Time
              </div>
            </div>
            <button 
              type="button" 
              onClick={() => setStep(1)}
              className="text-xs text-mid hover:text-white underline underline-offset-4"
            >
              Change
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] text-mid uppercase tracking-wider mb-2">Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-ink border border-rule p-3 text-sm text-white focus:outline-none focus:border-rule-hi focus:ring-1 focus:ring-rule-hi transition-colors placeholder:text-dim"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-mid uppercase tracking-wider mb-2">Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full bg-ink border border-rule p-3 text-sm text-white focus:outline-none focus:border-rule-hi focus:ring-1 focus:ring-rule-hi transition-colors placeholder:text-dim"
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-mid uppercase tracking-wider mb-2">Brief Context</label>
              <textarea
                required
                value={need}
                onChange={e => setNeed(e.target.value)}
                rows={3}
                className="w-full bg-ink border border-rule p-3 text-sm text-white focus:outline-none focus:border-rule-hi focus:ring-1 focus:ring-rule-hi transition-colors placeholder:text-dim resize-none"
                placeholder="What strategic challenge are you facing?"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={bookMutation.isPending || !email || !phone || !need}
            className="w-full p-4 mt-2 text-ink border-none font-mono text-[10px] tracking-[2.5px] uppercase transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-85 hover:-translate-y-[1px] rb-bg flex items-center justify-center gap-2"
          >
            {bookMutation.isPending ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Processing</>
            ) : (
              "Confirm Booking →"
            )}
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="py-10 text-center animate-in zoom-in-95 duration-500">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ink border border-rule-hi mb-6 text-white rb-border">
            <CheckCircle2 className="w-8 h-8 opacity-90" />
          </div>
          <h3 className="font-serif text-2xl mb-3">Booking Confirmed</h3>
          <p className="text-mid text-sm mb-6 max-w-[280px] mx-auto leading-relaxed">
            Your discovery call has been scheduled. A calendar invitation has been sent to your email.
          </p>
          <div className="text-left bg-ink p-4 border border-rule inline-block text-sm text-pale mb-8">
            {selectedSlotInfo && format(parseISO(selectedSlotInfo.startTime), 'EEEE, MMMM d, yyyy')}
            <br />
            {selectedSlotInfo && format(parseISO(selectedSlotInfo.startTime), 'h:mm a')} Pacific Time
          </div>
        </div>
      )}
    </div>
  );
}
