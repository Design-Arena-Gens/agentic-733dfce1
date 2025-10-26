"use client";

import { Building2, CalendarCheck, RefreshCw } from "lucide-react";

type DashboardHeaderProps = {
  propertyName: string;
  managerName: string;
  lastSynced: string;
};

export function DashboardHeader({ propertyName, managerName, lastSynced }: DashboardHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-primary-500/10 p-4 text-primary-600">
          <Building2 className="h-7 w-7" strokeWidth={1.8} />
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-primary-600">
            {managerName}
          </p>
          <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">{propertyName}</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-600">
            Monitor feedback across Google, MakeMyTrip, Booking.com and TripAdvisor with AI-powered
            insights tailored for Indian hospitality teams.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-subtle/50">
        <CalendarCheck size={16} className="text-primary-500" />
        <span>{lastSynced}</span>
        <span className="h-4 w-px bg-slate-200" />
        <button className="flex items-center gap-2 rounded-full bg-primary-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-primary-600">
          <RefreshCw size={16} strokeWidth={1.7} />
          Refresh now
        </button>
      </div>
    </header>
  );
}
