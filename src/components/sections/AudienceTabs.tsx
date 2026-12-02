"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Audience, Service } from "@/content/types";
import { Icon } from "@/components/ui/icons";

const tabs: { id: Audience; label: string }[] = [
  { id: "clients", label: "For clients" },
  { id: "companies", label: "For companies" },
  { id: "partners", label: "For partners" },
];

export function AudienceTabs({ services }: { services: Service[] }) {
  const [active, setActive] = useState<Audience>("clients");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent, index: number) {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    refs.current[next]?.focus();
  }

  const shown = services.filter((s) => s.audiences.includes(active));

  return (
    <div>
      <div
        role="tablist"
        aria-label="Who is this for"
        className="inline-flex flex-wrap gap-1 rounded-full border border-ink p-1"
      >
        {tabs.map((t, i) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls="services-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                selected ? "bg-ink text-paper" : "hover:bg-sand"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div id="services-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10">
        <ul>
          {shown.map((s) => (
            <li key={s.title} className="grid gap-2 border-t border-rule py-6 md:grid-cols-12 md:gap-8">
              <h3 className="flex items-center gap-4 font-display text-2xl font-bold tracking-[-0.02em] md:col-span-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-night text-gold">
                  <Icon name={s.icon} size={22} weight="light" />
                </span>
                {s.title}
              </h3>
              <p className="max-w-[52ch] text-stone md:col-span-7">{s.blurb}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
