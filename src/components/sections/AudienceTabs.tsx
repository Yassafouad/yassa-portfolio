"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Audience, Service } from "@/content/types";
import { Icon } from "@/components/ui/icons";

const ids: Audience[] = ["clients", "companies", "partners"];

const defaultLabels: Record<Audience, string> = {
  clients: "For clients",
  companies: "For companies",
  partners: "For partners",
};

interface Props {
  services: Service[];
  labels?: Record<Audience, string>;
  tablistLabel?: string;
}

export function AudienceTabs({ services, labels = defaultLabels, tablistLabel = "Who is this for" }: Props) {
  const [active, setActive] = useState<Audience>("clients");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent, index: number) {
    // Arrow keys follow the reading direction: in RTL, ArrowLeft moves forward.
    const rtl = (e.currentTarget as HTMLElement).closest("[dir=rtl]") !== null;
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    const delta = e.key === forward ? 1 : e.key === back ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + ids.length) % ids.length;
    setActive(ids[next]);
    refs.current[next]?.focus();
  }

  const shown = services.filter((s) => s.audiences.includes(active));

  return (
    <div>
      <div
        role="tablist"
        aria-label={tablistLabel}
        className="inline-flex flex-wrap gap-1 rounded-full border border-ink p-1"
      >
        {ids.map((id, i) => {
          const selected = id === active;
          return (
            <button
              key={id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${id}`}
              aria-selected={selected}
              aria-controls="services-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                selected ? "bg-ink text-paper" : "hover:bg-sand"
              }`}
            >
              {labels[id]}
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
