import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#e8e4de] bg-[#fafaf8]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-heading text-xl italic text-[#1c1c1a]">
              Simply Beauty
            </p>
            <p className="text-xs text-[#7a7a70] mt-1 tracking-wide">
              Han Pijesak, Bosna i Hercegovina
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-10 text-xs tracking-[0.12em] uppercase text-[#7a7a70]">
            <Link
              href="https://www.instagram.com/simplybeauty.zs/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#b8967e] transition-colors duration-200"
              aria-label="Simply Beauty na Instagramu"
            >
              @simplybeauty.zs
            </Link>
            <span className="hidden md:inline text-[#e8e4de]">|</span>
            <span>
              &copy; {new Date().getFullYear()} Simply Beauty
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
