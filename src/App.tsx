import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Globe,
  ArrowRight,
  Building2,
  GraduationCap,
  BookOpen,
  Users,
  Menu,
  Megaphone,
  X
} from 'lucide-react';
import { LAB_INFO, MEMBERS } from './data.ts';
import { RESEARCH } from './research/index.ts';
import { NEWS } from './news.ts';
import { Member, Research } from './types.ts';

/* Contact section is temporarily hidden.
import type { FormEvent } from 'react';
import { MapPin, Phone, Printer, Send, CheckCircle2 } from 'lucide-react';
import type { ContactInquiry } from './types.ts';
*/

const LOGO_URL = `${import.meta.env.BASE_URL}logo.webp`;
const NUS_COMPUTING_LOGO_URL = `${import.meta.env.BASE_URL}branding/nus-computing-logo.png`;
const GITHUB_LOGO_URL = `${import.meta.env.BASE_URL}research/logos/github.svg`;
const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'news', label: 'News', href: '#news' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'people', label: 'People', href: '#people' },
  // { id: 'contact', label: 'Contact', href: '#contact' }
] as const;
const RESEARCH_TITLE_LIMIT = 80;
const RESEARCH_ABSTRACT_LIMIT = 240;
const RESEARCH_LINK_LOGOS = new Map([
  ['arxiv.org', 'research/logos/arxiv.svg'],
  ['github.com', 'research/logos/github.svg'],
  ['huggingface.co', 'research/logos/hugging-face.svg']
]);
const NEWS_DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
});
const SORTED_NEWS = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
const RESEARCH_BY_ID = new Map(RESEARCH.map((item) => [item.id, item]));
const RESEARCH_DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
});

function truncateText(text: string, limit: number) {
  const characters = Array.from(text);
  if (characters.length <= limit) return text;
  return characters.slice(0, limit - 3).join('').trimEnd() + '...';
}

// Deterministic soft background colour for initials avatars
const AVATAR_PALETTE = [
  'bg-brand-100 text-brand-800',
  'bg-slate-200 text-slate-700',
  'bg-brand-50 text-brand-700',
  'bg-sky-100 text-sky-800',
  'bg-indigo-100 text-indigo-800'
];

const ROLE_SECTIONS: { id: Member['role']; label: string }[] = [
  { id: 'faculty', label: 'Faculty' },
  { id: 'phd', label: 'PhD Students' },
  { id: 'postdoc', label: 'Postdoctoral Fellows' },
  { id: 'ra', label: 'Research Assistants' },
  { id: 'alumni', label: 'Alumni' }
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function Avatar({ member, size = 'md' }: { member: Member; size?: 'md' | 'lg' }) {
  const [failedAvatar, setFailedAvatar] = useState<string>();
  const { avatar } = member;
  const dims = size === 'lg' ? 'size-20 text-xl' : 'size-12 text-base sm:size-16 sm:text-lg';
  const palette = AVATAR_PALETTE[member.id.length % AVATAR_PALETTE.length];
  if (avatar && avatar !== failedAvatar) {
    return (
      <img
        src={resolveMedia(avatar)}
        alt={member.name}
        loading="lazy"
        decoding="async"
        onError={() => setFailedAvatar(avatar)}
        className={`${dims} rounded-2xl object-cover border border-slate-200 shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${dims} ${palette} rounded-2xl flex items-center justify-center font-serif font-bold border border-slate-200/70 shrink-0`}
      aria-hidden="true"
    >
      {getInitials(member.name)}
    </div>
  );
}

function MemberCard({ member }: { member: Member }) {
  const contactLinkClass = 'inline-flex size-11 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-700 sm:size-8';

  return (
    <div className="bg-slate-50/60 border border-slate-200 rounded-2xl p-4 sm:p-6 flex flex-col hover:border-brand-300 hover:bg-white transition-all duration-300">
      <div className="flex gap-3 sm:gap-4 items-center">
        <Avatar member={member} />
        <div className="min-w-0">
          <h3 className="font-serif text-lg font-bold text-brand-950 leading-tight break-words">
            {member.name}
          </h3>
          <p className="text-xs font-mono text-brand-700 font-semibold mt-1">
            {member.title}
          </p>
        </div>
      </div>

      {member.bio && (
        <p className="text-sm text-slate-500 mt-4 leading-relaxed">{member.bio}</p>
      )}

      {member.researchInterests && member.researchInterests.length > 0 && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-1.5">
            {member.researchInterests.map((interest, idx) => (
              <span key={idx} className="bg-white border border-slate-200 text-slate-600 font-mono text-[11px] px-2 py-0.5 rounded">
                {interest}
              </span>
            ))}
          </div>
        </div>
      )}

      {(member.email || member.website || member.googleScholar || member.github) && (
	<div className="mt-3 pt-1 sm:mt-5 sm:pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1 sm:gap-2">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className={contactLinkClass}
              aria-label={`Email ${member.name}`}
              title={`Email ${member.name}`}
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          {member.website && (
            <a
              href={member.website}
              target="_blank"
              rel="noreferrer"
              className={contactLinkClass}
              aria-label={`${member.name}'s homepage`}
              title={`${member.name}'s homepage`}
            >
              <Globe className="h-4 w-4" />
            </a>
          )}
          {member.googleScholar && (
            <a
              href={member.googleScholar}
              target="_blank"
              rel="noreferrer"
              className={contactLinkClass}
              aria-label={`${member.name} on Google Scholar`}
              title={`${member.name} on Google Scholar`}
            >
              <GraduationCap className="h-4 w-4" />
            </a>
          )}
          {member.github && (
            <a
              href={`https://github.com/${member.github}`}
              target="_blank"
              rel="noreferrer"
              className={contactLinkClass}
              aria-label={`${member.name} on GitHub`}
              title={`${member.name} on GitHub`}
            >
              <img src={GITHUB_LOGO_URL} alt="" className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

// Resolve a media path. Full URLs (http/https) are used as-is; anything else
// is treated as a file inside the `public/` folder and resolved against the
// deploy base URL so it works on GitHub Pages project pages too.
function resolveMedia(src: string) {
  if (/^https?:\/\//.test(src)) return src;
  return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;
}

function ResearchMedia({ media, title }: { media: NonNullable<Research['media']>; title: string }) {
  if ('video' in media) {
    return (
      <video
        className="object-cover w-full h-full"
        src={media.video}
        aria-label={title}
        poster={media.poster}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }
  return (
    <img
      src={media.image}
      alt={title}
      loading="lazy"
      decoding="async"
      className="object-contain w-full h-full p-2 bg-white transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function getResearchLinkLogo(url: string) {
  if (!URL.canParse(url)) return undefined;
  return RESEARCH_LINK_LOGOS.get(new URL(url).hostname.replace(/^www\./, ''));
}

function ResearchLinks({ links, title, className = '' }: { links: NonNullable<Research['links']>; title: string; className?: string }) {
  return (
    <ul aria-label="Research resources" className={`flex flex-wrap gap-2 ${className}`}>
      {links.map(({ label, url, logo = getResearchLinkLogo(url) }) => (
        <li key={url} className="min-w-0 max-w-full">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label} for ${title}`}
            className="inline-flex min-h-11 sm:min-h-8 max-w-full items-center gap-1.5 rounded-md border border-slate-200 px-3 sm:px-2.5 py-1 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-700 hover:text-brand-900"
          >
            {logo ? (
              <img src={resolveMedia(logo)} alt="" className="size-4 shrink-0 object-contain" />
            ) : (
              <Globe aria-hidden="true" className="size-4 shrink-0" />
            )}
            <span className="min-w-0 break-words">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [activeTab, setActiveTab] = useState<(typeof NAV_LINKS)[number]['id']>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [teamRoleFilter, setTeamRoleFilter] = useState<'all' | 'faculty' | 'phd' | 'postdoc' | 'ra' | 'alumni'>('all');
  const [isScrolled, setIsScrolled] = useState(false);
  const [computingLogoFailed, setComputingLogoFailed] = useState(false);

  useEffect(() => {
    const sections = [...NAV_LINKS].reverse().map(({ id }) => ({
      id,
      element: document.getElementById(id)
    }));

    const updateNavigation = () => {
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
      const atPageEnd = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const activeSection = atPageEnd
        ? sections[0]
        : sections.find(({ element }) =>
            element && element.getBoundingClientRect().top <= headerBottom + 2
          );
      setActiveTab(activeSection?.id ?? 'home');
      setIsScrolled(window.scrollY > 50);
    };

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    window.addEventListener('resize', updateNavigation);
    return () => {
      window.removeEventListener('scroll', updateNavigation);
      window.removeEventListener('resize', updateNavigation);
    };
  }, []);

  const filteredMembers = MEMBERS.filter((member) =>
    teamRoleFilter === 'all' ? true : member.role === teamRoleFilter
  );

  /*
  const [formState, setFormState] = useState<ContactInquiry>({
    name: '',
    email: '',
    affiliation: '',
    subject: '',
    message: ''
  });
  const [formSuccessMessage, setFormSuccessMessage] = useState<string | null>(null);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, affiliation, subject, message } = formState;
    const bodyLines = [
      `Name: ${name}`,
      email ? `Email: ${email}` : '',
      affiliation ? `Affiliation: ${affiliation}` : '',
      '',
      message
    ].filter(Boolean);
    const mailto = `mailto:${LAB_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailto;
    setFormSuccessMessage('Opening your email application. If nothing happens, please email us directly at ' + LAB_INFO.email + '.');
  };
  */

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased flex flex-col">
      {/* HEADER */}
      <header
        ref={headerRef}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isMenuOpen) {
            setIsMenuOpen(false);
            menuButtonRef.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsMenuOpen(false);
        }}
        className={`sticky top-0 z-30 h-[var(--site-header-height)] shrink-0 border-b bg-white transition-colors duration-300 ${
          isScrolled
            ? 'border-slate-200 shadow-sm'
            : 'border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center gap-2 sm:gap-3">
          <a
            href="#home"
            aria-label={LAB_INFO.name}
            onClick={() => setIsMenuOpen(false)}
            className="grid min-h-11 min-w-0 flex-1 grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg sm:inline-flex sm:flex-none sm:gap-3"
          >
            <img
              src={LOGO_URL}
              alt=""
              className="size-10 justify-self-center rounded-lg object-contain shrink-0 sm:size-11"
            />
            <div className="min-w-0 text-left leading-tight">
              <span className="block font-serif text-sm font-bold text-brand-950 sm:text-base">
                {LAB_INFO.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 block">
                National University of Singapore
              </span>
            </div>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-brand-800 hover:bg-brand-50 sm:hidden"
          >
            {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>

          <nav
            id="main-navigation"
            aria-label="Main navigation"
            className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-4 top-full mt-2 flex-col gap-1 rounded-xl border border-slate-200 bg-white p-2 text-sm font-medium shadow-lg sm:static sm:mt-0 sm:ml-auto sm:flex sm:flex-row sm:items-center sm:gap-3 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={activeTab === link.id ? 'location' : undefined}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 sm:px-3 transition-colors hover:text-brand-700 ${
                  activeTab === link.id ? 'bg-brand-50 text-brand-800' : 'text-slate-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* <a
            href="#contact"
            className="hidden sm:inline-flex text-xs font-semibold uppercase tracking-wider text-brand-800 border border-brand-200 hover:bg-brand-50 transition-colors px-4 py-2 rounded-lg"
          >
            Contact
          </a> */}
        </div>
      </header>

      {/* HERO + ABOUT */}
      <div className="flex flex-col lg:min-h-[calc(100svh-var(--site-header-height))]">
      {/* HERO */}
      <section id="home" className="relative flex-1 flex items-center py-8 sm:py-12 border-b border-slate-100 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 items-center">
          <div className="min-w-0 lg:col-span-7 space-y-5 sm:space-y-6">
            {computingLogoFailed ? (
              <span className="block text-sm font-semibold text-brand-800">{LAB_INFO.department}</span>
            ) : (
              <img
                src={NUS_COMPUTING_LOGO_URL}
                alt="NUS School of Computing"
                className="h-14 w-full max-w-40 object-contain object-left sm:h-24 sm:max-w-64"
                onError={() => setComputingLogoFailed(true)}
              />
            )}

            <h1 className="font-serif text-[clamp(2rem,8vw,2.75rem)] max-sm:text-balance sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-brand-950 leading-[1.12]">
              {LAB_INFO.name}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {LAB_INFO.tagline}
            </p>

            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
              <a
                href="#research"
                className="inline-flex min-h-11 items-center justify-center bg-brand-800 text-white font-medium text-sm px-3 sm:px-6 py-3 rounded-lg hover:bg-brand-900 transition-colors shadow-sm"
              >
                View Our Research
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#people"
                className="inline-flex min-h-11 items-center justify-center bg-white border border-slate-300 text-slate-700 font-medium text-sm px-3 sm:px-6 py-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Meet the Team
              </a>
            </div>
          </div>

          {/* Side card: research focus summary */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 sm:pb-4">
                <BookOpen className="h-4.5 w-4.5 text-brand-700" />
                <span className="font-mono text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Research Areas
                </span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 sm:mt-5 sm:block sm:space-y-4">
                {['Learning', 'Reasoning', 'Agents'].map((area) => (
                  <li key={area} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-500 shrink-0"></span>
                    <div>
                      <p className="font-semibold text-sm text-brand-950">{area}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-slate-100 hidden sm:flex items-center gap-2 text-xs text-slate-500">
                <GraduationCap className="h-4 w-4 text-brand-700" />
                <span>{LAB_INFO.department}, {LAB_INFO.institution}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-start">
          <div className="lg:col-span-8 space-y-4 sm:space-y-5">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 font-bold block">
              About
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              At the <strong className="font-bold text-brand-950">{LAB_INFO.name}</strong>{' '}
              ({LAB_INFO.abbreviation}), {LAB_INFO.aboutText}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-slate-800">Affiliation</p>
                  <p className="text-slate-500 mt-0.5">{LAB_INFO.department}, {LAB_INFO.institution}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-slate-800">Principal Investigator</p>
                  <p className="text-slate-500 mt-0.5">{LAB_INFO.pi}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* NEWS */}
      <section id="news" className="py-12 sm:py-20 bg-white border-t border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-7 sm:mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 font-bold block">
              News
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-950 mt-2">
              Latest News
            </h2>
          </div>

          <ol className="space-y-6 sm:space-y-8">
            {SORTED_NEWS.map((item) => (
              <li
                key={`${item.date}-${item.title}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 border-l-2 border-brand-200 pl-4 sm:pl-6 md:border-l-0 md:pl-0"
              >
                <time
                  dateTime={item.date}
                  className="md:col-span-2 font-mono text-xs sm:text-sm font-semibold text-brand-700 md:pt-1"
                >
                  {NEWS_DATE_FORMAT.format(new Date(item.date))}
                </time>
                <article className="md:col-span-10 md:border-l-2 md:border-brand-200 md:pl-8">
                  <h3 className="flex items-start gap-2 font-serif text-xl font-bold text-brand-950 leading-snug">
                    <Megaphone aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-accent-500" />
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="text-slate-600 mt-2 leading-relaxed text-base sm:text-sm">{item.summary}</p>
                  )}
                  {!!item.research?.length && (
                    <ul className="mt-5 space-y-3">
                      {item.research.map((id) => RESEARCH_BY_ID.get(id)).filter((paper) => paper !== undefined).map((paper) => (
                        <li
                          key={paper.id}
                          className="grid grid-cols-1 sm:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] gap-3 sm:gap-5 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 transition-colors hover:border-brand-300"
                        >
                          {paper.media ? (
                            <div className="aspect-video overflow-hidden rounded-lg border border-slate-100 bg-white">
                              <ResearchMedia media={paper.media} title={paper.title} />
                            </div>
                          ) : (
                            <div className="hidden sm:block" aria-hidden="true" />
                          )}
                          <div className="min-w-0 flex flex-col justify-center">
                            {paper.venue && (
                              <span className="text-xs font-semibold text-brand-700">{paper.venue}</span>
                            )}
                            <h4 className="font-serif text-base sm:text-lg font-bold text-brand-950 leading-snug break-words mt-0.5">
                              {paper.title}
                            </h4>
                            <p title={paper.abstract} className="text-sm text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                              {paper.abstract}
                            </p>
                            {!!paper.links?.length && <ResearchLinks links={paper.links} title={paper.title} className="mt-3" />}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="py-12 sm:py-20 bg-slate-50/70 border-y border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-7 sm:mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 font-bold block">
              Research
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-950 mt-2">
              Highlighted Research
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Selected publications from our research on learning and reasoning agents.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH.map((item) => (
              <article
                key={item.id}
                className="group min-w-0 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm glow-card flex flex-col"
              >
                {item.media && (
                  <div className="aspect-video relative overflow-hidden bg-slate-100 border-b border-slate-100">
                    <ResearchMedia media={item.media} title={item.title} />
                  </div>
                )}
                <div className="p-4 sm:p-6 flex flex-col flex-1">
                  {(item.venue || item.date) && (
                    <div className="mb-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                      {item.venue && (
                        <span className="font-semibold text-brand-700">{item.venue}</span>
                      )}
                      {item.date && (
                        <time dateTime={item.date} className="text-slate-600">
                          {RESEARCH_DATE_FORMAT.format(new Date(item.date))}
                        </time>
                      )}
                    </div>
                  )}
                  <h3 title={item.title} className="font-serif text-xl sm:text-lg font-bold text-brand-950 leading-snug break-words">
                    {truncateText(item.title, RESEARCH_TITLE_LIMIT)}
                  </h3>
                  <p title={item.abstract} className="text-base sm:text-sm text-slate-600 mt-3 leading-relaxed flex-1 break-words">
                    {truncateText(item.abstract, RESEARCH_ABSTRACT_LIMIT)}
                  </p>
                  {!!item.tags?.length && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {item.tags.map((tag, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-600 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {!!item.links?.length && <ResearchLinks links={item.links} title={item.title} className="mt-5" />}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PEOPLE */}
      <section id="people" className="py-12 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-6 sm:mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 font-bold block">
              People
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-950 mt-2">
              Our Team
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Meet our current members and alumni.
            </p>
          </div>

          {/* Role tabs */}
          <div role="group" aria-label="Filter team members" className="flex flex-wrap gap-2 mb-7 sm:mb-10 border-b border-slate-100 pb-4 sm:pb-6">
            {[{ id: 'all' as const, label: 'All' }, ...ROLE_SECTIONS].map((tab) => (
              <button
                type="button"
                id={`member-role-${tab.id}`}
                key={tab.id}
                onClick={() => setTeamRoleFilter(tab.id)}
                aria-pressed={teamRoleFilter === tab.id}
                className={`min-h-11 sm:min-h-0 text-sm font-medium px-3 sm:px-4 py-2 rounded-lg transition-colors ${
                  teamRoleFilter === tab.id
                    ? 'bg-brand-800 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 sm:bg-transparent sm:hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Members */}
          {teamRoleFilter === 'all' ? (
            <div className="space-y-8 sm:space-y-14">
              {ROLE_SECTIONS.map((section) => {
                const sectionMembers = MEMBERS.filter((m) => m.role === section.id);
                if (sectionMembers.length === 0) return null;
                return (
                  <div key={section.id}>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-brand-700 font-bold mb-4 sm:mb-6 pb-2 border-b border-slate-200">
                      {section.label}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                      {sectionMembers.map((member) => (
                        <MemberCard key={member.id} member={member} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {filteredMembers.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT
      <section id="contact" className="py-20 bg-slate-50/70 border-t border-slate-200/60">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 font-bold block">
                Contact
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-brand-950 mt-2">
                Get in Touch
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Our group is affiliated with the {LAB_INFO.department}, {LAB_INFO.institution}. We welcome enquiries
              from prospective students and research collaborators.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-semibold text-slate-800">Address</span>
                  <p className="text-slate-500 mt-0.5 leading-relaxed">{LAB_INFO.location}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Building2 className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-semibold text-slate-800">Office</span>
                  <p className="text-slate-500 mt-0.5">{LAB_INFO.office}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-semibold text-slate-800">Phone</span>
                  <p className="text-slate-500 mt-0.5">{LAB_INFO.phone}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Printer className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-semibold text-slate-800">Fax</span>
                  <p className="text-slate-500 mt-0.5">{LAB_INFO.fax}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-semibold text-slate-800">Email</span>
                  <a href={`mailto:${LAB_INFO.email}`} className="text-brand-700 hover:underline mt-0.5 block break-all">
                    {LAB_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-brand-950 mb-1">Send an enquiry</h3>
              <p className="text-sm text-slate-500 mb-6">This opens your email application with the details filled in.</p>
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Jane Doe"
                      className="w-full text-sm rounded-lg border border-slate-200 px-4 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g. jane@example.com"
                      className="w-full text-sm rounded-lg border border-slate-200 px-4 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Affiliation</label>
                    <input
                      id="contact-affiliation"
                      type="text"
                      value={formState.affiliation}
                      onChange={(e) => setFormState((prev) => ({ ...prev, affiliation: e.target.value }))}
                      placeholder="e.g. National University of Singapore"
                      className="w-full text-sm rounded-lg border border-slate-200 px-4 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Subject *</label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) => setFormState((prev) => ({ ...prev, subject: e.target.value }))}
                      placeholder="e.g. PhD enquiry / Collaboration"
                      className="w-full text-sm rounded-lg border border-slate-200 px-4 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Your Message *</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="How can we help?"
                    className="w-full text-sm rounded-lg border border-slate-200 px-4 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>

                {formSuccessMessage && (
                  <div className="flex items-start gap-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200/60 p-4 rounded-lg text-xs sm:text-sm">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p>{formSuccessMessage}</p>
                  </div>
                )}

                <button
                  id="submit-contact-form"
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-800 text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-brand-900 transition-colors cursor-pointer"
                >
                  Compose Email
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* FOOTER */}
      <footer className="bg-brand-950 text-white pt-9 sm:pt-14 pb-6 sm:pb-10 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-7 sm:gap-10 border-b border-brand-900 pb-7 sm:pb-10">
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_URL}
                alt="Learning and Reasoning Agent Group"
                className="h-9 w-9 rounded-lg bg-white p-0.5 object-contain shrink-0"
              />
              <span className="font-serif font-bold text-base text-white">
                Learning and Reasoning Agent Group
              </span>
            </div>
            <p className="text-xs text-brand-300 leading-relaxed">
              Learning and reasoning agents — machine learning, planning under uncertainty.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] font-bold text-brand-400 uppercase tracking-widest mb-2 sm:mb-4">Navigation</h4>
            <ul className="text-sm sm:text-xs text-brand-200 sm:space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="inline-flex min-h-11 items-center sm:min-h-0 hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h4 className="font-mono text-[11px] font-bold text-brand-400 uppercase tracking-widest mb-2 sm:mb-4">School of Computing, NUS</h4>
            <p className="text-xs text-brand-200 leading-relaxed">
              13 Computing Drive<br />
              Singapore 117417<br />
              {LAB_INFO.office}
            </p>
            <a href={`mailto:${LAB_INFO.email}`} className="text-xs text-brand-300 mt-2 block break-words hover:text-white transition-colors">
              {LAB_INFO.email}
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 text-[11px] text-brand-400 font-mono">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Learning and Reasoning Agent Group, NUS.</p>
          <p>Department of Computer Science, School of Computing</p>
        </div>
      </footer>
    </div>
  );
}
