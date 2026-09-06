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
  Inbox,
  LockKeyhole,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  MailOpen,
  Menu,
  MessageSquareQuote,
  Palette,
  Plus,
  Save,
  Settings2,
  Sparkles,
  Trash2,
  TriangleAlert,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ChangeEvent, ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import {
  ContentSection,
  FaqItem,
  PortfolioItem,
  ProcessItem,
  ServiceItem,
  SiteContent,
  TestimonialItem,
} from "@/types/content";
import type { Message } from "@/types/message";
import { logout as logoutRequest, updateAdminProfile, type AdminProfile } from "@/api/admin/auth";
import { fetchAdminContent, saveSiteContent } from "@/api/admin/content";
import {
  deleteMessage as deleteMessageRequest,
  getMessages,
  markMessageAsRead,
} from "@/api/admin/messages";
import { uploadImage } from "@/api/admin/uploads";
import { apiErrorMessage, isUnauthorized } from "@/api/api";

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
  { id: "messages", label: "Inbox", icon: Inbox, group: "Workspace" },
  { id: "settings", label: "Global settings", icon: Settings2 },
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

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  return parts.map((part) => part[0]).join("").toUpperCase() || "AD";
}

export default function AdminDashboard({
  profile,
  onProfileChange,
  onSignedOut,
}: {
  profile: AdminProfile;
  onProfileChange: (profile: AdminProfile) => void;
  onSignedOut: () => void;
}) {
  const [activeSection, setActiveSection] = useState<ContentSection>("overview");
  // Null until the API responds — there is no bundled content to fall back on.
  const [content, setContent] = useState<SiteContent | null>(null);
  const [savedContent, setSavedContent] = useState<SiteContent | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: "success" | "error" } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [adminProfile, setAdminProfile] = useState({
    name: profile.name,
    role: profile.role,
    email: profile.email,
    password: "",
  });

  const isDirty = useMemo(
    () => content !== null && savedContent !== null && JSON.stringify(content) !== JSON.stringify(savedContent),
    [content, savedContent],
  );
  const unreadCount = useMemo(() => messages.filter((item) => !item.isRead).length, [messages]);

  const showToast = useCallback((message: string, tone: "success" | "error" = "success") => {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 3600);
  }, []);

  // A 401 from any call means the session cookie expired — hand control back to
  // the gate so the operator sees the sign-in form instead of silent failures.
  const handleApiError = useCallback(
    (cause: unknown, fallback: string) => {
      if (isUnauthorized(cause)) {
        onSignedOut();
        return;
      }
      showToast(apiErrorMessage(cause, fallback), "error");
    },
    [onSignedOut, showToast],
  );

  useEffect(() => {
    let active = true;
    // Content gates the editor; the inbox is secondary, so a failure there must
    // not block the dashboard from rendering.
    Promise.all([fetchAdminContent(), getMessages().catch(() => [] as Message[])])
      .then(([loaded, inbox]) => {
        if (!active) return;
        setContent(loaded);
        setSavedContent(loaded);
        setMessages(inbox);
        setLoadError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        if (isUnauthorized(cause)) {
          onSignedOut();
          return;
        }
        setLoadError(apiErrorMessage(cause, "Could not load your content."));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => { active = false; };
  }, [onSignedOut]);

  const updateContent = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => setContent((current) => (current ? { ...current, [key]: value } : current));

  const saveChanges = async () => {
    if (!content) return;
    setIsSaving(true);
    try {
      // The response is the re-read content: it carries real database ids for
      // anything created locally, so the next save updates instead of inserting.
      const persisted = await saveSiteContent(content);
      setContent(persisted);
      setSavedContent(persisted);
      showToast("Changes published to the live website");
    } catch (cause) {
      handleApiError(cause, "Could not save your changes.");
    } finally {
      setIsSaving(false);
    }
  };

  const signOut = async () => {
    // The cookie is cleared server-side; a failure here still ends the session locally.
    try { await logoutRequest(); } catch { /* ignored */ }
    onSignedOut();
  };

  const selectSection = (section: ContentSection) => { setActiveSection(section); setIsSidebarOpen(false); };

  /* Inbox actions write straight through — messages are not part of the staged
     content draft, so there is nothing to publish. */
  const toggleMessageRead = async (id: string, isRead: boolean) => {
    const previous = messages;
    setMessages((current) => current.map((item) => (item.id === id ? { ...item, isRead } : item)));
    try {
      await markMessageAsRead(id, isRead);
    } catch (cause) {
      setMessages(previous);
      handleApiError(cause, "Could not update that message.");
    }
  };

  const removeMessage = async (id: string) => {
    const previous = messages;
    setMessages((current) => current.filter((item) => item.id !== id));
    try {
      await deleteMessageRequest(id);
      showToast("Message deleted");
    } catch (cause) {
      setMessages(previous);
      handleApiError(cause, "Could not delete that message.");
    }
  };

  const saveProfile = async () => {
    setIsSavingProfile(true);
    try {
      const updated = await updateAdminProfile({
        name: adminProfile.name,
        role: adminProfile.role,
        email: adminProfile.email,
        // An empty field means "leave the current password alone".
        ...(adminProfile.password ? { password: adminProfile.password } : {}),
      });
      onProfileChange(updated);
      setAdminProfile({ name: updated.name, role: updated.role, email: updated.email, password: "" });
      setIsProfileOpen(false);
      setShowPassword(false);
      showToast("Admin profile updated");
    } catch (cause) {
      handleApiError(cause, "Could not update your profile.");
    } finally {
      setIsSavingProfile(false);
    }
  };

  const moveItem = <T,>(items: T[], index: number, direction: "up" | "down") => { const target = direction === "up" ? index - 1 : index + 1; if (target < 0 || target >= items.length) return items; const next = [...items]; [next[index], next[target]] = [next[target], next[index]]; return next; };
  const confirmDelete = (kind: CollectionKind, id: string, name: string) => setDeleteTarget({ kind, id, name });
  const deleteItem = () => { if (!deleteTarget || !content) return; const { kind, id } = deleteTarget; updateContent(kind, content[kind].filter((item) => item.id !== id) as SiteContent[typeof kind]); setDeleteTarget(null); showToast("Item removed — save to publish"); };

  const handleImage = async (event: ChangeEvent<HTMLInputElement>, onChange: (url: string) => void) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const uploaded = await uploadImage(file, "content");
      onChange(uploaded.url);
      showToast("Image uploaded — save to publish");
    } catch (cause) {
      handleApiError(cause, "Could not upload that image.");
    } finally {
      setIsUploading(false);
      // Reset so picking the same file again still fires a change event.
      input.value = "";
    }
  };

  return <div className="flex min-h-screen min-w-0 overflow-x-clip text-[#211e1a]">
    <aside className={`fixed left-0 top-0 z-40 flex h-dvh w-[274px] flex-col overflow-hidden bg-[#1f1d1a] text-white transition-transform duration-300 lg:sticky lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-[78px] shrink-0 items-center justify-between border-b border-white/10 px-6"><Link href="/" className="flex items-center gap-2.5" onClick={() => setIsSidebarOpen(false)}><Image src="/logo-without_text.png" alt="Make That Divine" width={997} height={1390} priority className="h-10 w-auto brightness-0 invert" /><span className="mt-1 flex flex-col items-center justify-center leading-none"><span className="font-sans text-[13px] font-bold tracking-[0.2em] text-white">MAKE</span><span className="flex items-center gap-1.5"><span aria-hidden className="h-px w-3 bg-white" /><span className="font-sans text-[7px] font-bold uppercase tracking-[0.2em] text-white">THAT</span><span aria-hidden className="h-px w-3 bg-white" /></span><span className="-mt-1.5 font-script text-2xl text-white">Divine</span></span></Link><button className="rounded-sm p-2 text-white/60 hover:bg-white/10 lg:hidden" onClick={() => setIsSidebarOpen(false)} aria-label="Close navigation"><X className="h-5 w-5" /></button></div>
      <div className="sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5">
        {navItems.map((item, index) => { const Icon = item.icon; const previous = navItems[index - 1]; const badge = item.id === "messages" && unreadCount > 0; return <div key={item.id}>{item.group && item.group !== previous?.group && <p className="mb-2 mt-5 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">{item.group}</p>}<button onClick={() => selectSection(item.id)} className={`group flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm transition ${activeSection === item.id ? "bg-[#d4a57e] text-[#1f1d1a]" : "text-white/65 hover:bg-white/7 hover:text-white"}`}><Icon className="h-4 w-4" />{item.label}{badge && <span className={`ml-auto min-w-5 rounded-full px-1.5 py-0.5 text-center text-[10px] font-bold ${activeSection === item.id ? "bg-[#1f1d1a] text-[#d4a57e]" : "bg-[#d4a57e] text-[#1f1d1a]"}`}>{unreadCount}</span>}{activeSection === item.id && !badge && <ChevronRight className="ml-auto h-3.5 w-3.5" />}</button></div>; })}
      </div>
      <div className="shrink-0 border-t border-white/10 p-4"><Link href="/" className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/7 hover:text-white"><Globe2 className="h-4 w-4" />View live website<ExternalLink className="ml-auto h-3.5 w-3.5" /></Link><button type="button" onClick={() => setIsProfileOpen(true)} className="mt-3 flex w-full items-center gap-3 border-t border-white/10 px-3 pt-4 text-left"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4a57e] text-xs font-bold text-[#1f1d1a]">{initials(adminProfile.name)}</span><span className="min-w-0"><span className="block truncate text-xs font-semibold text-white">{adminProfile.name}</span><span className="block truncate text-[11px] text-white/40">{adminProfile.role}</span></span><CircleUserRound className="ml-auto h-4 w-4 shrink-0 text-white/35" /></button><button type="button" onClick={signOut} className="mt-3 flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm text-white/55 transition hover:bg-white/7 hover:text-white"><LogOut className="h-4 w-4" />Sign out</button></div>
    </aside>
    {isSidebarOpen && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-[#1f1d1a]/45 lg:hidden" onClick={() => setIsSidebarOpen(false)} />}
    <main className="min-w-0 flex-1">
      <header className="sticky top-0 z-20 flex min-h-[78px] min-w-0 items-center justify-end gap-2 border-b border-[#e5e1d9] bg-[#f7f6f2]/95 px-3 backdrop-blur sm:gap-3 sm:px-5 md:px-8"><button aria-label="Open navigation" onClick={() => setIsSidebarOpen(true)} className="mr-auto rounded-sm p-2 text-[#706b63] hover:bg-white lg:hidden"><Menu className="h-5 w-5" /></button><div className={`hidden items-center gap-2 text-xs md:flex ${isDirty ? "text-[#9b6c47]" : "text-[#89847b]"}`}><span className={`h-1.5 w-1.5 rounded-full ${isDirty ? "bg-[#b98c65]" : "bg-[#61a782]"}`} />{isDirty ? "Unsaved changes" : "All changes saved"}</div><Button onClick={saveChanges} disabled={!isDirty || isSaving || isLoading} className="h-10 px-3 sm:px-3.5">{isSaving ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Save className="h-3.5 w-3.5" />}<span className="hidden sm:inline">{isSaving ? "Saving" : "Save changes"}</span><span className="sr-only">{isSaving ? "Saving" : "Save changes"}</span></Button></header>
      <div className="mx-auto min-w-0 max-w-[1440px] px-5 py-7 md:px-8 md:py-10">{isLoading ? <div className="flex min-h-[40vh] items-center justify-center"><span role="status" aria-label="Loading your content" className="h-6 w-6 animate-spin rounded-full border-2 border-[#d7d3ca] border-t-[#b98c65]" /></div> : loadError || !content ? <div role="alert" className="flex items-start gap-3 border border-[#e5c9c5] bg-[#fff8f7] px-5 py-4 text-sm text-[#a84d42]"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" /><span>{loadError ?? "Could not load your content."}</span></div> : <>{activeSection === "overview" && <Overview content={content} unreadCount={unreadCount} onSelect={selectSection} onPublish={saveChanges} isSaving={isSaving} />}{activeSection === "hero" && <HeroEditor content={content} updateContent={updateContent} />}{activeSection === "services" && <ServicesEditor items={content.services} update={(items) => updateContent("services", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "process" && <ProcessEditor items={content.process} update={(items) => updateContent("process", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "portfolio" && <PortfolioEditor items={content.portfolio} update={(items) => updateContent("portfolio", items)} onDelete={confirmDelete} moveItem={moveItem} handleImage={handleImage} isUploading={isUploading} />}{activeSection === "about" && <AboutEditor content={content.about} update={(value) => updateContent("about", value)} handleImage={handleImage} isUploading={isUploading} />}{activeSection === "testimonials" && <TestimonialsEditor items={content.testimonials} update={(items) => updateContent("testimonials", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "faq" && <FaqEditor items={content.faq} update={(items) => updateContent("faq", items)} onDelete={confirmDelete} moveItem={moveItem} />}{activeSection === "messages" && <MessagesInbox messages={messages} unreadCount={unreadCount} onToggleRead={toggleMessageRead} onDelete={removeMessage} />}{activeSection === "settings" && <SettingsEditor settings={content.settings} update={(value) => updateContent("settings", value)} socialLinks={content.socialLinks} updateSocial={(value) => updateContent("socialLinks", value)} />}</>}</div>
    </main>
    {toast && <div role="status" className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 border px-4 py-3 text-sm text-white shadow-xl ${toast.tone === "error" ? "border-[#a84d42] bg-[#5c211a]" : "border-[#d9d2c8] bg-[#1f1d1a]"}`}><span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#1f1d1a] ${toast.tone === "error" ? "bg-[#f0b4ac]" : "bg-[#a4c9aa]"}`}>{toast.tone === "error" ? <TriangleAlert className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}</span>{toast.message}</div>}
    {deleteTarget && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d1a]/45 p-4"><div role="dialog" aria-modal="true" className="w-full max-w-md border border-[#e4dfd7] bg-white p-6 shadow-2xl"><div className="flex h-10 w-10 items-center justify-center bg-[#fff0ee] text-[#a84d42]"><AlertTriangle className="h-5 w-5" /></div><h2 className="mt-5 font-serif text-2xl">Remove this item?</h2><p className="mt-2 text-sm leading-relaxed text-[#77736c]">“{deleteTarget.name}” will be removed from your draft. Choose “Save changes” to publish the removal to the live website.</p><div className="mt-7 flex justify-end gap-2"><Button variant="ghost" onClick={() => setDeleteTarget(null)}>Keep item</Button><Button variant="danger" onClick={deleteItem}><Trash2 className="h-3.5 w-3.5" />Remove</Button></div></div></div>}
    {isProfileOpen && <AdminProfileDialog profile={adminProfile} showPassword={showPassword} setShowPassword={setShowPassword} updateProfile={setAdminProfile} isSaving={isSavingProfile} onClose={() => { setIsProfileOpen(false); setShowPassword(false); }} onSave={saveProfile} />}
  </div>;
}

function AdminProfileDialog({ profile, showPassword, setShowPassword, updateProfile, isSaving, onClose, onSave }: { profile: { name: string; role: string; email: string; password: string }; showPassword: boolean; setShowPassword: (value: boolean) => void; updateProfile: (profile: { name: string; role: string; email: string; password: string }) => void; isSaving: boolean; onClose: () => void; onSave: () => void }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d1a]/45 p-4"><div role="dialog" aria-modal="true" aria-labelledby="admin-profile-title" className="max-h-[min(680px,calc(100dvh-2rem))] w-full max-w-lg overflow-y-auto border border-[#e4dfd7] bg-white p-5 shadow-2xl sm:p-7"><div className="flex items-start justify-between gap-4 border-b border-[#eeeae3] pb-5"><div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b6c47]">Workspace access</p><h2 id="admin-profile-title" className="mt-2 font-serif text-2xl text-[#211e1a]">Admin profile</h2><p className="mt-1 text-sm text-[#77736c]">Update the profile details used for this workspace.</p></div><button type="button" aria-label="Close admin profile" onClick={onClose} className="rounded-sm p-2 text-[#77736c] hover:bg-[#f1eee8] hover:text-[#211e1a]"><X className="h-4 w-4" /></button></div><div className="mt-6 space-y-5"><Field label="Display name"><input className={inputClass} value={profile.name} onChange={(event) => updateProfile({ ...profile, name: event.target.value })} /></Field><Field label="Role"><input className={inputClass} value={profile.role} onChange={(event) => updateProfile({ ...profile, role: event.target.value })} /></Field><Field label="Email address"><div className="relative"><Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" /><input type="email" className={`${inputClass} pl-10`} value={profile.email} onChange={(event) => updateProfile({ ...profile, email: event.target.value })} /></div></Field><Field label="Password" hint="Leave blank to keep your current password. A new password must be at least 8 characters."><div className="relative"><LockKeyhole className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" /><input type={showPassword ? "text" : "password"} className={`${inputClass} pl-10 pr-10`} placeholder="Enter a new password" value={profile.password} onChange={(event) => updateProfile({ ...profile, password: event.target.value })} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)} className="absolute right-2 top-2 rounded-sm p-1.5 text-[#89847b] hover:bg-[#f1eee8] hover:text-[#211e1a]">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></Field></div><div className="mt-7 flex flex-wrap justify-end gap-2 border-t border-[#eeeae3] pt-5"><Button variant="ghost" onClick={onClose} disabled={isSaving}>Cancel</Button><Button onClick={onSave} disabled={isSaving}>{isSaving ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Check className="h-3.5 w-3.5" />}{isSaving ? "Saving" : "Save profile"}</Button></div></div></div>;
}

function Overview({ content, unreadCount, onSelect, onPublish, isSaving }: { content: SiteContent; unreadCount: number; onSelect: (section: ContentSection) => void; onPublish: () => void; isSaving: boolean }) {
  const totalItems = content.services.length + content.process.length + content.portfolio.length + content.testimonials.length + content.faq.length;
  const stats = [{ label: "Published items", value: totalItems.toString(), detail: "Across five collections", icon: FileText }, { label: "Portfolio stories", value: content.portfolio.length.toString().padStart(2, "0"), detail: "Client outcomes showcased", icon: BookOpen }, { label: "Unread messages", value: unreadCount.toString().padStart(2, "0"), detail: unreadCount > 0 ? "Waiting in your inbox" : "You are all caught up", icon: Inbox }, { label: "FAQs answered", value: content.faq.length.toString().padStart(2, "0"), detail: "Common questions covered", icon: CircleHelp }];
  const updates = [{ label: "Inbox", value: unreadCount > 0 ? `${unreadCount} unread ${unreadCount === 1 ? "message" : "messages"}` : "No unread messages", section: "messages" as ContentSection }, { label: "Portfolio", value: `${content.portfolio.length} projects live`, section: "portfolio" as ContentSection }, { label: "Services", value: `${content.services.length} offerings`, section: "services" as ContentSection }, { label: "Testimonials", value: `${content.testimonials.length} client quotes`, section: "testimonials" as ContentSection }, { label: "Global booking URL", value: content.settings.bookingUrl ? "Connected" : "Not set", section: "settings" as ContentSection }];
  return <div className="space-y-8"><SectionHeading title="Good morning, Divine" description="Keep the content behind your brand clear, current, and ready to publish." /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({ label, value, detail, icon: Icon }) => <div key={label} className="border border-[#e4e0d8] bg-white p-5"><div className="flex items-center justify-between"><span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#89847b]">{label}</span><Icon className="h-4 w-4 text-[#b98c65]" /></div><p className="mt-5 font-serif text-3xl text-[#211e1a]">{value}</p><p className="mt-1 text-xs text-[#97938a]">{detail}</p></div>)}</div><div className="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Content at a glance" description="Jump into any area to update the public-facing story." /><div className="divide-y divide-[#eeeae3]">{updates.map((update) => <button key={update.label} onClick={() => onSelect(update.section)} className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:px-2"><span><span className="block text-sm font-semibold text-[#39352f]">{update.label}</span><span className="mt-1 block text-xs text-[#9a958c]">{update.value}</span></span><ChevronRight className="h-4 w-4 text-[#b98c65]" /></button>)}</div></div><div className="border border-[#d7c2ae] bg-[#efe1d6] p-6 md:p-7"><span className="flex h-9 w-9 items-center justify-center bg-[#1f1d1a] text-[#e9c8ad]"><Sparkles className="h-4 w-4" /></span><h2 className="mt-6 font-serif text-2xl leading-tight text-[#211e1a]">Your brand, always current.</h2><p className="mt-3 text-sm leading-relaxed text-[#5d5148]">Every save writes to your database and refreshes the cached website within seconds, so the public site is never out of date.</p><button onClick={onPublish} disabled={isSaving} className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#714a2e] transition hover:text-[#3f291b] disabled:cursor-not-allowed disabled:opacity-50">{isSaving ? "Publishing" : "Publish changes"} <ChevronRight className="h-3.5 w-3.5" /></button></div></div><div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e0d8] pt-5 text-xs text-[#97938a]"><span>Connected to the content API · Saves publish to the live website</span><Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-[#806044] hover:text-[#4a3221]">Open live site <ExternalLink className="h-3.5 w-3.5" /></Link></div></div>;
}

function formatMessageDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
}

function MessagesInbox({ messages, unreadCount, onToggleRead, onDelete }: { messages: Message[]; unreadCount: number; onToggleRead: (id: string, isRead: boolean) => void; onDelete: (id: string) => void }) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [pendingDelete, setPendingDelete] = useState<Message | null>(null);
  const visible = filter === "unread" ? messages.filter((item) => !item.isRead) : messages;

  const tab = (value: "all" | "unread", label: string) => <button key={value} onClick={() => setFilter(value)} className={`rounded-sm px-3 py-2 text-xs font-semibold tracking-wide transition ${filter === value ? "bg-[#1f1d1a] text-white" : "border border-[#dedbd4] bg-white text-[#4c4841] hover:border-[#b98c65] hover:text-[#8c6344]"}`}>{label}</button>;

  return <div>
    <SectionHeading title="Inbox" description={messages.length === 0 ? "Contact-form submissions land here." : `${messages.length} ${messages.length === 1 ? "message" : "messages"} · ${unreadCount} unread. Submissions are stored in your own database — nothing is sent to a third party.`} action={<div className="flex items-center gap-2">{tab("all", "All")}{tab("unread", `Unread${unreadCount > 0 ? ` (${unreadCount})` : ""}`)}</div>} />

    {visible.length === 0 ? <div className="border border-dashed border-[#d7d3ca] bg-[#fbfaf8] px-5 py-16 text-center"><span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#f0e2d7] text-[#9b6c47]"><Inbox className="h-5 w-5" /></span><p className="mt-4 text-sm text-[#77736c]">{filter === "unread" ? "No unread messages — you are all caught up." : "No messages yet. New contact-form submissions will appear here."}</p></div> : <div className="space-y-3">{visible.map((item) => <article key={item.id} className={`border bg-white p-4 transition md:p-5 ${item.isRead ? "border-[#e4e0d8]" : "border-[#e4e0d8] border-l-2 border-l-[#b98c65] shadow-sm"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {!item.isRead && <span className="rounded-full bg-[#f0e2d7] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9b6c47]">New</span>}
            <h3 className={`truncate text-sm ${item.isRead ? "font-medium text-[#4c4841]" : "font-bold text-[#211e1a]"}`}>{item.name}</h3>
          </div>
          <a href={`mailto:${item.email}`} className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#806044] hover:text-[#4a3221] hover:underline"><Mail className="h-3 w-3" />{item.email}</a>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="mr-1 hidden text-xs text-[#9a958c] sm:inline">{formatMessageDate(item.createdAt)}</span>
          <button onClick={() => onToggleRead(item.id, !item.isRead)} aria-label={item.isRead ? `Mark message from ${item.name} as unread` : `Mark message from ${item.name} as read`} title={item.isRead ? "Mark as unread" : "Mark as read"} className="rounded-sm p-1.5 text-[#8e897f] transition hover:bg-[#f1eee8] hover:text-[#1f1d1a]">{item.isRead ? <MailOpen className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}</button>
          <button onClick={() => setPendingDelete(item)} aria-label={`Delete message from ${item.name}`} title="Delete message" className="rounded-sm p-1.5 text-[#9c756c] transition hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>
      <p className="mt-3 whitespace-pre-line border-t border-[#eeeae3] pt-3 text-sm leading-relaxed text-[#4c4841]">{item.message}</p>
      <p className="mt-3 text-xs text-[#9a958c] sm:hidden">{formatMessageDate(item.createdAt)}</p>
    </article>)}</div>}

    {pendingDelete && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d1a]/45 p-4"><div role="dialog" aria-modal="true" className="w-full max-w-md border border-[#e4dfd7] bg-white p-6 shadow-2xl"><div className="flex h-10 w-10 items-center justify-center bg-[#fff0ee] text-[#a84d42]"><AlertTriangle className="h-5 w-5" /></div><h2 className="mt-5 font-serif text-2xl">Delete this message?</h2><p className="mt-2 text-sm leading-relaxed text-[#77736c]">The message from “{pendingDelete.name}” will be permanently removed from your database. This cannot be undone.</p><div className="mt-7 flex justify-end gap-2"><Button variant="ghost" onClick={() => setPendingDelete(null)}>Keep message</Button><Button variant="danger" onClick={() => { onDelete(pendingDelete.id); setPendingDelete(null); }}><Trash2 className="h-3.5 w-3.5" />Delete</Button></div></div></div>}
  </div>;
}

function HeroEditor({ content, updateContent }: { content: SiteContent; updateContent: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void }) {
  const hero = content.hero;
  const update = (value: Partial<typeof hero>) => updateContent("hero", { ...hero, ...value });
  return <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Marketing copy" description="The layout, type, gradient, and button styling remain fixed on the public site." /><div className="space-y-5"><Field label="Eyebrow"><input className={inputClass} value={hero.eyebrow} onChange={(e) => update({ eyebrow: e.target.value })} /></Field><Field label="Headline"><input className={inputClass} value={hero.headline} onChange={(e) => update({ headline: e.target.value })} /></Field><Field label="Supporting paragraph"><textarea className={`${inputClass} resize-y`} rows={4} value={hero.description} onChange={(e) => update({ description: e.target.value })} /></Field><div className="grid gap-5 md:grid-cols-2"><Field label="CTA label"><input className={inputClass} value={hero.ctaText} onChange={(e) => update({ ctaText: e.target.value })} /></Field><Field label="CTA destination" hint="Leave blank to use the global booking URL."><input className={inputClass} placeholder="https://…" value={hero.ctaUrl} onChange={(e) => update({ ctaUrl: e.target.value })} /></Field></div></div></div><div className="border border-[#d7c2ae] bg-[#efe1d6] p-5 md:p-6"><p className={labelClass}>Live copy preview</p><div className="mt-5 border border-[#cbb5a3] bg-[#f7eee9] p-5"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9b6c47]">{hero.eyebrow || "Your eyebrow"}</p><h2 className="mt-4 font-serif text-3xl leading-tight text-[#211e1a]">{hero.headline || "Your headline"}</h2><p className="mt-4 text-sm leading-relaxed text-[#6e6258]">{hero.description || "Your supporting paragraph"}</p><span className="mt-6 inline-flex items-center gap-2 bg-[#1f1d1a] px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">{hero.ctaText || "CTA label"}<Link2 className="h-3 w-3" /></span></div><p className="mt-5 text-xs leading-relaxed text-[#75665b]">Changes stay in this draft until you choose “Save changes”, which publishes them to the live website.</p></div></div>;
}

function ServicesEditor({ items, update, onDelete, moveItem }: { items: ServiceItem[]; update: (items: ServiceItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `service-${Date.now()}`, title: "New service", description: "Describe the value this service creates for clients." }]);
  return <div><SectionHeading title="Service cards" description="Add, edit, remove, or reorder the services shown on the website." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add service</Button>} /><div className="space-y-3">{items.length === 0 ? <EmptyState label="services" onAdd={add} /> : items.map((item, index) => <div key={item.id} className="border border-[#e4e0d8] bg-white p-4 md:p-5"><div className="flex items-start gap-3"><span className="mt-2 flex h-7 w-7 shrink-0 items-center justify-center bg-[#f0e2d7] text-xs font-semibold text-[#9b6c47]">{String(index + 1).padStart(2, "0")}</span><div className="grid min-w-0 flex-1 gap-4 md:grid-cols-[0.8fr_1.4fr]"><input aria-label="Service title" className={inputClass} value={item.title} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, title: e.target.value } : current))} /><textarea aria-label="Service description" className={`${inputClass} resize-y`} rows={2} value={item.description} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, description: e.target.value } : current))} /></div><div className="flex shrink-0 items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("services", item.id, item.title)} aria-label={`Delete ${item.title}`} title="Delete service" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div></div>)}</div></div>;
}

function ProcessEditor({ items, update, onDelete, moveItem }: { items: ProcessItem[]; update: (items: ProcessItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `process-${Date.now()}`, title: "New step", description: "Explain what happens at this stage." }]);
  return <div><SectionHeading title="Process steps" description="Step numbers are generated from order automatically, so you only need to focus on the content." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add step</Button>} /><div className="space-y-3">{items.length === 0 ? <EmptyState label="steps" onAdd={add} /> : items.map((item, index) => <div key={item.id} className="flex items-start gap-4 border border-[#e4e0d8] bg-white p-4 md:p-5"><span className="w-10 shrink-0 pt-2 font-serif text-2xl text-[#c69a78]">{String(index + 1).padStart(2, "0")}</span><div className="grid min-w-0 flex-1 gap-4 md:grid-cols-[0.75fr_1.5fr]"><input aria-label="Process step title" className={inputClass} value={item.title} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, title: e.target.value } : current))} /><textarea aria-label="Process step description" className={`${inputClass} resize-y`} rows={2} value={item.description} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, description: e.target.value } : current))} /></div><div className="flex shrink-0 items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("process", item.id, item.title)} aria-label={`Delete ${item.title}`} title="Delete step" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div>)}</div></div>;
}

function PortfolioEditor({ items, update, onDelete, moveItem, handleImage, isUploading }: { items: PortfolioItem[]; update: (items: PortfolioItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[]; handleImage: (event: ChangeEvent<HTMLInputElement>, onChange: (url: string) => void) => void; isUploading: boolean }) {
  const add = () => update([...items, { id: `portfolio-${Date.now()}`, title: "New portfolio project", result: "Add a project result", image: "https://picsum.photos/seed/new-project/600/800", imageAlt: "Portfolio project cover", projectUrl: "" }]);
  return <div><SectionHeading title="Portfolio projects" description="Give each project a strong visual, a concise outcome, and an optional destination link." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add project</Button>} /><div className="grid gap-4 xl:grid-cols-2">{items.length === 0 ? <div className="xl:col-span-2"><EmptyState label="projects" onAdd={add} /></div> : items.map((item, index) => <article key={item.id} className="border border-[#e4e0d8] bg-white p-4 md:p-5"><div className="flex gap-4"><div className="relative h-28 w-20 shrink-0 overflow-hidden bg-[#eeeae3]"><img src={item.image} alt={item.imageAlt} className="h-full w-full object-cover" /><label title="Replace image" className="absolute bottom-1.5 right-1.5 flex cursor-pointer items-center justify-center rounded-sm bg-[#1f1d1a]/85 p-1.5 text-white hover:bg-[#1f1d1a]"><Upload className="h-3 w-3" /><input type="file" accept="image/*" className="sr-only" onChange={(e) => handleImage(e, (url) => update(items.map((current) => current.id === item.id ? { ...current, image: url } : current)))} /></label></div><div className="min-w-0 flex-1"><div className="mb-3 flex items-start justify-between gap-2"><span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9b6c47]">Project {String(index + 1).padStart(2, "0")}</span><div className="flex items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("portfolio", item.id, item.title)} aria-label={`Delete ${item.title}`} title="Delete project" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div><div className="space-y-3"><input aria-label="Project title" className={inputClass} value={item.title} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, title: e.target.value } : current))} /><input aria-label="Project result" className={inputClass} value={item.result} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, result: e.target.value } : current))} /><div className="relative"><Link2 className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-[#9b958b]" /><input aria-label="Project URL" className={`${inputClass} pl-9`} placeholder="Optional project URL" value={item.projectUrl} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, projectUrl: e.target.value } : current))} /></div></div></div></div><div className="mt-4 flex items-center gap-2 border-t border-[#eeeae3] pt-3 text-xs text-[#969188]">{isUploading ? <><span className="h-3 w-3 animate-spin rounded-full border-2 border-[#d7d3ca] border-t-[#b98c65]" />Uploading image…</> : <><ImagePlus className="h-3.5 w-3.5" />Upload / replace image · stored on Cloudinary</>}</div></article>)}</div></div>;
}

function AboutEditor({ content, update, handleImage, isUploading }: { content: SiteContent["about"]; update: (value: SiteContent["about"]) => void; handleImage: (event: ChangeEvent<HTMLInputElement>, onChange: (url: string) => void) => void; isUploading: boolean }) {
  return <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Story & mission copy" description="Your layout stays fixed while this content can evolve with the studio." /><div className="space-y-5"><Field label="Section title"><input className={inputClass} value={content.title} onChange={(e) => update({ ...content, title: e.target.value })} /></Field><Field label="Story"><textarea className={`${inputClass} resize-y`} rows={6} value={content.story} onChange={(e) => update({ ...content, story: e.target.value })} /></Field><Field label="Mission"><textarea className={`${inputClass} resize-y`} rows={6} value={content.mission} onChange={(e) => update({ ...content, mission: e.target.value })} /></Field><Field label="Signature / brand line"><input className={inputClass} value={content.signature} onChange={(e) => update({ ...content, signature: e.target.value })} /></Field></div></div><div className="border border-[#e4e0d8] bg-white p-5 md:p-6"><SectionHeading title="Story image" description="Use a portrait or studio image that feels current." /><div className="relative aspect-[4/5] overflow-hidden bg-[#eeeae3]"><img src={content.image} alt={content.imageAlt} className="h-full w-full object-cover" /><label className="absolute bottom-3 left-3 inline-flex cursor-pointer items-center gap-2 bg-[#1f1d1a]/90 px-3 py-2 text-xs font-semibold text-white hover:bg-[#1f1d1a]">{isUploading ? <><span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />Uploading</> : <><Upload className="h-3.5 w-3.5" />Replace image</>}<input type="file" accept="image/*" className="sr-only" onChange={(e) => handleImage(e, (url) => update({ ...content, image: url }))} /></label></div><div className="mt-4"><Field label="Image alt text"><input className={inputClass} value={content.imageAlt} onChange={(e) => update({ ...content, imageAlt: e.target.value })} /></Field></div></div></div>;
}

function TestimonialsEditor({ items, update, onDelete, moveItem }: { items: TestimonialItem[]; update: (items: TestimonialItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `testimonial-${Date.now()}`, quote: "Add a client quote…", clientName: "Client name", company: "Company or podcast" }]);
  return <div><SectionHeading title="Client testimonials" description="Add social proof without needing photos, logos, or extra layout controls." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add testimonial</Button>} /><div className="grid gap-4 lg:grid-cols-2">{items.length === 0 ? <div className="lg:col-span-2"><EmptyState label="testimonials" onAdd={add} /></div> : items.map((item, index) => <article key={item.id} className="border border-[#e4e0d8] border-t-2 border-t-[#b98c65] bg-white p-5"><div className="mb-4 flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9b6c47]">Quote {String(index + 1).padStart(2, "0")}</span><div className="flex items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("testimonials", item.id, item.clientName)} aria-label={`Delete testimonial from ${item.clientName}`} title="Delete testimonial" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div><textarea aria-label="Testimonial quote" className={`${inputClass} resize-y font-serif italic`} rows={4} value={item.quote} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, quote: e.target.value } : current))} /><div className="mt-4 grid gap-3 sm:grid-cols-2"><input aria-label="Client name" className={inputClass} value={item.clientName} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, clientName: e.target.value } : current))} /><input aria-label="Company or podcast" className={inputClass} value={item.company} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, company: e.target.value } : current))} /></div></article>)}</div></div>;
}

function FaqEditor({ items, update, onDelete, moveItem }: { items: FaqItem[]; update: (items: FaqItem[]) => void; onDelete: (kind: CollectionKind, id: string, name: string) => void; moveItem: <T,>(items: T[], index: number, direction: "up" | "down") => T[] }) {
  const add = () => update([...items, { id: `faq-${Date.now()}`, question: "New question", answer: "Add a clear answer for your audience." }]);
  return <div><SectionHeading title="FAQ entries" description="The accordion interaction is fixed on the public site. You control the questions, answers, and order." action={<Button onClick={add}><Plus className="h-3.5 w-3.5" />Add question</Button>} /><div className="space-y-3">{items.length === 0 ? <EmptyState label="questions" onAdd={add} /> : items.map((item, index) => <div key={item.id} className="border border-[#e4e0d8] bg-white p-4 md:p-5"><div className="flex items-start gap-3"><span className="mt-2 text-xs font-semibold text-[#b98c65]">{String(index + 1).padStart(2, "0")}</span><div className="min-w-0 flex-1 space-y-3"><input aria-label="FAQ question" className={inputClass} value={item.question} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, question: e.target.value } : current))} /><textarea aria-label="FAQ answer" className={`${inputClass} resize-y`} rows={3} value={item.answer} onChange={(e) => update(items.map((current) => current.id === item.id ? { ...current, answer: e.target.value } : current))} /></div><div className="flex shrink-0 items-center gap-1"><MoveButtons index={index} length={items.length} onMove={(direction) => update(moveItem(items, index, direction))} /><button onClick={() => onDelete("faq", item.id, item.question)} aria-label={`Delete ${item.question}`} title="Delete FAQ" className="rounded-sm p-1.5 text-[#9c756c] hover:bg-[#fff0ee] hover:text-[#a84d42]"><Trash2 className="h-3.5 w-3.5" /></button></div></div></div>)}</div></div>;
}

function SettingsEditor({ settings, update, socialLinks, updateSocial }: { settings: SiteContent["settings"]; update: (value: SiteContent["settings"]) => void; socialLinks: SiteContent["socialLinks"]; updateSocial: (value: SiteContent["socialLinks"]) => void }) {
  return <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]"><div className="space-y-6"><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Booking & discovery call" description="Every booking CTA can use this destination, so one edit updates the whole website." /><Field label="Global booking URL" hint="Use a full HTTPS link. Individual hero CTA links can override this when needed."><div className="relative"><Link2 className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" /><input className={`${inputClass} pl-10`} placeholder="https://calendly.com/…" value={settings.bookingUrl} onChange={(e) => update({ ...settings, bookingUrl: e.target.value })} /></div></Field></div><div className="border border-[#e4e0d8] bg-white p-5 md:p-7"><SectionHeading title="Social & contact links" description="Shown in the site footer. Leave a field blank to hide that link." /><div className="space-y-5"><Field label="Email" hint="Displayed as a mailto link in the footer."><div className="relative"><Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" /><input type="email" className={`${inputClass} pl-10`} placeholder="hello@makethatdivine.com" value={socialLinks.email} onChange={(e) => updateSocial({ ...socialLinks, email: e.target.value })} /></div></Field><Field label="Facebook"><input className={inputClass} placeholder="https://facebook.com/…" value={socialLinks.facebook} onChange={(e) => updateSocial({ ...socialLinks, facebook: e.target.value })} /></Field><Field label="Instagram"><input className={inputClass} placeholder="https://instagram.com/…" value={socialLinks.instagram} onChange={(e) => updateSocial({ ...socialLinks, instagram: e.target.value })} /></Field><Field label="TikTok"><input className={inputClass} placeholder="https://tiktok.com/@…" value={socialLinks.tiktok} onChange={(e) => updateSocial({ ...socialLinks, tiktok: e.target.value })} /></Field><Field label="LinkedIn"><input className={inputClass} placeholder="https://linkedin.com/in/…" value={socialLinks.linkedin} onChange={(e) => updateSocial({ ...socialLinks, linkedin: e.target.value })} /></Field></div></div></div><div className="border border-[#d7c2ae] bg-[#efe1d6] p-6"><span className="flex h-9 w-9 items-center justify-center bg-[#1f1d1a] text-[#e9c8ad]"><Link2 className="h-4 w-4" /></span><h2 className="mt-6 font-serif text-2xl leading-tight">One link. Every CTA.</h2><p className="mt-3 text-sm leading-relaxed text-[#5d5148]">Header, hero, contact, and future booking buttons can all point to this single destination.</p><div className="mt-7 flex items-center gap-2 border-t border-[#cdb6a3] pt-4 text-xs text-[#6d5d51]"><Check className="h-3.5 w-3.5 text-[#6d8f70]" />Global link is configured</div></div></div>;
}
