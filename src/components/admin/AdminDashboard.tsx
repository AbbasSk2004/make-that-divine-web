"use client";

/* eslint-disable @next/next/no-img-element */
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  CircleHelp,
  CircleUserRound,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Globe2,
  ImagePlus,
  LockKeyhole,
  LayoutDashboard,
  Link2,
  Mail,
  Menu,
  MessageSquareQuote,
  Palette,
  Plus,
  Save,
  Settings2,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ChangeEvent, ReactNode, useMemo, useState } from "react";
import {
  ContentSection,
  FaqItem,
  initialSiteContent,
  PortfolioItem,
  ProcessItem,
  ServiceItem,
  SiteContent,
  TestimonialItem,
} from "@/lib/admin-content";

type CollectionKind = "services" | "process" | "portfolio" | "testimonials" | "faq";
type DeleteTarget = { kind: CollectionKind; id: string; name: string } | null;

const navItems: Array<{ id: ContentSection; label: string; icon: typeof LayoutDashboard; group?: string }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "hero", label: "Hero", icon: Sparkles, group: "Website content" },
  { id: "services", label: "Services", icon: Palette, group: "Website content" },
  { id: "process", label: "Our process", icon: BarChart3 },
  { id: "portfolio", label: "Portfolio", icon: BookOpen },
  { id: "about", label: "About & mission", icon: FileText },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "faq", label: "FAQ", icon: CircleHelp },
  { id: "settings", label: "Global settings", icon: Settings2, group: "Workspace" },
];

const inputClass = "w-full rounded-sm border border-[#dedbd4] bg-white px-3.5 py-3 text-sm text-[#1f1d1a] outline-none transition placeholder:text-[#a8a39a] focus:border-[#b98c65] focus:ring-2 focus:ring-[#b98c65]/10";
const labelClass = "mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77736c]";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
      {hint && <span className="mt-2 block text-xs leading-relaxed text-[#97938a]">{hint}</span>}
    </label>
  );
}

function SectionHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="font-serif text-2xl text-[#211e1a]">{title}</h2>
        {description && <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#77736c]">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function Button({ children, variant = "primary", onClick, type = "button", disabled = false, className = "" }: { children: ReactNode; variant?: "primary" | "ghost" | "danger"; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean; className?: string }) {
  const styles = variant === "primary"
    ? "bg-[#1f1d1a] text-white hover:bg-[#3c3731]"
    : variant === "danger"
      ? "border border-[#e5c9c5] bg-[#fff8f7] text-[#a84d42] hover:bg-[#fff0ee]"
      : "border border-[#dedbd4] bg-white text-[#4c4841] hover:border-[#b98c65] hover:text-[#8c6344]";
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm px-3.5 py-2.5 text-xs font-semibold tracking-wide transition disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}>{children}</button>;
}

function MoveButtons({ index, length, onMove }: { index: number; length: number; onMove: (direction: "up" | "down") => void }) {
  return <div className="flex items-center gap-1">
    <button aria-label="Move item up" title="Move up" onClick={() => onMove("up")} disabled={index === 0} className="rounded-sm p-1.5 text-[#8e897f] transition hover:bg-[#f1eee8] hover:text-[#1f1d1a] disabled:opacity-25"><ArrowUp className="h-3.5 w-3.5" /></button>
    <button aria-label="Move item down" title="Move down" onClick={() => onMove("down")} disabled={index === length - 1} className="rounded-sm p-1.5 text-[#8e897f] transition hover:bg-[#f1eee8] hover:text-[#1f1d1a] disabled:opacity-25"><ArrowDown className="h-3.5 w-3.5" /></button>
  </div>;
}

function EmptyState({ label, onAdd }: { label: string; onAdd: () => void }) {
  return <div className="border border-dashed border-[#d7d3ca] bg-[#fbfaf8] px-5 py-12 text-center"><p className="text-sm text-[#77736c]">No {label.toLowerCase()} yet.</p><button onClick={onAdd} className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#9b6c47] hover:text-[#704828]">Add your first {label.toLowerCase()}</button></div>;
}

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<ContentSection>("overview");
  const [content, setContent] = useState<SiteContent>(initialSiteContent);
  const [savedContent, setSavedContent] = useState<SiteContent>(initialSiteContent);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [adminProfile, setAdminProfile] = useState({
    name: "Admin workspace",
    role: "Content editor",
    email: "hello@makethatdivine.com",
    password: "",
  });

  const isDirty = useMemo(() => JSON.stringify(content) !== JSON.stringify(savedContent), [content, savedContent]);

  const showToast = (message: string) => { setToast(message); window.setTimeout(() => setToast(null), 3200); };
  const updateContent = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => setContent((current) => ({ ...current, [key]: value }));
  const saveChanges = () => { setIsSaving(true); window.setTimeout(() => { setSavedContent(content); setIsSaving(false); showToast("Changes saved to this preview"); }, 550); };
  const publishChanges = () => { setSavedContent(content); showToast("Preview published locally — connect your API here later"); };
  const selectSection = (section: ContentSection) => { setActiveSection(section); setIsSidebarOpen(false); };
  const saveProfile = () => { setIsProfileOpen(false); setShowPassword(false); showToast("Admin profile updated in this preview"); };
  const moveItem = <T,>(items: T[], index: number, direction: "up" | "down") => { const target = direction === "up" ? index - 1 : index + 1; if (target < 0 || target >= items.length) return items; const next = [...items]; [next[index], next[target]] = [next[target], next[index]]; return next; };
  const confirmDelete = (kind: CollectionKind, id: string, name: string) => setDeleteTarget({ kind, id, name });
  const deleteItem = () => { if (!deleteTarget) return; const { kind, id } = deleteTarget; updateContent(kind, content[kind].filter((item) => item.id !== id) as SiteContent[typeof kind]); setDeleteTarget(null); showToast("Item removed from this preview"); };
  const handleImage = (event: ChangeEvent<HTMLInputElement>, onChange: (url: string) => void) => { const file = event.target.files?.[0]; if (file) onChange(URL.createObjectURL(file)); };

  return <div className="flex min-h-screen min-w-0 overflow-x-clip text-[#211e1a]">
    <aside className={`fixed left-0 top-0 z-40 flex h-dvh w-[274px] flex-col overflow-hidden bg-[#1f1d1a] text-white transition-transform duration-300 lg:sticky lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-[78px] shrink-0 items-center justify-between border-b border-white/10 px-6"><Link href="/" className="flex items-center gap-2.5" onClick={() => setIsSidebarOpen(false)}><Image src="/logo-without_text.png" alt="Make That Divine" width={997} height={1390} priority className="h-10 w-auto brightness-0 invert" /><span className="mt-1 flex flex-col items-center justify-center leading-none"><span className="font-sans text-[13px] font-bold tracking-[0.2em] text-white">MAKE</span><span className="flex items-center gap-1.5"><span aria-hidden className="h-px w-3 bg-white" /><span className="font-sans text-[7px] font-bold uppercase tracking-[0.2em] text-white">THAT</span><span aria-hidden className="h-px w-3 bg-white" /></span><span className="-mt-1.5 font-script text-2xl text-white">Divine</span></span></Link><button className="rounded-sm p-2 text-white/60 hover:bg-white/10 lg:hidden" onClick={() => setIsSidebarOpen(false)} aria-label="Close navigation"><X className="h-5 w-5" /></button></div>
      <div className="min-h-0 flex-1 overflow-hidden px-3 py-5">
        {navItems.map((item, index) => { const Icon = item.icon; const previous = navItems[index - 1]; return <div key={item.id}>{item.group && item.group !== previous?.group && <p className="mb-2 mt-5 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">{item.group}</p>}<button onClick={() => selectSection(item.id)} className={`group flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm transition ${activeSection === item.id ? "bg-[#d4a57e] text-[#1f1d1a]" : "text-white/65 hover:bg-white/7 hover:text-white"}`}><Icon className="h-4 w-4" />{item.label}{activeSection === item.id && <ChevronRight className="ml-auto h-3.5 w-3.5" />}</button></div>; })}
      </div>
      <div className="shrink-0 border-t border-white/10 p-4"><Link href="/" className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/7 hover:text-white"><Globe2 className="h-4 w-4" />View live website<ExternalLink className="ml-auto h-3.5 w-3.5" /></Link><button type="button" onClick={() => setIsProfileOpen(true)} className="mt-3 flex w-full items-center gap-3 border-t border-white/10 px-3 pt-4 text-left"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4a57e] text-xs font-bold text-[#1f1d1a]">AD</span><span className="min-w-0"><span className="block truncate text-xs font-semibold text-white">{adminProfile.name}</span><span className="block truncate text-[11px] text-white/40">{adminProfile.role}</span></span><CircleUserRound className="ml-auto h-4 w-4 shrink-0 text-white/35" /></button></div>
    </aside>
    {isSidebarOpen && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-[#1f1d1a]/45 lg:hidden" onClick={() => setIsSidebarOpen(false)} />}
    <main className="min-w-0 flex-1">
      <header className="sticky top-0 z-20 flex min-h-[78px] min-w-0 items-center justify-end gap-2 border-b border-[#e5e1d9] bg-[#f7f6f2]/95 px-3 backdrop-blur sm:gap-3 sm:px-5 md:px-8"><button aria-label="Open navigation" onClick={() => setIsSidebarOpen(true)} className="mr-auto rounded-sm p-2 text-[#706b63] hover:bg-white lg:hidden"><Menu className="h-5 w-5" /></button><div className={`hidden items-center gap-2 text-xs md:flex ${isDirty ? "text-[#9b6c47]" : "text-[#89847b]"}`}><span className={`h-1.5 w-1.5 rounded-full ${isDirty ? "bg-[#b98c65]" : "bg-[#61a782]"}`} />{isDirty ? "Unsaved changes" : "All changes saved"}</div><Button onClick={saveChanges} disabled={!isDirty || isSaving} className="h-10 px-3 sm:px-3.5">{isSaving ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Save className="h-3.5 w-3.5" />}<span className="hidden sm:inline">{isSaving ? "Saving" : "Save changes"}</span><span className="sr-only">{isSaving ? "Saving" : "Save changes"}</span></Button></header>
      <div className="mx-auto min-w-0 max-w-[1440px] px-5 py-7 md:px-8 md:py-10">{activeSection === "overview" && <Overview content={content} onSelect={selectSection} onPublish={publishChanges} />}{activeSection === "hero" && <HeroEditor content={content} updateContent={updateContent} />}{activeSection === "services" && <ServicesEditor items={content.services} update={(items) => updateContent("services", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "process" && <ProcessEditor items={content.process} update={(items) => updateContent("process", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "portfolio" && <PortfolioEditor items={content.portfolio} update={(items) => updateContent("portfolio", items)} onDelete={confirmDelete} moveItem={moveItem} handleImage={handleImage} />}{activeSection === "about" && <AboutEditor content={content.about} update={(value) => updateContent("about", value)} handleImage={handleImage} />}{activeSection === "testimonials" && <TestimonialsEditor items={content.testimonials} update={(items) => updateContent("testimonials", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "faq" && <FaqEditor items={content.faq} update={(items) => updateContent("faq", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "settings" && <SettingsEditor settings={content.settings} update={(value) => updateContent("settings", value)} />}</div>
    </main>
    {toast && <div role="status" className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 border border-[#d9d2c8] bg-[#1f1d1a] px-4 py-3 text-sm text-white shadow-xl"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#a4c9aa] text-[#1f1d1a]"><Check className="h-3.5 w-3.5" /></span>{toast}</div>}
    {deleteTarget && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d1a]/45 p-4"><div role="dialog" aria-modal="true" className="w-full max-w-md border border-[#e4dfd7] bg-white p-6 shadow-2xl"><div className="flex h-10 w-10 items-center justify-center bg-[#fff0ee] text-[#a84d42]"><AlertTriangle className="h-5 w-5" /></div><h2 className="mt-5 font-serif text-2xl">Remove this item?</h2><p className="mt-2 text-sm leading-relaxed text-[#77736c]">“{deleteTarget.name}” will be removed from this local preview. This action cannot be undone here.</p><div className="mt-7 flex justify-end gap-2"><Button variant="ghost" onClick={() => setDeleteTarget(null)}>Keep item</Button><Button variant="danger" onClick={deleteItem}><Trash2 className="h-3.5 w-3.5" />Remove</Button></div></div></div>}
    {isProfileOpen && <AdminProfileDialog profile={adminProfile} showPassword={showPassword} setShowPassword={setShowPassword} updateProfile={setAdminProfile} onClose={() => { setIsProfileOpen(false); setShowPassword(false); }} onSave={saveProfile} />}
  </div>;
}

function AdminProfileDialog({ profile, showPassword, setShowPassword, updateProfile, onClose, onSave }: { profile: { name: string; role: string; email: string; password: string }; showPassword: boolean; setShowPassword: (value: boolean) => void; updateProfile: (profile: { name: string; role: string; email: string; password: string }) => void; onClose: () => void; onSave: () => void }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d1a]/45 p-4"><div role="dialog" aria-modal="true" aria-labelledby="admin-profile-title" className="max-h-[min(680px,calc(100dvh-2rem))] w-full max-w-lg overflow-y-auto border border-[#e4dfd7] bg-white p-5 shadow-2xl sm:p-7"><div className="flex items-start justify-between gap-4 border-b border-[#eeeae3] pb-5"><div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b6c47]">Workspace access</p><h2 id="admin-profile-title" className="mt-2 font-serif text-2xl text-[#211e1a]">Admin profile</h2><p className="mt-1 text-sm text-[#77736c]">Update the profile details used for this workspace.</p></div><button type="button" aria-label="Close admin profile" onClick={onClose} className="rounded-sm p-2 text-[#77736c] hover:bg-[#f1eee8] hover:text-[#211e1a]"><X className="h-4 w-4" /></button></div><div className="mt-6 space-y-5"><Field label="Display name"><input className={inputClass} value={profile.name} onChange={(event) => updateProfile({ ...profile, name: event.target.value })} /></Field><Field label="Role"><input className={inputClass} value={profile.role} onChange={(event) => updateProfile({ ...profile, role: event.target.value })} /></Field><Field label="Email address"><div className="relative"><Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" /><input type="email" className={`${inputClass} pl-10`} value={profile.email} onChange={(event) => updateProfile({ ...profile, email: event.target.value })} /></div></Field><Field label="Password" hint="This preview stores no credentials. Connect this field to your secure backend later."><div className="relative"><LockKeyhole className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" /><input type={showPassword ? "text" : "password"} className={`${inputClass} pl-10 pr-10`} placeholder="Enter a new password" value={profile.password} onChange={(event) => updateProfile({ ...profile, password: event.target.value })} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)} className="absolute right-2 top-2 rounded-sm p-1.5 text-[#89847b] hover:bg-[#f1eee8] hover:text-[#211e1a]">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></Field></div><div className="mt-7 flex flex-wrap justify-end gap-2 border-t border-[#eeeae3] pt-5"><Button variant="ghost" onClick={onClose}>Cancel</Button><Button onClick={onSave}><Check className="h-3.5 w-3.5" />Save profile</Button></div></div></div>;
}

function Overview({ content, onSelect, onPublish }: { content: SiteContent; onSelect: (section: ContentSection) => void; onPublish: () => void }) {
  const totalItems = content.services.length + content.process.length + content.portfolio.length + content.testimonials.length + content.faq.length;
  const stats = [{ label: "Published items", value: totalItems.toString(), detail: "Across five collections", icon: FileText }, { label: "Portfolio stories", value: content.portfolio.length.toString().padStart(2, "0"), detail: "Client outcomes showcased", icon: BookOpen }, { label: "FAQs answered", value: content.faq.length.toString().padStart(2, "0"), detail: "Common questions covered", icon: CircleHelp }, { label: "Content health", value: "Ready", detail: "No required fields missing", icon: Check }];
  const updates = [{ label: "Portfolio", value: `${content.portfolio.length} projects live`, section: "portfolio" as ContentSection }, { label: "Services", value: `${content.services.length} offerings`, section: "services" as ContentSection }, { label: "Testimonials", value: `${content.testimonials.length} client quotes`, section: "testimonials" as ContentSection }, { label: "Global booking URL", value: content.settings.bookingUrl ? "Connected" : "Not set", section: "settings" as ContentSection }];
  return <div className="space-y-8"><SectionHeading title="Good morning, Divine" description="Keep the content behind your brand clear, current, and ready to publish." /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({ label, value, detail, icon: Icon }) => <div key={label} className="border border-[#e4e0d8] bg-white p-5"><div className="flex items-center justify-between"><span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#89847b]">{label}</span><Icon className="h-4 w-4 text-[#b98c65]" /></div><p className="mt-5 font-serif text-3xl text-[#211e1a]">{value}</p><p className="mt-1 text-xs text-[#97938a]">{detail}</p></div>)}</div><div className="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Content at a glance" description="Jump into any area to update the public-facing story." /><div className="divide-y divide-[#eeeae3]">{updates.map((update) => <button key={update.label} onClick={() => onSelect(update.section)} className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:px-2"><span><span className="block text-sm font-semibold text-[#39352f]">{update.label}</span><span className="mt-1 block text-xs text-[#9a958c]">{update.value}</span></span><ChevronRight className="h-4 w-4 text-[#b98c65]" /></button>)}</div></div><div className="border border-[#d7c2ae] bg-[#efe1d6] p-6 md:p-7"><span className="flex h-9 w-9 items-center justify-center bg-[#1f1d1a] text-[#e9c8ad]"><Sparkles className="h-4 w-4" /></span><h2 className="mt-6 font-serif text-2xl leading-tight text-[#211e1a]">Your brand, always current.</h2><p className="mt-3 text-sm leading-relaxed text-[#5d5148]">This workspace is ready for content now. Connect your API later at the save boundary to make every change live.</p><button onClick={onPublish} className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#714a2e] hover:text-[#3f291b]">Publish preview <ChevronRight className="h-3.5 w-3.5" /></button></div></div><div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e0d8] pt-5 text-xs text-[#97938a]"><span>Frontend preview mode · API connection pending</span><Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-[#806044] hover:text-[#4a3221]">Open live site <ExternalLink className="h-3.5 w-3.5" /></Link></div></div>;
}

function HeroEditor({ content, updateContent }: { content: SiteContent; updateContent: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void }) {
  const hero = content.hero;
  const update = (value: Partial<typeof hero>) => updateContent("hero", { ...hero, ...value });
  return <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Marketing copy" description="The layout, type, gradient, and button styling remain fixed on the public site." /><div className="space-y-5"><Field label="Eyebrow"><input className={inputClass} value={hero.eyebrow} onChange={(e) => update({ eyebrow: e.target.value })} /></Field><Field label="Headline"><input className={inputClass} value={hero.headline} onChange={(e) => update({ headline: e.target.value })} /></Field><Field label="Supporting paragraph"><textarea className={`${inputClass} resize-y`} rows={4} value={hero.description} onChange={(e) => update({ description: e.target.value })} /></Field><div className="grid gap-5 md:grid-cols-2"><Field label="CTA label"><input className={inputClass} value={hero.ctaText} onChange={(e) => update({ ctaText: e.target.value })} /></Field><Field label="CTA destination" hint="Leave blank to use the global booking URL."><input className={inputClass} placeholder="https://…" value={hero.ctaUrl} onChange={(e) => update({ ctaUrl: e.target.value })} /></Field></div></div></div><div className="border border-[#d7c2ae] bg-[#efe1d6] p-5 md:p-6"><p className={labelClass}>Live copy preview</p><div className="mt-5 border border-[#cbb5a3] bg-[#f7eee9] p-5"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9b6c47]">{hero.eyebrow || "Your eyebrow"}</p><h2 className="mt-4 font-serif text-3xl leading-tight text-[#211e1a]">{hero.headline || "Your headline"}</h2><p className="mt-4 text-sm leading-relaxed text-[#6e6258]">{hero.description || "Your supporting paragraph"}</p><span className="mt-6 inline-flex items-center gap-2 bg-[#1f1d1a] px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">{hero.ctaText || "CTA label"}<Link2 className="h-3 w-3" /></span></div><p className="mt-5 text-xs leading-relaxed text-[#75665b]">Content changes are staged locally until you save. Connect the public site to this model in your backend integration.</p></div></div>;
}

function ServicesEditor({ items, update, onDelete, moveItem }: { items: ServiceItem[]; update: (items: ServiceItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `service-${Date.now()}`, title: "New service", description: "Describe the value this service creates for clients." }]);
  return <div><SectionHeading title="Service cards" description="Add, edit, remove, or reorder the services shown on the website." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add service</Button>} /><div className="space-y-3">{items.length === 0 ? <EmptyState label="services" onAdd={add} /> : items.map((item, index) => <div key={item.id} className="border border-[#e4e0d8] bg-white p-4 md:p-5"><div className="flex items-start gap-3"><span className="mt-2 flex h-7 w-7 shrink-0 items-center justify-center bg-[#f0e2d7] text-xs font-semibold text-[#9b6c47]">{String(index + 1).padStart(2, "0")}</span><div className="grid min-w-0 flex-1 gap-4 md:grid-cols-[0.8fr_1.4fr]"><input aria-label="Service title" className={inputClass} value={item.title} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, title: e.target.value } : current))} /><textarea aria-label="Service description" className={`${inputClass} resize-y`} rows={2} value={item.description} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, description: e.target.value } : current))} /></div><div className="flex shrink-0 items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("services", item.id, item.title)} aria-label={`Delete ${item.title}`} title="Delete service" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div></div>)}</div></div>;
}

function ProcessEditor({ items, update, onDelete, moveItem }: { items: ProcessItem[]; update: (items: ProcessItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `process-${Date.now()}`, title: "New step", description: "Explain what happens at this stage." }]);
  return <div><SectionHeading title="Process steps" description="Step numbers are generated from order automatically, so you only need to focus on the content." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add step</Button>} /><div className="space-y-3">{items.length === 0 ? <EmptyState label="steps" onAdd={add} /> : items.map((item, index) => <div key={item.id} className="flex items-start gap-4 border border-[#e4e0d8] bg-white p-4 md:p-5"><span className="w-10 shrink-0 pt-2 font-serif text-2xl text-[#c69a78]">{String(index + 1).padStart(2, "0")}</span><div className="grid min-w-0 flex-1 gap-4 md:grid-cols-[0.75fr_1.5fr]"><input aria-label="Process step title" className={inputClass} value={item.title} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, title: e.target.value } : current))} /><textarea aria-label="Process step description" className={`${inputClass} resize-y`} rows={2} value={item.description} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, description: e.target.value } : current))} /></div><div className="flex shrink-0 items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("process", item.id, item.title)} aria-label={`Delete ${item.title}`} title="Delete step" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div>)}</div></div>;
}

function PortfolioEditor({ items, update, onDelete, moveItem, handleImage }: { items: PortfolioItem[]; update: (items: PortfolioItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[]; handleImage: (event: ChangeEvent<HTMLInputElement>, onChange: (url: string) => void) => void }) {
  const add = () => update([...items, { id: `portfolio-${Date.now()}`, title: "New portfolio project", result: "Add a project result", image: "https://picsum.photos/seed/new-project/600/800", imageAlt: "Portfolio project cover", projectUrl: "" }]);
  return <div><SectionHeading title="Portfolio projects" description="Give each project a strong visual, a concise outcome, and an optional destination link." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add project</Button>} /><div className="grid gap-4 xl:grid-cols-2">{items.length === 0 ? <div className="xl:col-span-2"><EmptyState label="projects" onAdd={add} /></div> : items.map((item, index) => <article key={item.id} className="border border-[#e4e0d8] bg-white p-4 md:p-5"><div className="flex gap-4"><div className="relative h-28 w-20 shrink-0 overflow-hidden bg-[#eeeae3]"><img src={item.image} alt={item.imageAlt} className="h-full w-full object-cover" /><label title="Replace image" className="absolute bottom-1.5 right-1.5 flex cursor-pointer items-center justify-center rounded-sm bg-[#1f1d1a]/85 p-1.5 text-white hover:bg-[#1f1d1a]"><Upload className="h-3 w-3" /><input type="file" accept="image/*" className="sr-only" onChange={(e) => handleImage(e, (url) => update(items.map((current) => current.id === item.id ? { ...current, image: url } : current)))} /></label></div><div className="min-w-0 flex-1"><div className="mb-3 flex items-start justify-between gap-2"><span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9b6c47]">Project {String(index + 1).padStart(2, "0")}</span><div className="flex items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("portfolio", item.id, item.title)} aria-label={`Delete ${item.title}`} title="Delete project" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div><div className="space-y-3"><input aria-label="Project title" className={inputClass} value={item.title} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, title: e.target.value } : current))} /><input aria-label="Project result" className={inputClass} value={item.result} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, result: e.target.value } : current))} /><div className="relative"><Link2 className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-[#9b958b]" /><input aria-label="Project URL" className={`${inputClass} pl-9`} placeholder="Optional project URL" value={item.projectUrl} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, projectUrl: e.target.value } : current))} /></div></div></div></div><div className="mt-4 flex items-center gap-2 border-t border-[#eeeae3] pt-3 text-xs text-[#969188]"><ImagePlus className="h-3.5 w-3.5" />Upload / replace image · Image uploads are staged locally</div></article>)}</div></div>;
}

function AboutEditor({ content, update, handleImage }: { content: SiteContent["about"]; update: (value: SiteContent["about"]) => void; handleImage: (event: ChangeEvent<HTMLInputElement>, onChange: (url: string) => void) => void }) {
  return <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Story & mission copy" description="Your layout stays fixed while this content can evolve with the studio." /><div className="space-y-5"><Field label="Section title"><input className={inputClass} value={content.title} onChange={(e) => update({ ...content, title: e.target.value })} /></Field><Field label="Story"><textarea className={`${inputClass} resize-y`} rows={6} value={content.story} onChange={(e) => update({ ...content, story: e.target.value })} /></Field><Field label="Mission"><textarea className={`${inputClass} resize-y`} rows={6} value={content.mission} onChange={(e) => update({ ...content, mission: e.target.value })} /></Field><Field label="Signature / brand line"><input className={inputClass} value={content.signature} onChange={(e) => update({ ...content, signature: e.target.value })} /></Field></div></div><div className="border border-[#e4e0d8] bg-white p-5 md:p-6"><SectionHeading title="Story image" description="Use a portrait or studio image that feels current." /><div className="relative aspect-[4/5] overflow-hidden bg-[#eeeae3]"><img src={content.image} alt={content.imageAlt} className="h-full w-full object-cover" /><label className="absolute bottom-3 left-3 inline-flex cursor-pointer items-center gap-2 bg-[#1f1d1a]/90 px-3 py-2 text-xs font-semibold text-white hover:bg-[#1f1d1a]"><Upload className="h-3.5 w-3.5" />Replace image<input type="file" accept="image/*" className="sr-only" onChange={(e) => handleImage(e, (url) => update({ ...content, image: url }))} /></label></div><div className="mt-4"><Field label="Image alt text"><input className={inputClass} value={content.imageAlt} onChange={(e) => update({ ...content, imageAlt: e.target.value })} /></Field></div></div></div>;
}

function TestimonialsEditor({ items, update, onDelete, moveItem }: { items: TestimonialItem[]; update: (items: TestimonialItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `testimonial-${Date.now()}`, quote: "Add a client quote…", clientName: "Client name", company: "Company or podcast" }]);
  return <div><SectionHeading title="Client testimonials" description="Add social proof without needing photos, logos, or extra layout controls." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add testimonial</Button>} /><div className="grid gap-4 lg:grid-cols-2">{items.length === 0 ? <div className="lg:col-span-2"><EmptyState label="testimonials" onAdd={add} /></div> : items.map((item, index) => <article key={item.id} className="border border-[#e4e0d8] border-t-2 border-t-[#b98c65] bg-white p-5"><div className="mb-4 flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9b6c47]">Quote {String(index + 1).padStart(2, "0")}</span><div className="flex items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("testimonials", item.id, item.clientName)} aria-label={`Delete testimonial from ${item.clientName}`} title="Delete testimonial" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div><textarea aria-label="Testimonial quote" className={`${inputClass} resize-y font-serif italic`} rows={4} value={item.quote} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, quote: e.target.value } : current))} /><div className="mt-4 grid gap-3 sm:grid-cols-2"><input aria-label="Client name" className={inputClass} value={item.clientName} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, clientName: e.target.value } : current))} /><input aria-label="Company or podcast" className={inputClass} value={item.company} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, company: e.target.value } : current))} /></div></article>)}</div></div>;
}

function FaqEditor({ items, update, onDelete, moveItem }: { items: FaqItem[]; update: (items: FaqItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `faq-${Date.now()}`, question: "New question", answer: "Add a clear answer for your audience." }]);
  return <div><SectionHeading title="FAQ entries" description="The accordion interaction is fixed on the public site. You control the questions, answers, and order." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add question</Button>} /><div className="space-y-3">{items.length === 0 ? <EmptyState label="questions" onAdd={add} /> : items.map((item, index) => <div key={item.id} className="border border-[#e4e0d8] bg-white p-4 md:p-5"><div className="flex items-start gap-3"><span className="mt-2 text-xs font-semibold text-[#b98c65]">{String(index + 1).padStart(2, "0")}</span><div className="min-w-0 flex-1 space-y-3"><input aria-label="FAQ question" className={inputClass} value={item.question} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, question: e.target.value } : current))} /><textarea aria-label="FAQ answer" className={`${inputClass} resize-y`} rows={3} value={item.answer} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, answer: e.target.value } : current))} /></div><div className="flex shrink-0 items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("faq", item.id, item.question)} aria-label={`Delete ${item.question}`} title="Delete FAQ" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div></div>)}</div></div>;
}

function SettingsEditor({ settings, update }: { settings: SiteContent["settings"]; update: (value: SiteContent["settings"]) => void }) {
  return <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Booking & discovery call" description="Every booking CTA can use this destination, so one edit updates the whole website." /><Field label="Global booking URL" hint="Use a full HTTPS link. Individual hero CTA links can override this when needed."><div className="relative"><Link2 className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" /><input className={`${inputClass} pl-10`} placeholder="https://calendly.com/…" value={settings.bookingUrl} onChange={(e) => update({ ...settings, bookingUrl: e.target.value })} /></div></Field></div><div className="border border-[#d7c2ae] bg-[#efe1d6] p-6"><span className="flex h-9 w-9 items-center justify-center bg-[#1f1d1a] text-[#e9c8ad]"><Link2 className="h-4 w-4" /></span><h2 className="mt-6 font-serif text-2xl leading-tight">One link. Every CTA.</h2><p className="mt-3 text-sm leading-relaxed text-[#5d5148]">Header, hero, contact, and future booking buttons can all point to this single destination.</p><div className="mt-7 flex items-center gap-2 border-t border-[#cdb6a3] pt-4 text-xs text-[#6d5d51]"><Check className="h-3.5 w-3.5 text-[#6d8f70]" />Global link is configured</div></div></div>;
}
