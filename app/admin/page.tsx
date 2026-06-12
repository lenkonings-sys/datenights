"use client";

import { useState, useEffect } from "react";
import {
  Heart, Sparkles, MapPin, ShoppingBag, BookOpen, Shuffle,
  Plus, Trash2, Edit3, Save, X, Check, Eye, EyeOff,
  LayoutDashboard, Package, Map, Lightbulb, LogOut,
  ChevronDown, ChevronUp, Search, AlertCircle, Menu,
  Star,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

// ============================================
// TYPES
// ============================================
interface DateIdee {
  id: string;
  naam: string;
  beschrijving: string;
  categorie: string;
  budget: string;
  duur: string;
  locatie: string;
  tijdstip: string;
  sfeer: string[];
  icon: string;
  tip: string;
  abc_letter: string;
  steden: string[];
  seizoen: string[];
  shop_link: string | null;
  actief: boolean;
}

interface Product {
  id: string;
  naam: string;
  beschrijving: string;
  lange_beschrijving: string;
  prijs: number;
  oude_prijs: number | null;
  categorie: string;
  rating: number;
  reviews: number;
  badge: string | null;
  duur: string;
  spelers: string;
  moeilijkheid: string;
  wat_krijg_je: string[];
  voor_wie: string;
  seizoen: string | null;
  actief: boolean;
}

interface Stad {
  id: string;
  naam: string;
  emoji: string;
  actief: boolean;
  volgorde: number;
}
interface Locatie {
  id: string;
  naam: string;
  beschrijving: string;
  stad_id: string;
  categorie: string;
  adres: string;
  website: string | null;
  telefoon: string | null;
  prijs_niveau: string;
  rating: number;
  foto_url: string | null;
  tags: string[];
  affiliate_link: string | null;
  actief: boolean;
  volgorde: number;
}


// ============================================
// ADMIN DASHBOARD
// ============================================
export default function AdminDashboard() {
  const router = useRouter();
  const [laden, setLaden] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
 const [activeTab, setActiveTab] = useState<"dashboard" | "ideeen" | "producten" | "steden" | "locaties">("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [locaties, setLocaties] = useState<Locatie[]>([]);


  // Data
  const [ideeen, setIdeeen] = useState<DateIdee[]>([]);
  const [producten, setProducten] = useState<Product[]>([]);
  const [steden, setSteden] = useState<Stad[]>([]);

  // Auth check
  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/admin/login"); return; }

      const { data } = await supabase
        .from("admin_users")
        .select("id")
        .eq("email", user.email)
        .single();

      if (!data) { router.push("/admin/login"); return; }

      setIsAdmin(true);
      setLaden(false);
      fetchAlles();
    };
    checkAdmin();
  }, []);

const fetchAlles = async () => {
  const [ideeenRes, productenRes, stedenRes, locatiesRes] = await Promise.all([
    supabase.from("date_ideeen").select("*").order("abc_letter").order("naam"),
    supabase.from("producten").select("*").order("volgorde"),
    supabase.from("steden").select("*").order("volgorde"),
    supabase.from("locaties").select("*").order("volgorde").order("rating", { ascending: false }),
  ]);
  if (ideeenRes.data) setIdeeen(ideeenRes.data);
  if (productenRes.data) setProducten(productenRes.data);
  if (stedenRes.data) setSteden(stedenRes.data);
  if (locatiesRes.data) setLocaties(locatiesRes.data);
};

  const uitloggen = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  if (laden) {
    return (
      <div className="min-h-screen bg-navy-500 flex items-center justify-center">
        <Heart className="w-12 h-12 text-coral-500 animate-pulse" />
      </div>
    );
  }
const tabs = [
  { id: "dashboard" as const, naam: "Dashboard", icon: LayoutDashboard },
  { id: "ideeen" as const, naam: "Date Ideeën", icon: Lightbulb },
  { id: "producten" as const, naam: "Producten", icon: Package },
  { id: "steden" as const, naam: "Steden", icon: Map },
  { id: "locaties" as const, naam: "Locaties", icon: MapPin },
];


  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 bg-navy-500 flex-col">
        <div className="p-6 flex items-center gap-2">
          <Heart className="w-7 h-7 text-coral-500 fill-coral-500" />
          <span className="text-lg font-display font-bold text-white">Admin</span>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-coral-500 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}>
              <tab.icon className="w-5 h-5" />
              {tab.naam}
            </button>
          ))}
        </nav>

        <div className="p-4">
          <button onClick={uitloggen}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all">
            <LogOut className="w-5 h-5" /> Uitloggen
          </button>
        </div>
      </aside>

      {/* Mobiel header */}
      <div className="lg:hidden fixed top-0 w-full z-50 bg-navy-500 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="w-6 h-6 text-coral-500 fill-coral-500" />
          <span className="text-lg font-display font-bold text-white">Admin</span>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-navy-500 pt-16">
          <nav className="px-4 space-y-1 mt-4">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => { setActiveTab(tab.id); setMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                  activeTab === tab.id ? "bg-coral-500 text-white" : "text-white/60"
                }`}>
                <tab.icon className="w-5 h-5" />{tab.naam}
              </button>
            ))}
            <button onClick={uitloggen}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/60">
              <LogOut className="w-5 h-5" /> Uitloggen
            </button>
          </nav>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 lg:p-8 p-4 pt-20 lg:pt-8 overflow-y-auto">
        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div>
            <h1 className="text-2xl font-display font-bold text-navy-500 mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Date Ideeën", waarde: ideeen.length, actief: ideeen.filter(i => i.actief).length, icon: Lightbulb, kleur: "coral" },
                { label: "Producten", waarde: producten.length, actief: producten.filter(p => p.actief).length, icon: Package, kleur: "goud" },
                { label: "Steden", waarde: steden.length, actief: steden.filter(s => s.actief).length, icon: Map, kleur: "navy" },
                { label: "Categorieën", waarde: [...new Set(ideeen.map(i => i.categorie))].length, actief: null, icon: BookOpen, kleur: "coral" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className="w-8 h-8 text-coral-500" />
                    <span className="text-3xl font-bold text-navy-500">{stat.waarde}</span>
                  </div>
                  <p className="text-sm font-medium text-navy-500">{stat.label}</p>
                  {stat.actief !== null && (
                    <p className="text-xs text-navy-500/50 mt-1">{stat.actief} actief</p>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-display font-bold text-navy-500 mb-4">Laatste date ideeën</h3>
                <div className="space-y-3">
                  {ideeen.slice(0, 5).map((idee) => (
                    <div key={idee.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${idee.actief ? "bg-green-500" : "bg-red-400"}`} />
                        <span className="text-sm text-navy-500">{idee.naam}</span>
                      </div>
                      <span className="text-xs text-navy-500/50">{idee.categorie}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-display font-bold text-navy-500 mb-4">Producten overzicht</h3>
                <div className="space-y-3">
                  {producten.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${product.actief ? "bg-green-500" : "bg-red-400"}`} />
                        <span className="text-sm text-navy-500">{product.naam}</span>
                      </div>
                      <span className="text-sm font-bold text-navy-500">€{product.prijs.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DATE IDEEËN TAB */}
        {activeTab === "ideeen" && <DateIdeeenTab ideeen={ideeen} steden={steden} onRefresh={fetchAlles} />}

        {/* PRODUCTEN TAB */}
        {activeTab === "producten" && <ProductenTab producten={producten} onRefresh={fetchAlles} />}

{/* STEDEN TAB */}
{activeTab === "steden" && <StedenTab steden={steden} onRefresh={fetchAlles} />}

{/* LOCATIES TAB */}
{activeTab === "locaties" && <LocatiesTab locaties={locaties} steden={steden} onRefresh={fetchAlles} />}

      </main>
    </div>
  );
}

// ============================================
// STEDEN TAB
// ============================================
function StedenTab({ steden, onRefresh }: { steden: Stad[]; onRefresh: () => void }) {
  const [nieuweStad, setNieuweStad] = useState("");
  const [nieuwEmoji, setNieuwEmoji] = useState("📍");
  const [laden, setLaden] = useState(false);

  const toggleActief = async (id: string, actief: boolean) => {
    await supabase.from("steden").update({ actief: !actief }).eq("id", id);
    onRefresh();
  };

  const voegStadToe = async () => {
    if (!nieuweStad.trim()) return;
    setLaden(true);
    await supabase.from("steden").insert({
      naam: nieuweStad.trim(),
      emoji: nieuwEmoji,
      volgorde: steden.length + 1,
    });
    setNieuweStad("");
    setNieuwEmoji("📍");
    setLaden(false);
    onRefresh();
  };

  const verwijderStad = async (id: string) => {
    if (!confirm("Weet je zeker dat je deze stad wilt verwijderen?")) return;
    await supabase.from("steden").delete().eq("id", id);
    onRefresh();
  };

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-navy-500 mb-6">Steden beheren</h1>

      {/* Nieuwe stad toevoegen */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-bold text-navy-500 mb-4">Nieuwe stad toevoegen</h3>
        <div className="flex gap-3">
          <input type="text" value={nieuwEmoji} onChange={(e) => setNieuwEmoji(e.target.value)}
            className="w-16 px-3 py-2 rounded-lg border border-gray-200 text-center text-xl focus:outline-none focus:border-coral-500"
            maxLength={4} />
          <input type="text" value={nieuweStad} onChange={(e) => setNieuweStad(e.target.value)}
            placeholder="Stadsnaam..." className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500"
            onKeyDown={(e) => e.key === "Enter" && voegStadToe()} />
          <button onClick={voegStadToe} disabled={laden || !nieuweStad.trim()}
            className="bg-coral-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-coral-600 transition-colors disabled:opacity-50 flex items-center gap-2">
            <Plus className="w-5 h-5" /> Toevoegen
          </button>
        </div>
      </div>

      {/* Steden lijst */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 p-4 bg-gray-50 text-sm font-medium text-navy-500/60 border-b">
          <span>Emoji</span><span>Naam</span><span>Status</span><span>Ideeën</span><span>Acties</span>
        </div>
        {steden.map((stad) => (
          <div key={stad.id} className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 p-4 items-center border-b border-gray-50 hover:bg-gray-50">
            <span className="text-2xl">{stad.emoji}</span>
            <span className="font-medium text-navy-500">{stad.naam}</span>
            <button onClick={() => toggleActief(stad.id, stad.actief)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                stad.actief ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"
              }`}>
              {stad.actief ? "Actief" : "Inactief"}
            </button>
            <span className="text-sm text-navy-500/50 text-center">—</span>
            <button onClick={() => verwijderStad(stad.id)} className="text-red-400 hover:text-red-600 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}


// ============================================
// DATE IDEEËN TAB
// ============================================
function DateIdeeenTab({ ideeen, steden, onRefresh }: { ideeen: DateIdee[]; steden: Stad[]; onRefresh: () => void }) {
  const [zoek, setZoek] = useState("");
  const [filterCat, setFilterCat] = useState("Alle");
  const [toonForm, setToonForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    naam: "", beschrijving: "", categorie: "Culinair", budget: "€0-25", duur: "1-2 uur",
    locatie: "Binnen", tijdstip: "Avond", sfeer: [] as string[], icon: "Sparkles",
    tip: "", abc_letter: "", steden: [] as string[], seizoen: [] as string[], shop_link: "",
  });

  const categorieën = ["Alle", ...new Set(ideeen.map((i) => i.categorie))];
  const gefilterd = ideeen.filter((i) => {
    if (filterCat !== "Alle" && i.categorie !== filterCat) return false;
    if (zoek && !i.naam.toLowerCase().includes(zoek.toLowerCase())) return false;
    return true;
  });

  const sfeerOpties = ["Romantisch", "Spannend", "Creatief", "Actief", "Ontspannen", "Rustig"];
  const seizoenOpties = ["Lente", "Zomer", "Herfst", "Winter"];

  const resetForm = () => {
    setForm({ naam: "", beschrijving: "", categorie: "Culinair", budget: "€0-25", duur: "1-2 uur",
      locatie: "Binnen", tijdstip: "Avond", sfeer: [], icon: "Sparkles", tip: "", abc_letter: "",
      steden: [], seizoen: [], shop_link: "" });
    setEditId(null);
    setToonForm(false);
  };

  const startEdit = (idee: DateIdee) => {
    setForm({
      naam: idee.naam, beschrijving: idee.beschrijving, categorie: idee.categorie,
      budget: idee.budget, duur: idee.duur, locatie: idee.locatie, tijdstip: idee.tijdstip,
      sfeer: idee.sfeer, icon: idee.icon, tip: idee.tip || "", abc_letter: idee.abc_letter,
      steden: idee.steden, seizoen: idee.seizoen, shop_link: idee.shop_link || "",
    });
    setEditId(idee.id);
    setToonForm(true);
  };

  const opslaan = async () => {
    const data = { ...form, abc_letter: form.naam.charAt(0).toUpperCase() };
    if (editId) {
      await supabase.from("date_ideeen").update(data).eq("id", editId);
    } else {
      await supabase.from("date_ideeen").insert(data);
    }
    resetForm();
    onRefresh();
  };

  const toggleActief = async (id: string, actief: boolean) => {
    await supabase.from("date_ideeen").update({ actief: !actief }).eq("id", id);
    onRefresh();
  };

  const verwijder = async (id: string) => {
    if (!confirm("Weet je zeker dat je dit idee wilt verwijderen?")) return;
    await supabase.from("date_ideeen").delete().eq("id", id);
    onRefresh();
  };

  const toggleArray = (arr: string[], item: string) =>
    arr.includes(item) ? arr.filter((a) => a !== item) : [...arr, item];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-500">Date Ideeën ({ideeen.length})</h1>
        <button onClick={() => { resetForm(); setToonForm(true); }}
          className="bg-coral-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-coral-600 transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" /> Nieuw idee
        </button>
      </div>

      {/* Formulier */}
      {toonForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-navy-500">{editId ? "Idee bewerken" : "Nieuw idee"}</h3>
            <button onClick={resetForm} className="text-navy-500/40 hover:text-navy-500"><X className="w-5 h-5" /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Naam *</label>
              <input type="text" value={form.naam} onChange={(e) => setForm({ ...form, naam: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Categorie</label>
              <select value={form.categorie} onChange={(e) => setForm({ ...form, categorie: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["Culinair","Actief","Creatief","Buiten","Thuis","Entertainment","Cultuur","Avontuur"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-navy-500 mb-1">Beschrijving *</label>
              <textarea value={form.beschrijving} onChange={(e) => setForm({ ...form, beschrijving: e.target.value })}
                rows={2} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Budget</label>
              <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["Gratis","€0-25","€25-50","€50-100","€100+"].map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Duur</label>
              <select value={form.duur} onChange={(e) => setForm({ ...form, duur: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["1-2 uur","2-3 uur","Halve dag","Hele dag"].map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Locatie</label>
              <select value={form.locatie} onChange={(e) => setForm({ ...form, locatie: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["Binnen","Buiten"].map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Tijdstip</label>
              <select value={form.tijdstip} onChange={(e) => setForm({ ...form, tijdstip: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["Overdag","Avond"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Tip</label>
              <input type="text" value={form.tip} onChange={(e) => setForm({ ...form, tip: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Shop link (optioneel)</label>
              <input type="text" value={form.shop_link} onChange={(e) => setForm({ ...form, shop_link: e.target.value })}
                placeholder="/shop" className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Sfeer</label>
              <div className="flex flex-wrap gap-2">
                {sfeerOpties.map((s) => (
                  <button key={s} type="button" onClick={() => setForm({ ...form, sfeer: toggleArray(form.sfeer, s) })}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      form.sfeer.includes(s) ? "bg-coral-500 text-white" : "bg-gray-100 text-navy-500/60 hover:bg-coral-50"
                    }`}>{s}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Seizoen</label>
              <div className="flex flex-wrap gap-2">
                {seizoenOpties.map((s) => (
                  <button key={s} type="button" onClick={() => setForm({ ...form, seizoen: toggleArray(form.seizoen, s) })}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      form.seizoen.includes(s) ? "bg-goud-500 text-white" : "bg-gray-100 text-navy-500/60 hover:bg-goud-50"
                    }`}>{s}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Steden</label>
              <div className="flex flex-wrap gap-2">
                {steden.map((s) => (
                  <button key={s.id} type="button" onClick={() => setForm({ ...form, steden: toggleArray(form.steden, s.naam) })}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      form.steden.includes(s.naam) ? "bg-navy-400 text-white" : "bg-gray-100 text-navy-500/60 hover:bg-navy-50"
                    }`}>{s.emoji} {s.naam}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button onClick={resetForm} className="px-4 py-2 rounded-lg text-navy-500/60 hover:text-navy-500 transition-colors">Annuleren</button>
            <button onClick={opslaan} disabled={!form.naam || !form.beschrijving}
              className="bg-coral-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-coral-600 transition-colors disabled:opacity-50 flex items-center gap-2">
              <Save className="w-4 h-4" /> {editId ? "Opslaan" : "Toevoegen"}
            </button>
          </div>
        </div>
      )}

      {/* Zoek + filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500/30" />
          <input type="text" value={zoek} onChange={(e) => setZoek(e.target.value)}
            placeholder="Zoek op naam..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categorieën.map((cat) => (
            <button key={cat} onClick={() => setFilterCat(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                filterCat === cat ? "bg-coral-500 text-white" : "bg-white text-navy-500/60 hover:bg-coral-50"
              }`}>{cat}</button>
          ))}
        </div>
      </div>

      {/* Ideeën lijst */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {gefilterd.map((idee) => (
          <div key={idee.id} className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-navy-500">{idee.naam}</span>
                <span className="text-xs bg-gray-100 text-navy-500/60 px-2 py-0.5 rounded-full">{idee.categorie}</span>
                <span className="text-xs bg-gray-100 text-navy-500/60 px-2 py-0.5 rounded-full">{idee.abc_letter}</span>
              </div>
              <p className="text-xs text-navy-500/50 truncate max-w-md">{idee.beschrijving}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => toggleActief(idee.id, idee.actief)}
                className={`p-1 rounded-lg transition-colors ${idee.actief ? "text-green-500 hover:bg-green-50" : "text-red-400 hover:bg-red-50"}`}>
                {idee.actief ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button onClick={() => startEdit(idee)} className="p-1 rounded-lg text-navy-500/40 hover:text-coral-500 hover:bg-coral-50 transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => verwijder(idee.id)} className="p-1 rounded-lg text-navy-500/40 hover:text-red-500 hover:bg-red-50 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// PRODUCTEN TAB
// ============================================
function ProductenTab({ producten, onRefresh }: { producten: Product[]; onRefresh: () => void }) {
  const [toonForm, setToonForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    naam: "", beschrijving: "", lange_beschrijving: "", prijs: 0, oude_prijs: "",
    categorie: "Mysterie", rating: 0, reviews: 0, badge: "", duur: "", spelers: "2 personen",
    moeilijkheid: "Gemiddeld", wat_krijg_je: [""], voor_wie: "", seizoen: "",
  });

  const resetForm = () => {
    setForm({ naam: "", beschrijving: "", lange_beschrijving: "", prijs: 0, oude_prijs: "",
      categorie: "Mysterie", rating: 0, reviews: 0, badge: "", duur: "", spelers: "2 personen",
      moeilijkheid: "Gemiddeld", wat_krijg_je: [""], voor_wie: "", seizoen: "" });
    setEditId(null);
    setToonForm(false);
  };

  const startEdit = (product: Product) => {
    setForm({
      naam: product.naam, beschrijving: product.beschrijving,
      lange_beschrijving: product.lange_beschrijving || "",
      prijs: product.prijs, oude_prijs: product.oude_prijs?.toString() || "",
      categorie: product.categorie, rating: product.rating, reviews: product.reviews,
      badge: product.badge || "", duur: product.duur || "", spelers: product.spelers,
      moeilijkheid: product.moeilijkheid, wat_krijg_je: product.wat_krijg_je.length > 0 ? product.wat_krijg_je : [""],
      voor_wie: product.voor_wie || "", seizoen: product.seizoen || "",
    });
    setEditId(product.id);
    setToonForm(true);
  };

  const opslaan = async () => {
    const data = {
      ...form,
      oude_prijs: form.oude_prijs ? parseFloat(form.oude_prijs) : null,
      badge: form.badge || null,
      seizoen: form.seizoen || null,
      wat_krijg_je: form.wat_krijg_je.filter((w) => w.trim()),
    };
    if (editId) {
      await supabase.from("producten").update(data).eq("id", editId);
    } else {
      await supabase.from("producten").insert(data);
    }
    resetForm();
    onRefresh();
  };

  const toggleActief = async (id: string, actief: boolean) => {
    await supabase.from("producten").update({ actief: !actief }).eq("id", id);
    onRefresh();
  };

  const verwijder = async (id: string) => {
    if (!confirm("Weet je zeker dat je dit product wilt verwijderen?")) return;
    await supabase.from("producten").delete().eq("id", id);
    onRefresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-500">Producten ({producten.length})</h1>
        <button onClick={() => { resetForm(); setToonForm(true); }}
          className="bg-coral-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-coral-600 transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" /> Nieuw product
        </button>
      </div>

      {toonForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-navy-500">{editId ? "Product bewerken" : "Nieuw product"}</h3>
            <button onClick={resetForm} className="text-navy-500/40 hover:text-navy-500"><X className="w-5 h-5" /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Naam *</label>
              <input type="text" value={form.naam} onChange={(e) => setForm({ ...form, naam: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Categorie</label>
              <select value={form.categorie} onChange={(e) => setForm({ ...form, categorie: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["Mysterie","Escape","Challenges","Bundel","Seizoen"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-navy-500 mb-1">Korte beschrijving *</label>
              <textarea value={form.beschrijving} onChange={(e) => setForm({ ...form, beschrijving: e.target.value })}
                 rows={2} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-navy-500 mb-1">Lange beschrijving</label>
              <textarea value={form.lange_beschrijving} onChange={(e) => setForm({ ...form, lange_beschrijving: e.target.value })}
                rows={3} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Prijs (€) *</label>
              <input type="number" step="0.01" value={form.prijs} onChange={(e) => setForm({ ...form, prijs: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Oude prijs (optioneel)</label>
              <input type="number" step="0.01" value={form.oude_prijs} onChange={(e) => setForm({ ...form, oude_prijs: e.target.value })}
                placeholder="Voor korting weergave" className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Duur</label>
              <input type="text" value={form.duur} onChange={(e) => setForm({ ...form, duur: e.target.value })}
                placeholder="bijv. 2-3 uur" className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Spelers</label>
              <input type="text" value={form.spelers} onChange={(e) => setForm({ ...form, spelers: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Moeilijkheid</label>
              <select value={form.moeilijkheid} onChange={(e) => setForm({ ...form, moeilijkheid: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["Makkelijk","Gemiddeld","Uitdagend"].map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Badge (optioneel)</label>
              <select value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                <option value="">Geen badge</option>
                {["Bestseller","Nieuw","Populair","Aanbieding"].map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Rating</label>
              <input type="number" step="0.1" min="0" max="5" value={form.rating}
                onChange={(e) => setForm({ ...form, rating: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Aantal reviews</label>
              <input type="number" value={form.reviews} onChange={(e) => setForm({ ...form, reviews: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-navy-500 mb-1">Voor wie</label>
              <input type="text" value={form.voor_wie} onChange={(e) => setForm({ ...form, voor_wie: e.target.value })}
                placeholder="bijv. Stellen die houden van spanning" className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-navy-500 mb-1">Wat krijg je?</label>
              {form.wat_krijg_je.map((item, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input type="text" value={item}
                    onChange={(e) => {
                      const nieuw = [...form.wat_krijg_je];
                      nieuw[i] = e.target.value;
                      setForm({ ...form, wat_krijg_je: nieuw });
                    }}
                    placeholder={`Item ${i + 1}`}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
                  {form.wat_krijg_je.length > 1 && (
                    <button onClick={() => setForm({ ...form, wat_krijg_je: form.wat_krijg_je.filter((_, idx) => idx !== i) })}
                      className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                  )}
                </div>
              ))}
              <button onClick={() => setForm({ ...form, wat_krijg_je: [...form.wat_krijg_je, ""] })}
                className="text-coral-500 text-sm font-medium flex items-center gap-1 mt-1">
                <Plus className="w-4 h-4" /> Item toevoegen
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button onClick={resetForm} className="px-4 py-2 rounded-lg text-navy-500/60 hover:text-navy-500 transition-colors">Annuleren</button>
            <button onClick={opslaan} disabled={!form.naam || !form.beschrijving || !form.prijs}
              className="bg-coral-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-coral-600 transition-colors disabled:opacity-50 flex items-center gap-2">
              <Save className="w-4 h-4" /> {editId ? "Opslaan" : "Toevoegen"}
            </button>
          </div>
        </div>
      )}

      {/* Producten lijst */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {producten.map((product) => (
          <div key={product.id} className={`bg-white rounded-xl p-6 shadow-sm border transition-all ${product.actief ? "border-gray-100" : "border-red-200 opacity-60"}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display font-bold text-navy-500">{product.naam}</h3>
                  {product.badge && (
                    <span className="text-xs bg-coral-50 text-coral-500 px-2 py-0.5 rounded-full font-medium">{product.badge}</span>
                  )}
                </div>
                <p className="text-xs text-navy-500/50">{product.categorie} • {product.moeilijkheid} • {product.duur}</p>
              </div>
              <div className="text-right">
                {product.oude_prijs && (
                  <span className="text-sm text-navy-500/40 line-through block">€{product.oude_prijs.toFixed(2)}</span>
                )}
                <span className="text-xl font-bold text-navy-500">€{product.prijs.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-sm text-navy-500/60 mb-4">{product.beschrijving}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 text-goud-500 fill-goud-500" />
                <span className="font-medium text-navy-500">{product.rating}</span>
                <span className="text-navy-500/40">({product.reviews})</span>
              </div>

              <div className="flex items-center gap-1">
                <button onClick={() => toggleActief(product.id, product.actief)}
                  className={`p-2 rounded-lg transition-colors ${product.actief ? "text-green-500 hover:bg-green-50" : "text-red-400 hover:bg-red-50"}`}>
                  {product.actief ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button onClick={() => startEdit(product)} className="p-2 rounded-lg text-navy-500/40 hover:text-coral-500 hover:bg-coral-50 transition-colors">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button onClick={() => verwijder(product.id)} className="p-2 rounded-lg text-navy-500/40 hover:text-red-500 hover:bg-red-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// LOCATIES TAB
// ============================================
function LocatiesTab({ locaties, steden, onRefresh }: { locaties: Locatie[]; steden: Stad[]; onRefresh: () => void }) {
  const [zoek, setZoek] = useState("");
  const [filterStad, setFilterStad] = useState("Alle");
  const [toonForm, setToonForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    naam: "",
    beschrijving: "",
    stad_id: steden[0]?.id || "",
    categorie: "Restaurant",
    adres: "",
    website: "",
    telefoon: "",
    prijs_niveau: "€€",
    rating: 0,
    tags: [""],
    affiliate_link: "",
  });

  const categorieOpties = ["Restaurant", "Activiteit", "Buiten", "Uitgaan", "Cultuur", "Sport", "Wellness"];

  const gefilterd = locaties.filter((loc) => {
    if (filterStad !== "Alle" && loc.stad_id !== filterStad) return false;
    if (zoek && !loc.naam.toLowerCase().includes(zoek.toLowerCase()) && !loc.categorie.toLowerCase().includes(zoek.toLowerCase())) return false;
    return true;
  });

  const resetForm = () => {
    setForm({
      naam: "", beschrijving: "", stad_id: steden[0]?.id || "", categorie: "Restaurant",
      adres: "", website: "", telefoon: "", prijs_niveau: "€€", rating: 0, tags: [""], affiliate_link: "",
    });
    setEditId(null);
    setToonForm(false);
  };

  const startEdit = (loc: Locatie) => {
    setForm({
      naam: loc.naam,
      beschrijving: loc.beschrijving || "",
      stad_id: loc.stad_id,
      categorie: loc.categorie,
      adres: loc.adres || "",
      website: loc.website || "",
      telefoon: loc.telefoon || "",
      prijs_niveau: loc.prijs_niveau || "€€",
      rating: loc.rating || 0,
      tags: loc.tags && loc.tags.length > 0 ? loc.tags : [""],
      affiliate_link: loc.affiliate_link || "",
    });
    setEditId(loc.id);
    setToonForm(true);
  };

  const opslaan = async () => {
    const data = {
      ...form,
      website: form.website || null,
      telefoon: form.telefoon || null,
      affiliate_link: form.affiliate_link || null,
      tags: form.tags.filter((t) => t.trim()),
    };
    if (editId) {
      await supabase.from("locaties").update(data).eq("id", editId);
    } else {
      await supabase.from("locaties").insert(data);
    }
    resetForm();
    onRefresh();
  };

  const toggleActief = async (id: string, actief: boolean) => {
    await supabase.from("locaties").update({ actief: !actief }).eq("id", id);
    onRefresh();
  };

  const verwijder = async (id: string) => {
    if (!confirm("Weet je zeker dat je deze locatie wilt verwijderen?")) return;
    await supabase.from("locaties").delete().eq("id", id);
    onRefresh();
  };

  const getStadNaam = (stadId: string) => {
    return steden.find((s) => s.id === stadId)?.naam || "Onbekend";
  };

  const getStadEmoji = (stadId: string) => {
    return steden.find((s) => s.id === stadId)?.emoji || "📍";
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-500">Locaties ({locaties.length})</h1>
        <button onClick={() => { resetForm(); setToonForm(true); }}
          className="bg-coral-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-coral-600 transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" /> Nieuwe locatie
        </button>
      </div>

      {/* Formulier */}
      {toonForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-navy-500">{editId ? "Locatie bewerken" : "Nieuwe locatie"}</h3>
            <button onClick={resetForm} className="text-navy-500/40 hover:text-navy-500"><X className="w-5 h-5" /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Naam *</label>
              <input type="text" value={form.naam} onChange={(e) => setForm({ ...form, naam: e.target.value })}
                placeholder="bijv. Restaurant De Meesterproef"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Stad *</label>
              <select value={form.stad_id} onChange={(e) => setForm({ ...form, stad_id: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {steden.map((s) => (
                  <option key={s.id} value={s.id}>{s.emoji} {s.naam}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Categorie</label>
              <select value={form.categorie} onChange={(e) => setForm({ ...form, categorie: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {categorieOpties.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Prijs niveau</label>
              <select value={form.prijs_niveau} onChange={(e) => setForm({ ...form, prijs_niveau: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm">
                {["€", "€€", "€€€", "€€€€"].map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-navy-500 mb-1">Beschrijving</label>
              <textarea value={form.beschrijving} onChange={(e) => setForm({ ...form, beschrijving: e.target.value })}
                rows={2} placeholder="Korte beschrijving van de locatie..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Adres</label>
              <input type="text" value={form.adres} onChange={(e) => setForm({ ...form, adres: e.target.value })}
                placeholder="Straat 123, Stad"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Telefoon</label>
              <input type="text" value={form.telefoon} onChange={(e) => setForm({ ...form, telefoon: e.target.value })}
                placeholder="024-1234567"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Website</label>
              <input type="text" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Affiliate link (optioneel)</label>
              <input type="text" value={form.affiliate_link} onChange={(e) => setForm({ ...form, affiliate_link: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Rating (0-5)</label>
              <input type="number" step="0.1" min="0" max="5" value={form.rating}
                onChange={(e) => setForm({ ...form, rating: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-navy-500 mb-1">Tags</label>
              {form.tags.map((tag, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input type="text" value={tag}
                    onChange={(e) => {
                      const nieuw = [...form.tags];
                      nieuw[i] = e.target.value;
                      setForm({ ...form, tags: nieuw });
                    }}
                    placeholder={`Tag ${i + 1} (bijv. romantisch, terras)`}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
                  {form.tags.length > 1 && (
                    <button onClick={() => setForm({ ...form, tags: form.tags.filter((_, idx) => idx !== i) })}
                      className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                  )}
                </div>
              ))}
              <button onClick={() => setForm({ ...form, tags: [...form.tags, ""] })}
                className="text-coral-500 text-sm font-medium flex items-center gap-1 mt-1">
                <Plus className="w-4 h-4" /> Tag toevoegen
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button onClick={resetForm} className="px-4 py-2 rounded-lg text-navy-500/60 hover:text-navy-500 transition-colors">Annuleren</button>
            <button onClick={opslaan} disabled={!form.naam || !form.stad_id}
              className="bg-coral-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-coral-600 transition-colors disabled:opacity-50 flex items-center gap-2">
              <Save className="w-4 h-4" /> {editId ? "Opslaan" : "Toevoegen"}
            </button>
          </div>
        </div>
      )}

      {/* Zoek + filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500/30" />
          <input type="text" value={zoek} onChange={(e) => setZoek(e.target.value)}
            placeholder="Zoek op naam of categorie..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setFilterStad("Alle")}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              filterStad === "Alle" ? "bg-coral-500 text-white" : "bg-white text-navy-500/60 hover:bg-coral-50"
            }`}>Alle steden</button>
          {steden.map((stad) => (
            <button key={stad.id} onClick={() => setFilterStad(stad.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                filterStad === stad.id ? "bg-coral-500 text-white" : "bg-white text-navy-500/60 hover:bg-coral-50"
              }`}>{stad.emoji} {stad.naam}</button>
          ))}
        </div>
      </div>

      {/* Locaties lijst */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gefilterd.map((loc) => (
          <div key={loc.id} className={`bg-white rounded-xl p-6 shadow-sm border transition-all ${loc.actief ? "border-gray-100" : "border-red-200 opacity-60"}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display font-bold text-navy-500">{loc.naam}</h3>
                </div>
                <p className="text-xs text-navy-500/50">
                  {getStadEmoji(loc.stad_id)} {getStadNaam(loc.stad_id)} · {loc.categorie} · {loc.prijs_niveau}
                </p>
              </div>
              {loc.rating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-goud-500 fill-goud-500" />
                  <span className="text-sm font-bold text-navy-500">{loc.rating}</span>
                </div>
              )}
            </div>

            {loc.beschrijving && (
              <p className="text-sm text-navy-500/60 mb-3">{loc.beschrijving}</p>
            )}

            {loc.adres && (
              <p className="text-xs text-navy-500/40 mb-2 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {loc.adres}
              </p>
            )}

            {loc.tags && loc.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {loc.tags.map((tag) => (
                  <span key={tag} className="bg-navy-50 text-navy-400 px-2 py-0.5 rounded-full text-xs">{tag}</span>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-navy-500/40">
                {loc.website && <span>🌐 Website</span>}
                {loc.affiliate_link && <span className="text-coral-500 font-medium">💰 Affiliate</span>}
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => toggleActief(loc.id, loc.actief)}
                  className={`p-2 rounded-lg transition-colors ${loc.actief ? "text-green-500 hover:bg-green-50" : "text-red-400 hover:bg-red-50"}`}>
                  {loc.actief ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button onClick={() => startEdit(loc)}
                  className="p-2 rounded-lg text-navy-500/40 hover:text-coral-500 hover:bg-coral-50 transition-colors">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button onClick={() => verwijder(loc.id)}
                  className="p-2 rounded-lg text-navy-500/40 hover:text-red-500 hover:bg-red-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {gefilterd.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-12 h-12 text-navy-500/20 mx-auto mb-4" />
          <h3 className="text-xl font-display font-bold text-navy-500 mb-2">Geen locaties gevonden</h3>
          <p className="text-navy-500/60">Voeg een nieuwe locatie toe of pas je filters aan.</p>
        </div>
      )}
    </div>
  );
}

