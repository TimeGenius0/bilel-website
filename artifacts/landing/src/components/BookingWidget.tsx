import { useState, useMemo } from "react";
import {
  format,
  addWeeks,
  subWeeks,
  startOfWeek,
  endOfWeek,
  parseISO,
  isBefore,
  startOfDay,
  isSameDay,
  getMonth,
  getYear,
} from "date-fns";
import { ChevronLeft, ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
import { useGetSlots, useBookSlot } from "@workspace/api-client-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function BookingWidget() {
  const [weekStart, setWeekStart] = useState(() =>
    startOfWeek(new Date(), { weekStartsOn: 1 })
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState("");

  const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });

  const monthParam = format(weekStart, "yyyy-MM");
  const monthParamNext =
    getMonth(weekEnd) !== getMonth(weekStart) || getYear(weekEnd) !== getYear(weekStart)
      ? format(weekEnd, "yyyy-MM")
      : undefined;

  const { data: slotsDataCurrent } = useGetSlots({ month: monthParam });
  const { data: slotsDataNext } = useGetSlots(
    monthParamNext ? { month: monthParamNext } : { month: monthParam }
  );

  const bookMutation = useBookSlot();

  const allSlots = useMemo(() => {
    const current = slotsDataCurrent?.slots || [];
    const next = monthParamNext ? (slotsDataNext?.slots || []) : [];
    const combined = [...current, ...next];
    const seen = new Set<string>();
    return combined.filter((s) => {
      if (seen.has(s.id)) return false;
      seen.add(s.id);
      return true;
    });
  }, [slotsDataCurrent, slotsDataNext, monthParamNext]);

  const weekDays = useMemo(() => {
    const days: Date[] = [];
    const d = new Date(weekStart);
    while (d <= weekEnd) {
      days.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return days;
  }, [weekStart, weekEnd]);

  const availableDatesInWeek = useMemo(() => {
    const set = new Set<string>();
    allSlots.forEach((s) => {
      if (s.available) {
        const d = parseISO(s.startTime);
        if (d >= weekStart && d <= weekEnd) {
          set.add(format(d, "yyyy-MM-dd"));
        }
      }
    });
    return set;
  }, [allSlots, weekStart, weekEnd]);

  const slotsForSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    return allSlots
      .filter((s) => s.available && isSameDay(parseISO(s.startTime), selectedDate))
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }, [allSlots, selectedDate]);

  const selectedSlotInfo = useMemo(
    () => allSlots.find((s) => s.id === selectedSlotId),
    [allSlots, selectedSlotId]
  );

  const today = startOfDay(new Date());
  const isPrevDisabled = isBefore(
    startOfWeek(subWeeks(weekStart, 1), { weekStartsOn: 1 }),
    today
  );

  const handlePrevWeek = () => {
    if (!isPrevDisabled) {
      setWeekStart(subWeeks(weekStart, 1));
      setSelectedDate(null);
      setSelectedSlotId(null);
    }
  };

  const handleNextWeek = () => {
    setWeekStart(addWeeks(weekStart, 1));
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
    bookMutation.mutate(
      { data: { slotId: selectedSlotId, email, phone, need } },
      { onSuccess: () => setStep(3) }
    );
  };

  const weekLabel = (() => {
    if (getMonth(weekStart) === getMonth(weekEnd)) {
      return `${format(weekStart, "MMM d")} – ${format(weekEnd, "d, yyyy")}`;
    }
    return `${format(weekStart, "MMM d")} – ${format(weekEnd, "MMM d, yyyy")}`;
  })();

  return (
    <div className="bg-ink-2 border border-rule-hi relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] rb-bg" />

      <div className="p-6 md:p-10">
        <div className="font-mono text-[9px] tracking-[3px] uppercase mb-6 pb-5 border-b border-rule rb-text">
          Book a discovery call · 25 min · No commitment
        </div>

        {step === 1 && (
          <div className="flex flex-col gap-6">
            {/* Week navigation */}
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg text-white">{weekLabel}</h3>
              <div className="flex gap-2">
                <button
                  onClick={handlePrevWeek}
                  disabled={isPrevDisabled}
                  className="p-2 border border-rule hover:bg-ink-3 disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextWeek}
                  className="p-2 border border-rule hover:bg-ink-3 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Day pills */}
            <div className="grid grid-cols-7 gap-1">
              {weekDays.map((date) => {
                const isPast = isBefore(date, today);
                const dateKey = format(date, "yyyy-MM-dd");
                const isAvailable = availableDatesInWeek.has(dateKey);
                const isSelected = selectedDate && isSameDay(date, selectedDate);

                return (
                  <button
                    key={dateKey}
                    disabled={isPast || !isAvailable}
                    onClick={() => handleDateSelect(date)}
                    className={cn(
                      "flex flex-col items-center gap-1 py-3 px-1 border transition-all text-center",
                      isSelected
                        ? "rb-border text-white"
                        : isAvailable
                        ? "border-rule text-pale hover:bg-ink-3"
                        : "border-transparent text-dim opacity-30 cursor-not-allowed"
                    )}
                  >
                    <span className="font-mono text-[9px] uppercase tracking-wider">
                      {format(date, "EEE")}
                    </span>
                    <span className="font-serif text-xl leading-none">
                      {format(date, "d")}
                    </span>
                    {isAvailable && !isPast && (
                      <span className="w-1 h-1 rounded-full bg-[#C0143C]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Time slots for selected date */}
            {selectedDate && (
              <div className="mt-2 pt-6 border-t border-rule">
                <h4 className="font-mono text-[10px] text-mid uppercase tracking-wider mb-4">
                  Available times — {format(selectedDate, "EEEE, MMM d")}
                </h4>
                <div className="flex flex-col gap-2">
                  {slotsForSelectedDate.length === 0 ? (
                    <div className="text-sm text-dim italic py-4">
                      No slots available on this date.
                    </div>
                  ) : (
                    slotsForSelectedDate.map((slot) => (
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
                          {format(parseISO(slot.startTime), "h:mm a")} PT
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-dim">
                          25 min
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

            {!selectedDate && (
              <p className="text-[12px] text-dim italic text-center py-4">
                Select an available day above to see time slots
              </p>
            )}

            <button
              disabled={!selectedSlotId}
              onClick={() => setStep(2)}
              className="w-full p-4 mt-2 text-ink border-none font-mono text-[10px] tracking-[2.5px] uppercase transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed hover:opacity-85 hover:-translate-y-[1px] rb-bg"
            >
              Continue to Details →
            </button>
          </div>
        )}

        {step === 2 && (
          <form
            onSubmit={handleBook}
            className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4"
          >
            <div className="flex items-start gap-4 p-4 border border-rule bg-ink-3">
              <div className="flex-1">
                <div className="font-mono text-[10px] text-dim uppercase tracking-wider mb-1">
                  Selected Time
                </div>
                <div className="font-serif text-lg text-pale">
                  {selectedSlotInfo &&
                    format(parseISO(selectedSlotInfo.startTime), "EEEE, MMMM d")}
                </div>
                <div className="text-sm text-mid">
                  {selectedSlotInfo &&
                    format(parseISO(selectedSlotInfo.startTime), "h:mm a")}{" "}
                  Pacific Time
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
                <label className="block font-mono text-[10px] text-mid uppercase tracking-wider mb-2">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-ink border border-rule p-3 text-sm text-white focus:outline-none focus:border-rule-hi focus:ring-1 focus:ring-rule-hi transition-colors placeholder:text-dim"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] text-mid uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-ink border border-rule p-3 text-sm text-white focus:outline-none focus:border-rule-hi focus:ring-1 focus:ring-rule-hi transition-colors placeholder:text-dim"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] text-mid uppercase tracking-wider mb-2">
                  Brief Context
                </label>
                <textarea
                  required
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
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
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Processing
                </>
              ) : (
                "Confirm Booking →"
              )}
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="py-10 text-center animate-in zoom-in-95 duration-500">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ink border border-rule-hi mb-6 rb-border">
              <CheckCircle2 className="w-8 h-8 text-white opacity-90" />
            </div>
            <h3 className="font-serif text-2xl text-white mb-3">Booking Confirmed</h3>
            <p className="text-mid text-sm mb-6 max-w-[280px] mx-auto leading-relaxed">
              Your discovery call has been scheduled. A calendar invitation has been sent
              to your email.
            </p>
            <div className="text-left bg-ink p-4 border border-rule inline-block text-sm text-pale mb-8">
              {selectedSlotInfo &&
                format(parseISO(selectedSlotInfo.startTime), "EEEE, MMMM d, yyyy")}
              <br />
              {selectedSlotInfo &&
                format(parseISO(selectedSlotInfo.startTime), "h:mm a")}{" "}
              Pacific Time
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
