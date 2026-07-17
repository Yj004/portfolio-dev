"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { profile } from "@/data/portfolio";
import { suggestedSearches } from "@/lib/search";

const topNavLink =
  "text-[#202124] hover:underline hover:text-[#1a73e8] whitespace-nowrap py-2 px-1 cursor-pointer";

export function GoogleHome() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="relative z-20 shrink-0 flex items-center justify-end gap-4 px-4 sm:px-6 py-3 text-sm bg-white">
        <nav className="flex items-center gap-4 sm:gap-6" aria-label="Top navigation">
          <Link href="/result/profile-main" className={topNavLink}>
            About
          </Link>
          <Link href="/result/resume-pdf" className={topNavLink}>
            Resume
          </Link>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={topNavLink}
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className={topNavLink}>
            Gmail
          </a>
        </nav>
        <Link
          href="/result/profile-main"
          className="shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
          aria-label="View profile"
          title="Profile"
        >
          <ProfileAvatar size="sm" rounded="full" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-32">
        {profile.openToWork && (
          <span className="mb-4 text-xs font-medium px-3 py-1 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
            Open to opportunities
          </span>
        )}
        <GoogleLogo size="large" className="mb-8" />
        <SearchBar key="home-search" autoFocus variant="home" />

        <div className="mt-10 w-full max-w-[584px]">
          <p className="text-xs text-[#70757a] mb-3 text-center">Try searching for</p>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  router.push(`/search?q=${encodeURIComponent(term)}`);
                  router.refresh();
                }}
                className="text-xs px-3 py-1.5 rounded-full border border-[#dfe1e5] text-[#1a73e8] hover:bg-[#e8f0fe] hover:border-[#d2e3fc] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-[#f2f2f2] text-sm text-[#70757a]">
        <div className="border-b border-[#dadce0] px-6 py-3">India</div>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 px-6 py-3">
          <div className="flex flex-wrap gap-4">
            <button type="button" onClick={() => router.push("/search?q=experience")} className="hover:underline cursor-pointer">
              Experience
            </button>
            <button type="button" onClick={() => router.push("/search?q=projects")} className="hover:underline cursor-pointer">
              Projects
            </button>
            <button type="button" onClick={() => router.push("/search?q=onescan")} className="hover:underline cursor-pointer">
              OneScan
            </button>
            <button type="button" onClick={() => router.push("/result/resume-pdf")} className="hover:underline cursor-pointer">
              Resume
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline cursor-pointer">
              <LinkedInIcon size={14} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline cursor-pointer">
              <GitHubIcon size={14} /> GitHub
            </a>
            <Link href="/result/contact" className="hover:underline cursor-pointer">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
