"use client";

import { useRef, useState } from "react";
import { Camera, Check, MapPin, Search, Upload } from "@/components/ui/Icons";
import { CloseButton, Modal } from "../ui/Modal";
import { cafePhoto, googleSuggestions, type GoogleSuggestion, type Place } from "@/lib/places";

export interface PlaceDraft {
  name: string;
  address: string;
  photo: string | null;
}

const MAP_TILE = "/figma/7e2720b876ff902a.png";

function PinOnMap() {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm font-semibold leading-[18px] text-[#0F172A]">
        Pin on map <span className="text-[13px] font-normal text-[#475569]">Drag to the exact spot</span>
      </div>
      <div
        className="relative h-[84px] overflow-hidden rounded-xl bg-[#CFE6F5] bg-cover bg-center"
        style={{ backgroundImage: `url(${MAP_TILE})` }}
      >
        <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-grab place-items-center rounded-full border-[3px] border-white bg-[#EC4899] shadow-[0_2px_8px_rgba(0,0,0,.25)]">
          <MapPin size={18} className="text-[#4A1D3F]" />
        </span>
      </div>
    </div>
  );
}

function PhotoBlock({ photo, google, onPick }: { photo: string; google: boolean; onPick: () => void }) {
  return (
    <div
      className="relative h-[160px] overflow-hidden rounded-xl bg-slate-200 bg-cover bg-center"
      style={{ backgroundImage: `url(${photo})` }}
    >
      <button
        type="button"
        onClick={onPick}
        className="absolute right-3.5 top-3.5 flex items-center gap-2 rounded-full bg-white py-2 pl-3.5 pr-4 text-sm font-semibold leading-[18px] text-[#0F172A] shadow-[0_4px_12px_rgba(0,0,0,.18)]"
      >
        <Camera size={16} /> Change photo
      </button>
      {google && (
        <span className="absolute bottom-3 left-3.5 flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-xs font-semibold leading-[15px] text-[#16A34A] shadow-[0_2px_8px_rgba(0,0,0,.15)]">
          <Check size={13} strokeWidth={2.5} /> Photo from Google
        </span>
      )}
    </div>
  );
}

function UploadBox({ onPick }: { onPick: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-[#7DD3FC] bg-[#F8FAFC] p-6 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-[#EEF2F7] text-brand">
        <Camera size={22} />
      </span>
      <div className="mt-3 text-base font-semibold text-[#0F172A]">Add a photo of this place</div>
      <div className="mt-1.5 text-[13px] text-[#475569]">A photo helps you recognise it fast on the map</div>
      <button
        type="button"
        onClick={onPick}
        className="mt-2.5 flex h-[38px] items-center gap-1.5 rounded-full bg-brand px-5 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(1,163,254,.3)] transition hover:bg-brand-dark"
      >
        <Upload size={16} /> Upload photo
      </button>
    </div>
  );
}

/**
 * Add place (Figma 7.5-7.7 / 8.4-8.6) and Edit place (7.3 / 8.7): 560 wide modal.
 * add: name -> Google suggestions / "add manually" -> picked | manual.   edit: starts in "picked".
 */
export function AddPlaceModal({
  edit,
  onClose,
  onSave,
  onRemove,
}: {
  edit?: Place;
  onClose: () => void;
  onSave: (d: PlaceDraft) => void;
  onRemove?: () => void;
}) {
  const [name, setName] = useState(edit?.name ?? "");
  const [step, setStep] = useState<"type" | "picked" | "manual">(edit ? "picked" : "type");
  const [picked, setPicked] = useState<GoogleSuggestion | null>(
    edit ? { id: "e", name: edit.name, address: edit.address, type: "Cafe" } : null,
  );
  const [address, setAddress] = useState(edit ? `${edit.address.replace(/, Israel$/, "")}, Tel Aviv-Yafo, Israel` : "");
  const [photo, setPhoto] = useState<string | null>(edit ? edit.photo : null);
  const file = useRef<HTMLInputElement>(null);

  const suggestions = name.trim().length >= 2 ? googleSuggestions.filter((s) => s.name.toLowerCase().startsWith(name.trim().toLowerCase().slice(0, 3))) : [];
  const pickPhoto = () => file.current?.click();
  const onFile = (f?: File | null) => f && setPhoto(URL.createObjectURL(f));

  const title = edit ? "Edit place" : "Add a place";
  const sub = edit
    ? "Change the name, address or photo of your saved place."
    : step === "picked"
      ? "Picked from Google: address, pin and photo are filled for you."
      : step === "manual"
        ? "Not on Google? Fill in the details yourself."
        : "Start with the name. Pick it from Google and we fill in the rest.";

  const canSave = name.trim().length > 0;

  return (
    <Modal onClose={onClose} className="w-full max-w-[560px] rounded-[20px] px-7 py-6 shadow-[0_24px_60px_rgba(15,23,41,.25)]">
      <input ref={file} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold leading-7 text-[#0F172A]">{title}</h2>
          <p className="mt-1 text-sm leading-[18px] text-[#475569]">{sub}</p>
        </div>
        <CloseButton onClick={onClose} className="!h-10 !w-10 !rounded-full !bg-[#F1F5F9]" />
      </div>

      <div className="mt-4 space-y-4">
        {step === "picked" && <PhotoBlock photo={photo ?? cafePhoto} google={!photo || photo === cafePhoto || !!edit} onPick={pickPhoto} />}
        {step !== "picked" && !photo && step === "manual" && <UploadBox onPick={pickPhoto} />}
        {step === "manual" && photo && <PhotoBlock photo={photo} google={false} onPick={pickPhoto} />}

        <div>
          <label className="mb-2 block text-sm font-semibold leading-[18px] text-[#0F172A]">Place name</label>
          <div
            className={`flex h-[54px] items-center gap-2.5 rounded-xl border bg-white pl-4 pr-3 ${
              step === "type" ? "border-brand ring-2 ring-brand/20" : "border-[#CBD5E1]"
            }`}
          >
            <Search size={18} className="text-[#475569]" />
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (step !== "type" && !edit) {
                  setStep("manual");
                  setPicked(null);
                }
              }}
              autoFocus={!edit}
              placeholder="Search a place or type a name"
              className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
            />
            {step === "picked" && (
              <span className="flex items-center gap-1.5 rounded-full bg-[#DCFCE7] py-1 pl-2.5 pr-3 text-[13px] font-semibold leading-4 text-[#16A34A]">
                <Check size={13} strokeWidth={2.5} /> Google
              </span>
            )}
          </div>

          {step === "type" && name.trim().length >= 2 && (
            <div className="mt-4 overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-white shadow-[0_8px_24px_rgba(0,0,0,.08)]">
              {suggestions.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setPicked(s);
                    setName(s.name);
                    setAddress(`${s.address}, Israel`);
                    setPhoto(cafePhoto);
                    setStep("picked");
                  }}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-[#F1F5F9] ${i === 0 ? "bg-[#F1F5F9]" : ""}`}
                >
                  <span className="h-11 w-11 shrink-0 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url(${cafePhoto})` }} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold leading-[19px] text-[#0F172A]">{s.name}</span>
                    <span className="block truncate text-[13px] leading-4 text-[#475569]">
                      {s.address} · {s.type}
                    </span>
                  </span>
                  <span className="text-xs font-semibold leading-[15px] text-[#16A34A]">Google</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setStep("manual")}
                className="flex w-full items-center gap-2 border-t border-[#E2E8F0] px-4 py-3.5 text-left text-sm font-semibold leading-[18px] text-brand hover:bg-[#F8FAFC]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}<img src="/figma/places/map-pin.svg" alt="" width={16} height={16} /> Not on Google? Add &quot;{name}&quot; manually
              </button>
            </div>
          )}
        </div>

        {step === "type" && (photo ? <PhotoBlock photo={photo} google={false} onPick={pickPhoto} /> : <UploadBox onPick={pickPhoto} />)}

        {step !== "type" && (
          <div>
            <label className="mb-2 block text-sm font-semibold leading-[18px] text-[#0F172A]">Address</label>
            <div className={`flex h-[49px] items-center gap-2.5 rounded-xl border border-[#CBD5E1] pl-4 pr-3 ${step === "picked" ? "bg-[#F1F5F9]" : "bg-white"}`}>
              <MapPin size={18} className="text-[#475569]" />
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, number, city"
                className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
              />
            </div>
          </div>
        )}

        {step === "picked" && !edit && picked && (
          <div className="flex items-center gap-2 rounded-xl bg-[#DCFCE7] px-3.5 py-2.5 text-xs font-medium text-[#15803D]">
            <Check size={14} /> Filled from Google · {picked.type} · you can still change anything
          </div>
        )}

        {step !== "type" && <PinOnMap />}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        {edit ? (
          <button type="button" onClick={onRemove} className="text-sm font-semibold leading-[18px] text-[#DC2626] hover:underline">
            Remove place
          </button>
        ) : (
          <span />
        )}
        <div className="flex gap-3">
          <button type="button" onClick={onClose} className="h-[45px] rounded-full border border-[#CBD5E1] px-6 text-[15px] font-semibold text-[#0F172A] hover:bg-[#F8FAFC]">
            Cancel
          </button>
          <button
            type="button"
            disabled={!canSave}
            onClick={() => onSave({ name: name.trim(), address: address || picked?.address || "", photo })}
            className="h-[43px] rounded-full bg-brand px-6 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(1,163,254,.3)] hover:bg-brand-dark disabled:opacity-50"
          >
            {edit ? "Save changes" : "Save place"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
