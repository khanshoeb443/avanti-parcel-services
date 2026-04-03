"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const DEMO_TRACKING: Record<string, {
  id: string; status: string; statusColor: string; statusBg: string;
  origin: string; destination: string; eta: string; carrier: string;
  timeline: { time: string; location: string; event: string; done: boolean }[];
}> = {
  "AVP2024001234": {
    id: "AVP2024001234", status: "Out for Delivery", statusColor: "text-emerald-700", statusBg: "bg-emerald-100",
    origin: "Mumbai Hub", destination: "Andheri East, Mumbai", eta: "Today by 7:00 PM", carrier: "Courier ID: DL-9841",
    timeline: [
      { time: "08:30 AM", location: "Mumbai Hub", event: "Parcel picked up by delivery agent", done: true },
      { time: "09:45 AM", location: "Andheri Sorting Facility", event: "Sorted and assigned to route DL-9841", done: true },
      { time: "11:00 AM", location: "Andheri East", event: "Out for delivery", done: true },
      { time: "By 7:00 PM", location: "Your Address", event: "Expected delivery", done: false },
    ],
  },
  "AVP2024005678": {
    id: "AVP2024005678", status: "In Transit", statusColor: "text-blue-700", statusBg: "bg-blue-100",
    origin: "Delhi Distribution Center", destination: "Pune, Maharashtra", eta: "Tomorrow by 2:00 PM", carrier: "Courier ID: TR-2210",
    timeline: [
      { time: "Yesterday 6:00 PM", location: "Delhi", event: "Shipment booked and picked up", done: true },
      { time: "Yesterday 11:00 PM", location: "Delhi Air Hub", event: "Loaded on flight AI-4421", done: true },
      { time: "Today 5:30 AM", location: "Mumbai Airport", event: "Arrived at Mumbai Hub", done: true },
      { time: "Today 9:00 AM", location: "Mumbai Hub", event: "Dispatched toward Pune", done: true },
      { time: "Tomorrow 2:00 PM", location: "Pune", event: "Expected delivery", done: false },
    ],
  },
  "AVP2024009999": {
    id: "AVP2024009999", status: "Delivered", statusColor: "text-emerald-700", statusBg: "bg-emerald-100",
    origin: "Bangalore", destination: "Chennai, Tamil Nadu", eta: "Delivered on Apr 2, 2025", carrier: "Courier ID: CH-7732",
    timeline: [
      { time: "Apr 1, 10:00 AM", location: "Bangalore Hub", event: "Parcel collected from sender", done: true },
      { time: "Apr 1, 3:00 PM", location: "Hosur Road Facility", event: "Sorted and in transit", done: true },
      { time: "Apr 2, 7:00 AM", location: "Chennai Hub", event: "Arrived at destination city", done: true },
      { time: "Apr 2, 11:30 AM", location: "T. Nagar, Chennai", event: "Delivered — Received by Recipient", done: true },
    ],
  },
};

function TrackingContent() {
  const searchParams = useSearchParams();
  const [trackingId, setTrackingId] = useState(searchParams.get("id") || "");
  const [result, setResult] = useState<typeof DEMO_TRACKING[string] | null | "not_found">(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = () => {
    if (!trackingId.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const found = DEMO_TRACKING[trackingId.trim().toUpperCase()];
      setResult(found || "not_found");
      setLoading(false);
    }, 1200);
  };

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setTrackingId(id);
      setLoading(true);
      setTimeout(() => {
        const found = DEMO_TRACKING[id.trim().toUpperCase()];
        setResult(found || "not_found");
        setLoading(false);
      }, 1200);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero banner */}
      <div className="bg-navy py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff, #fff 1px, transparent 1px, transparent 30px)" }} />
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-brand/20 blur-[80px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand/15 border border-brand/30 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            Real-Time Tracking
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-sora)" }}>
            Track Your <span className="text-gradient">Shipment</span>
          </h1>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            Enter your tracking ID to get live status, location updates, and estimated delivery time.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        {/* Search box */}
        <div className="bg-white rounded-2xl shadow-xl shadow-navy/5 border border-navy/5 p-6 mb-8">
          <label className="block text-sm font-semibold text-navy mb-2">Tracking Number</label>
          <div className="flex gap-3">
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              placeholder="e.g. AVP2024001234"
              className="flex-1 border border-navy/15 rounded-xl px-4 py-3.5 text-sm text-navy placeholder-navy/30 focus:border-brand transition-all"
            />
            <button
              onClick={handleTrack}
              disabled={loading || !trackingId.trim()}
              className="px-6 py-3.5 bg-brand text-white font-semibold rounded-xl hover:bg-brand/90 disabled:opacity-50 transition-all flex items-center gap-2 text-sm"
            >
              {loading ? (
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.3"/><path d="M3 12A9 9 0 0112 3"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              )}
              {loading ? "Tracking..." : "Track"}
            </button>
          </div>
          <p className="text-navy/40 text-xs mt-3">
            Demo IDs: <button onClick={() => setTrackingId("AVP2024001234")} className="text-brand hover:underline">AVP2024001234</button>,{" "}
            <button onClick={() => setTrackingId("AVP2024005678")} className="text-brand hover:underline">AVP2024005678</button>,{" "}
            <button onClick={() => setTrackingId("AVP2024009999")} className="text-brand hover:underline">AVP2024009999</button>
          </p>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="bg-white rounded-2xl border border-navy/5 p-6 animate-pulse">
            <div className="h-6 bg-navy/5 rounded-lg w-1/3 mb-4" />
            <div className="h-4 bg-navy/5 rounded w-2/3 mb-2" />
            <div className="h-4 bg-navy/5 rounded w-1/2" />
          </div>
        )}

        {/* Result */}
        {!loading && result && result !== "not_found" && (
          <div className="bg-white rounded-2xl shadow-xl shadow-navy/5 border border-navy/5 overflow-hidden">
            {/* Status header */}
            <div className="bg-navy p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-1">Tracking ID</p>
                  <p className="font-display text-white font-bold text-lg" style={{ fontFamily: "var(--font-sora)" }}>{result.id}</p>
                </div>
                <span className={`${result.statusBg} ${result.statusColor} text-sm font-bold px-4 py-2 rounded-xl`}>
                  {result.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
                <div>
                  <p className="text-white/40 text-xs mb-1">From</p>
                  <p className="text-white text-sm font-medium">{result.origin}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-1">To</p>
                  <p className="text-white text-sm font-medium">{result.destination}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-1">ETA</p>
                  <p className="text-brand text-sm font-semibold">{result.eta}</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="p-6">
              <h3 className="font-semibold text-navy mb-6 text-sm uppercase tracking-wider">Shipment Timeline</h3>
              <div className="space-y-0">
                {result.timeline.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    {/* Dot + line */}
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${step.done ? "bg-brand" : "bg-navy/10 border-2 border-dashed border-navy/20"}`}>
                        {step.done ? (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-navy/30" />
                        )}
                      </div>
                      {i < result.timeline.length - 1 && (
                        <div className={`w-0.5 flex-1 my-1 ${step.done ? "bg-brand/30" : "bg-navy/10"}`} style={{ minHeight: "32px" }} />
                      )}
                    </div>
                    {/* Content */}
                    <div className="pb-6 flex-1">
                      <p className={`font-semibold text-sm ${step.done ? "text-navy" : "text-navy/40"}`} style={{ fontFamily: "var(--font-sora)" }}>
                        {step.event}
                      </p>
                      <p className="text-navy/45 text-xs mt-1">
                        {step.time} · {step.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-4 border-t border-navy/5 flex items-center justify-between">
              <p className="text-navy/40 text-xs">{result.carrier}</p>
              <a href="/contact" className="text-brand text-xs font-semibold hover:underline">Need help? Contact us →</a>
            </div>
          </div>
        )}

        {/* Not found */}
        {!loading && result === "not_found" && (
          <div className="bg-white rounded-2xl border border-red-100 p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="8" y1="8" x2="14" y2="14"/><line x1="14" y1="8" x2="8" y2="14"/>
              </svg>
            </div>
            <h3 className="font-bold text-navy mb-2" style={{ fontFamily: "var(--font-sora)" }}>Tracking ID Not Found</h3>
            <p className="text-navy/50 text-sm max-w-sm mx-auto">
              We couldn&apos;t find any shipment with that ID. Please double-check the number or contact our support team.
            </p>
            <a href="/contact" className="mt-4 inline-block text-brand text-sm font-semibold hover:underline">Contact Support →</a>
          </div>
        )}

        {/* Info cards */}
        {!result && !loading && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            {[
              { icon: "📦", title: "Real-Time Updates", desc: "Get live status and location of your parcel" },
              { icon: "🔔", title: "SMS Alerts", desc: "Receive delivery notifications automatically" },
              { icon: "📞", title: "Support Available", desc: "Call or WhatsApp us anytime for help" },
            ].map((c) => (
              <div key={c.title} className="bg-white rounded-xl border border-navy/5 p-5 text-center">
                <div className="text-2xl mb-2">{c.icon}</div>
                <p className="font-semibold text-navy text-sm mb-1" style={{ fontFamily: "var(--font-sora)" }}>{c.title}</p>
                <p className="text-navy/45 text-xs">{c.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><div className="text-navy/40">Loading...</div></div>}>
      <TrackingContent />
    </Suspense>
  );
}
