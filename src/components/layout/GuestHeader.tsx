import Link from "next/link";
import { Fi } from "../ui/Fi";

/** Figma: Profile 0.1 header (1440 frame, content width 1100) */
export function GuestHeader({
  onSignIn,
  onRegister,
  onMenu,
  home,
}: {
  onSignIn?: () => void;
  onRegister?: () => void;
  /** home variant: hamburger opens "My searches", no help button, 28px wordmark */
  onMenu?: () => void;
  home?: boolean;
}) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      <div className="mx-auto max-w-[1100px] px-6 pt-8 lg:px-0">
        {/* top row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button aria-label="Menu" onClick={onMenu} className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#0f172a] transition hover:scale-105 active:scale-95">
              <Fi name="menu" size={20} />
            </button>
            <Link href="/" className={`font-bold ${home ? "text-[28px] leading-9" : "text-xl leading-7"}`}>LifeMatch</Link>
          </div>

          <div className="flex items-center gap-3 text-sm font-medium leading-5">
            {/* Badge Text: 117x40, pill, bg white 14%, px 14, gap 8 */}
            <button className="flex h-10 items-center gap-2 rounded-full bg-white/[0.14] px-[14px]">
              <Fi name="globe" size={16} /> Eng | USD
            </button>
            {!home && (
              <button
                aria-label="Help"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.14]"
              >
                <Fi name="help" size={20} />
              </button>
            )}
            <span className={`px-1 ${home ? "font-bold" : ""}`}>List your property</span>
            {/* Hdr Register: 99x42, pill, 1px white border, py 12 px 24 */}
            <button
              onClick={onRegister}
              className="h-[42px] rounded-full border border-white px-6 text-sm font-medium"
            >
              Register
            </button>
            <button
              onClick={onSignIn}
              className="h-[42px] rounded-full bg-white px-6 text-sm font-semibold text-[#0aa0fc]"
            >
              Sign in
            </button>
          </div>
        </div>

        {/* nav row */}
        <nav className="mt-4 flex items-center gap-6 text-sm leading-5">
          {/* Explore pill: 136x48, gradient border #10D1FC → #08A1FA */}
          <Link
            href="/explore"
            className="rounded-full p-px"
            style={{ background: "linear-gradient(135deg,#10D1FC 0%,#0CDBFB 50%,#08A1FA 100%)" }}
          >
            <span
              className="flex h-[46px] items-center gap-3 rounded-full px-[26px] font-medium"
              style={{
                background:
                  "linear-gradient(135deg,rgba(10,192,252,.28),rgba(26,238,251,.12)), rgba(8,15,38,.55)",
              }}
            >
              <Fi name="search" size={21} />
              Explore
            </span>
          </Link>
          <button type="button" onClick={onSignIn} className="flex items-center gap-2 font-normal hover:opacity-80">
            <Fi name="heartWhite" size={21} /> My Wishlist
          </button>
          <button type="button" onClick={onSignIn} className="flex items-center gap-2 font-normal hover:opacity-80">
            <Fi name="mapWhite" size={18} /> My LifeMap
          </button>
        </nav>
      </div>
    </header>
  );
}
