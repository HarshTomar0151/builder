"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { STEPS, bank9, demo12, units6, type Dir } from "@/lib/addlisting-data";
import { Body, BottomBar, Frame, MainCard, Stepper } from "@/components/addlisting/Shell";
import { WizCtx, initial, type Wiz } from "@/components/addlisting/state";
import { LocationStep, MediaStep, OverviewStep, TypeStep, ViewsStep } from "@/components/addlisting/StepsA";
import { DetailsStep, ExtraStep, PricingStep, ReviewStep, RoomsStep, SubmittedStep } from "@/components/addlisting/StepsB";
import { DeveloperStep, EditAllUnits, ProjectDetailsStep, TimelineStep, UnitsStep } from "@/components/addlisting/ProjectSteps";

export default function AddListingPage() {
  return (
    <Suspense>
      <Wizard />
    </Suspense>
  );
}

/** Review shortcuts: /add-listing?flow=project&step=9&uploaded=1&units=1&done=1 … (see README of the screens) */
function fromQuery(q: URLSearchParams): Wiz {
  const flow = q.get("flow") === "project" ? "project" : "second";
  const w: Wiz = { ...initial, flow, step: Math.min(10, Math.max(1, Number(q.get("step")) || 1)), done: q.get("done") === "1" };
  if (flow === "project") Object.assign(w, { verified: true, phone: "054-123-4567" });
  if (q.get("uploaded") === "1") w.photos = demo12;
  if (q.get("view") === "1") w.views = { ...w.views, North: [bank9[1].src, bank9[4].src] };
  if (q.get("storage") === "1") w.storage = true;
  if (q.get("shared") === "1") w.shared = true;
  if (q.get("sale") === "1") w.sale = true;
  if (q.get("agency") === "1") w.agency = "fee";
  if (q.get("dev")) Object.assign(w, { dev: "Delta Cartel Ltd", proj: "Sea Breeze Towers" });
  if (q.get("units") === "1") w.units = units6.map((u) => ({ ...u }));
  const st = q.get("stage");
  if (st) {
    const stage = st.charAt(0).toUpperCase() + st.slice(1);
    const t = [false, false, false, false, false, false, false, false, true];
    if (stage === "Occupancy") t.fill(true); else t[0] = t[1] = t[2] = true;
    Object.assign(w, { stage, tsteps: t, year: stage === "Occupancy" ? "Now" : "2036" });
  }
  if (q.get("change") === "1") Object.assign(w, { changing: true, phone: "052-765-4321" });
  if (q.get("rooms") === "1") w.roomList = [{ id: "r1", type: "Master bedroom", name: "Master bedroom", photos: [bank9[4].src, bank9[5].src], window: "North", features: ["Air conditioning", "Natural light"] }, { id: "r2", type: "Kitchen", name: "Kitchen", photos: [bank9[1].src], window: "East", features: ["Furnished"] }];
  return w;
}

function Wizard() {
  const router = useRouter();
  const sp = useSearchParams();
  const [q, setQ] = useState(() => new URLSearchParams(sp.toString()));
  const [s, setS] = useState<Wiz>(() => fromQuery(q));
  const [editAll, setEditAll] = useState(q.get("edit") !== null);

  const set = useCallback((p: Partial<Wiz>) => setS((c) => ({ ...c, ...p })), []);
  const go = useCallback((step: number) => {
    setQ(new URLSearchParams());
    setS((c) => ({ ...c, step: Math.min(10, Math.max(1, step)) }));
  }, []);
  const steps = STEPS[s.flow];
  const i = s.step - 1;

  useEffect(() => {
    window.scrollTo(0, 0);
    const u = new URL(window.location.href);
    u.search = `?flow=${s.flow}&step=${s.step}${s.done ? "&done=1" : ""}`;
    window.history.replaceState(null, "", u);
  }, [s.step, s.done, s.flow, editAll]);

  const ctx = useMemo(() => ({ s, set, go, next: () => go(s.step + 1), back: () => go(s.step - 1), q }), [s, set, go, q]);

  if (editAll) {
    return (
      <WizCtx.Provider value={ctx}>
        <Frame footer>
          <EditAllUnits onCancel={() => setEditAll(false)} onSave={(units) => { set({ units }); setEditAll(false); }} />
        </Frame>
      </WizCtx.Provider>
    );
  }

  const id = steps[i].id;
  const content = (() => {
    switch (id) {
      case "type": return <TypeStep />;
      case "developer": return <DeveloperStep />;
      case "location": return <LocationStep />;
      case "details": return s.flow === "project" ? <ProjectDetailsStep /> : <DetailsStep />;
      case "media": return <MediaStep />;
      case "overview": return <OverviewStep />;
      case "views": return <ViewsStep />;
      case "rooms": return <RoomsStep />;
      case "pricing": return <PricingStep />;
      case "extra": return <ExtraStep />;
      case "timeline": return <TimelineStep />;
      case "units": return <UnitsStep onEditAll={() => setEditAll(true)} />;
      default: return <ReviewStep />;
    }
  })();

  const project = s.flow === "project";
  const last = s.step === 10;
  const skippable = id === "media" || id === "views" || id === "rooms";
  const nextLabel = last ? (project ? "Submit project" : "Submit listing") : id === "units" ? "Save and Continue to Contact & Review" : `Next: ${steps[i + 1].label}`;
  const reset = () => { setS({ ...initial }); setQ(new URLSearchParams()); };

  return (
    <WizCtx.Provider value={ctx}>
      <Frame footer={s.done}>
        <Body stepper={<Stepper flow={s.flow} step={s.step} done={s.done} />}>
          <MainCard>{s.done ? <SubmittedStep onAnother={reset} /> : content}</MainCard>
        </Body>
        {!s.done && (
          <BottomBar
            onSave={() => router.push("/my-ads")}
            back={i === 0 ? { label: "Cancel", chevron: false, onClick: () => router.push("/my-ads") } : { label: `Back to ${steps[i - 1].label}`, onClick: () => go(s.step - 1) }}
            skip={skippable ? () => go(s.step + 1) : undefined}
            next={{ label: nextLabel, check: last, onClick: () => (last ? set({ done: true }) : go(s.step + 1)) }}
          />
        )}
      </Frame>
    </WizCtx.Provider>
  );
}

export type { Dir };
