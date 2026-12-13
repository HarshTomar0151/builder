"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AccountShell, Avatar, cardCls, PageTitle, setProfilePhoto, solidBtn } from "@/components/account/AccountShell";
import { AreaModal, HoursModal, defaultHours, type DayHours } from "@/components/account/ProfileModals";
import { ICamera, IChevDown, IChevUp, IPencil, ISearch } from "@/components/account/AccIcons";
import { FCheck, FHome, FMail, FUpload, FUser } from "@/components/account/FigmaIcons";
import { account, roles, weekDays, type Role } from "@/lib/account-data";

export default function ProfilePage() {
  return (
    <Suspense>
      <Profile />
    </Suspense>
  );
}

/** Figma Booking/Label 12/18 bold, text/secondary */
const labelCls = "text-xs font-bold leading-[18px] text-[#475569]";
/** Figma pill button: radius 99, border 1px border/default, bg/surface */
const pillBtn = "inline-flex items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white text-sm font-medium leading-5 text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]";
const inputText = "min-w-0 flex-1 bg-transparent text-sm leading-5 text-[#0F172A] outline-none placeholder:text-[#94A3B8]";

/** Figma "Input": Fill × 50, radius 12, border 1px border/default, padding 0/16, gap 10 */
function Shell({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <div className={`flex h-[50px] items-center gap-[10px] rounded-xl border border-[#E2E8F0] px-4 transition focus-within:border-[#01A3FE] ${muted ? "bg-[#F1F5F9]" : "bg-white"}`}>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

/** Figma "Logo dropzone": Fill × 124, radius/card, 1px dashed (6, 5) border/brand, padding 24, gap 6, bg/brand-soft */
function Dropzone({ logo, onPick }: { logo: string | null; onPick: (f: File) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <button type="button" onClick={() => ref.current?.click()} className="relative flex w-full flex-col items-center gap-1.5 rounded-lg border border-transparent bg-[#EBFEFF] p-6 transition hover:bg-[#DDFBFF]">
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) onPick(f); e.target.value = ""; }} />
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
        <rect x=".5" y=".5" rx="7.5" fill="none" stroke="#01A3FE" strokeDasharray="6 5" style={{ width: "calc(100% - 1px)", height: "calc(100% - 1px)" }} />
      </svg>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt="Company logo" className="h-12 max-w-[200px] rounded-lg bg-white object-contain" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/figma/account/upload-circle.svg" alt="" width={48} height={48} className="h-12 w-12" />
      )}
      <span className="flex gap-1 text-sm font-medium leading-5 text-[#475569]">
        <span className="text-[#0284D6]">Click here</span> {logo ? "to replace your company logo." : "to upload your company logo."}
      </span>
    </button>
  );
}

function Profile() {
  const q = useSearchParams();
  const initRole = (roles.find((r) => r.id === q.get("role"))?.id ?? "owner") as Role;
  const [role, setRole] = useState<Role>(initRole);
  const [tab, setTab] = useState<"personal" | "pro">(q.get("tab") === "pro" ? "pro" : "personal");
  const [dd, setDd] = useState(q.get("dropdown") === "1");
  const [modal, setModal] = useState<null | "area" | "hours">(q.get("modal") === "area" ? "area" : q.get("modal") === "hours" ? "hours" : null);
  const [area, setArea] = useState<string[]>([]);
  const [hours, setHours] = useState<DayHours[]>(defaultHours);
  const [bio, setBio] = useState("");
  const [name, setName] = useState(account.name);
  const [saved, setSaved] = useState(false);
  const [logo, setLogo] = useState<string | null>(null);
  const [photoErr, setPhotoErr] = useState("");
  const photoRef = useRef<HTMLInputElement>(null);
  useEffect(() => () => { setProfilePhoto(null); }, []);

  const pickPhoto = (f: File) => {
    if (!f.type.startsWith("image/")) return setPhotoErr("Please choose a JPG, PNG or GIF image.");
    if (f.size > 2 * 1024 * 1024) return setPhotoErr("That file is larger than 2MB.");
    setPhotoErr("");
    setProfilePhoto(URL.createObjectURL(f));
  };
  const pickLogo = (f: File) => {
    if (!f.type.startsWith("image/")) return;
    setLogo((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(f); });
  };

  const owner = role === "owner";
  const showTab = owner ? "personal" : tab;
  const roleLabel = roles.find((r) => r.id === role)!.label;

  return (
    <AccountShell active="profile" role={owner ? "Owner" : "Agent"} minH={1062}>
      <PageTitle title="Profile" sub="Manage your personal information and Life-Map preferences" />

      {/* Profile header: Fill 720 × Hug 147.6, padding 24, gap 24 */}
      <section className={`${cardCls} flex items-center gap-6 p-6`}>
        <div className="relative h-24 w-24 shrink-0">
          <Avatar size={96} />
          <button type="button" aria-label="Change photo" onClick={() => photoRef.current?.click()} className="absolute bottom-0 right-0 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#01A3FE] text-white transition hover:bg-[#0284D6]">
            <ICamera size={12} strokeWidth={2} />
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-sm font-medium leading-5 text-[#0F172A]">Profile Picture</div>
          <div className="text-xs leading-[18px] text-[#475569]">JPG, PNG or GIF. Max size 2MB.</div>
          <input ref={photoRef} type="file" accept="image/png,image/jpeg,image/gif" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) pickPhoto(f); e.target.value = ""; }} />
          <button type="button" onClick={() => photoRef.current?.click()} className={`${pillBtn} h-11 w-fit px-[22px]`}>
            <FUpload size={18} /> Upload New Photo
          </button>
          {photoErr && <div className="text-xs leading-[18px] text-[#DC2626]">{photoErr}</div>}
        </div>
      </section>

      {/* role: padding 24, gap 16 */}
      <section className={`${cardCls} relative mt-6 flex flex-col gap-4 p-6`}>
        <div className="text-sm font-medium leading-5 text-[#0F172A]">How do you define yourself?</div>
        <div className="text-xs leading-[18px] text-[#475569]">Select your role to customize your profile</div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setDd((o) => !o)}
            className={`flex h-[50px] w-full items-center justify-between rounded-xl border bg-white px-4 text-sm font-medium leading-5 text-[#0F172A] transition ${dd ? "border-[#01A3FE]" : "border-[#E2E8F0]"}`}
          >
            {roleLabel} {dd ? <IChevUp size={20} /> : <IChevDown size={20} />}
          </button>
          {dd && (
            <div className="absolute left-0 right-0 top-[58px] z-20 flex flex-col gap-1 rounded-lg border border-[#E2E8F0] bg-white p-2 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => { setRole(r.id); setDd(false); }}
                  className={`flex h-11 w-full items-center justify-between rounded-lg px-[14px] text-sm font-medium leading-5 ${r.id === role ? "bg-[#EBFEFF] text-[#0284D6]" : "text-[#0F172A] hover:bg-[#F8FAFC]"}`}
                >
                  {r.label} {r.id === role && <FCheck size={16} className="text-[#0284D6]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* details: padding 25, gap 22 */}
      <section className={`${cardCls} mt-6 flex flex-col gap-[22px] p-[25px]`}>
        {/* Tabs: radius 99, padding 4, gap 4, bg/subtle. Owner = Fixed 320 (one Fill tab), agent = Hug 331 */}
        <div className={`flex h-12 items-center gap-1 rounded-full bg-[#F1F5F9] p-1 ${owner ? "w-[320px]" : "w-fit"}`}>
          {([["personal", "Personal Details"], ...(owner ? [] : [["pro", "Professional Details"]])] as [string, string][]).map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k as "personal" | "pro")}
              className={`h-10 rounded-full px-5 text-sm font-medium leading-5 transition ${owner ? "flex-1" : ""} ${showTab === k ? "bg-white text-[#0284D6] shadow-[0_4px_16px_rgba(15,23,41,.06)]" : "text-[#475569] hover:text-[#0F172A]"}`}
            >
              {l}
            </button>
          ))}
        </div>

        {showTab === "personal" ? (
          <>
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Personal Details</h2>
              <p className="text-sm leading-5 text-[#475569]">Update your personal details and contact information</p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <Field label="Full Name*">
                <Shell>
                  <input value={name} onChange={(e) => setName(e.target.value)} className={inputText} />
                  <FUser size={18} className="text-[#475569]" />
                </Shell>
              </Field>
              <Field label="Email Address*">
                <Shell muted>
                  <span className="min-w-0 flex-1 truncate text-sm leading-5 text-[#475569]">{account.email}</span>
                  <FMail size={18} className="text-[#94A3B8]" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-[10px] py-1 text-xs font-bold leading-[18px] text-[#16A34A]">
                    <FCheck size={12} /> Verified
                  </span>
                </Shell>
              </Field>
            </div>

            <div className="flex gap-5">
              <div className="flex w-[414px] shrink-0 flex-col gap-1.5">
                <label className={labelCls}>Phone Number*</label>
                <div className="flex items-center gap-3">
                  <button type="button" className="flex h-[46px] w-[90px] shrink-0 items-center justify-between rounded-xl border border-[#E2E8F0] bg-white pl-4 pr-[14px] text-sm leading-5 text-[#0F172A]">
                    +972 <IChevDown size={16} />
                  </button>
                  <input placeholder="000-000-0000" className="h-[46px] min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm leading-5 text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:border-[#01A3FE]" />
                  <button type="button" disabled className="h-[46px] shrink-0 rounded-full bg-[#F1F5F9] px-6 text-sm font-medium leading-5 text-[#94A3B8]">Send Code</button>
                </div>
                <p className="text-xs leading-[18px] text-[#475569]">We&apos;ll send a 6-digit code to verify your number.</p>
              </div>
              {!owner && (
                <div className="min-w-0 flex-1">
                  <Field label="Office Location">
                    <Shell>
                      <input placeholder="Search office location..." className={inputText} />
                      <ISearch size={16} className="text-[#475569]" />
                    </Shell>
                  </Field>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className={`${labelCls} flex items-center gap-1.5`}>
                Bio <span className="font-normal text-[#94A3B8]">({bio.length}/500)</span>
              </label>
              <textarea
                value={bio}
                maxLength={500}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us about yourself…"
                className="h-[120px] w-full resize-none rounded-lg border-[.8px] border-[#E7E7E7] bg-white p-4 text-sm leading-5 text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:border-[#01A3FE]"
              />
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Professional Details</h2>
              <p className="text-sm leading-5 text-[#475569]">Update your company details, area of work and availability</p>
            </div>

            <Field label="Company Name">
              <Shell>
                <input placeholder="Enter your company name" className={inputText} />
                <FHome size={18} className="text-[#475569]" />
              </Shell>
            </Field>

            <Field label="Company Logo">
              <Dropzone logo={logo} onPick={pickLogo} />
            </Field>

            {/* rows are inset 16px on both sides, padding 4 */}
            <div className="flex items-start justify-between gap-6 px-4 py-1">
              <div className="flex flex-col gap-1">
                <div className="text-sm font-medium leading-5 text-[#0F172A]">Area of work</div>
                <div className="text-xs leading-[18px] text-[#475569]">{area.length ? `Tel Aviv-Yafo · ${area.join(", ")}` : "No area configured. Choose where you operate and which neighbourhoods you cover."}</div>
              </div>
              <button type="button" onClick={() => setModal("area")} className={`${pillBtn} h-[38px] shrink-0 gap-1.5 px-4`}>
                <IPencil size={16} /> Edit
              </button>
            </div>

            <div className="flex min-h-[172px] items-start justify-between gap-6 px-4 py-1">
              <div className="flex flex-1 flex-col gap-1">
                <div className="text-sm font-medium leading-5 text-[#0F172A]">Working Hours</div>
                <div className="text-xs leading-[18px] text-[#475569]">Let your clients know when you are available to connect. You can update schedule at anytime from your profile settings.</div>
                <div className="mt-3 flex gap-2">
                  {weekDays.map((d, i) => (
                    <span key={d} className={`inline-flex h-[26px] items-center rounded-full px-3 text-xs font-bold leading-[18px] ${hours[i].on ? "bg-[#CCFAFF] text-[#0284D6]" : "bg-[#F1F5F9] text-[#475569]"}`}>{d.slice(0, 3)}</span>
                  ))}
                </div>
              </div>
              <button type="button" onClick={() => setModal("hours")} className={`${pillBtn} h-[38px] shrink-0 gap-1.5 px-4`}>
                <IPencil size={16} /> Edit
              </button>
            </div>
          </>
        )}

        <div className="flex justify-end">
          <button type="button" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1600); }} className={`${solidBtn} h-[46px] px-7`}>
            {saved ? "Saved" : "Save Changes"}
          </button>
        </div>
      </section>

      {modal === "area" && <AreaModal initial={area} onClose={() => setModal(null)} onSave={(v) => { setArea(v); setModal(null); }} />}
      {modal === "hours" && <HoursModal initial={hours} onClose={() => setModal(null)} onSave={(v) => { setHours(v); setModal(null); }} />}
    </AccountShell>
  );
}
