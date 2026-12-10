export function Footer() {
  return (
    <footer className="mt-10 border-t border-[#E2E8F0] bg-[#F1F5F9]">
      <div className="mx-auto flex h-[69px] max-w-[1100px] items-center justify-between px-6 text-sm font-medium leading-5 text-[#475569] lg:px-0">
        <span>© 2026 LifeMatch Inc. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
