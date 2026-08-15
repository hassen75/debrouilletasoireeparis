// Design: Cabinet de nuit — éditorial parisien, fond bleu-encre, cuivre champagne, hiérarchie asymétrique et interactions brèves.
import { FormEvent, useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Compass, Crown, FileText, Flame, Heart, MapPin, MessageCircle, Plus, Send, Sparkles, Users, X } from "lucide-react";

const imageUrls = {
  hero: "/manus-storage/dts-hero_c03f0d8e.jpg",
  gallery: "/manus-storage/dts-gallery_1c75af74.jpg",
  fashion: "/manus-storage/dts-fashion_1bdf4637.jpg",
  rooftop: "/manus-storage/dts-rooftop_3c1052d6.jpg",
  mark: "/manus-storage/dts-monogram_695a0753.png",
};

type Level = "Entrée libre" | "Sur liste" | "Select";
type Plan = {
  id: number;
  title: string;
  venue: string;
  address: string;
  date: string;
  time: string;
  level: Level;
  tags: string[];
  image: string;
  chance?: number;
  note: string;
  invite?: { companion: string; guests: string; queue: string };
  comments: { author: string; text: string; time: string; confirmed?: boolean }[];
};

const initialPlans: Plan[] = [
  {
    id: 1,
    title: "Vernissage — la nuit en mouvement",
    venue: "Galerie Perrotin",
    address: "76 rue de Turenne, 75003 Paris",
    date: "Jeudi 12 septembre",
    time: "18h30 — 21h",
    level: "Entrée libre",
    tags: ["vernissage", "marais"],
    image: imageUrls.gallery,
    note: "Entrée libre, viens simplement avec une tenue qui ne demande pas d’explication. Le meilleur moment : les 45 premières minutes.",
    comments: [{ author: "Camille R.", text: "Confirmé hier, l’accueil était fluide jusqu’à 20h15.", time: "il y a 18 min", confirmed: true }],
  },
  {
    id: 2,
    title: "Rooftop discret — dernière liste",
    venue: "Maison de l’Amérique Latine",
    address: "217 boulevard Saint-Germain, 75007 Paris",
    date: "Vendredi 13 septembre",
    time: "20h — 01h",
    level: "Sur liste",
    tags: ["guest list", "rooftop"],
    image: imageUrls.rooftop,
    note: "Inscription via le formulaire de la soirée avant jeudi 18h. Dans le doute, inscris ton +1 : les listes sont rarement figées.",
    invite: { companion: "Non, l’inscription suffit", guests: "1 personne par inscription", queue: "Oui — 15 à 25 min après 22h" },
    comments: [{ author: "Nina L.", text: "La liste fermait bien à 18h, mais pas de file à 20h30.", time: "il y a 1 h", confirmed: true }],
  },
  {
    id: 3,
    title: "Fashion Week — angle porte latérale",
    venue: "Palais de Tokyo",
    address: "13 avenue du Président Wilson, 75016 Paris",
    date: "Samedi 14 septembre",
    time: "21h30 — 03h",
    level: "Select",
    tags: ["fashion week", "soirée privée"],
    image: imageUrls.fashion,
    chance: 34,
    note: "Le staff filtre la porte principale, mais l’accès presse côté galerie reste plus souple avant 22h. Demande le nom du showroom, pas celui de la soirée.",
    invite: { companion: "Recommandé : une personne déjà sur liste", guests: "Invitation valable pour 2 personnes", queue: "Oui — 30 à 45 min à la porte principale" },
    comments: [{ author: "Louis B.", text: "Astuce encore valable samedi dernier : arriver seul aide vraiment.", time: "il y a 2 h", confirmed: true }],
  },
];

const levelMeta: Record<Level, { eyebrow: string; description: string; color: string }> = {
  "Entrée libre": { eyebrow: "01 / sans friction", description: "Tu peux tenter sans invitation.", color: "free" },
  "Sur liste": { eyebrow: "02 / à anticiper", description: "Inscription ou contact avant la date limite.", color: "list" },
  Select: { eyebrow: "03 / à débrouiller", description: "Le bon angle compte plus que le badge.", color: "select" },
};

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" }).replace(".", "");
}

function PlanCard({ plan, onComment }: { plan: Plan; onComment: (id: number, text: string) => void }) {
  const [comment, setComment] = useState("");
  const meta = levelMeta[plan.level];
  const submitComment = (event: FormEvent) => {
    event.preventDefault();
    if (!comment.trim()) return;
    onComment(plan.id, comment.trim());
    setComment("");
  };

  return (
    <article className="plan-card" data-level={meta.color}>
      <div className="plan-image-wrap">
        <img className="plan-image" src={plan.image} alt={`Ambiance de ${plan.venue}`} />
        <div className="image-shade" />
        <div className="plan-number">{String(plan.id).padStart(2, "0")}</div>
        <div className="plan-level-pill"><span className="status-dot" />{plan.level}</div>
      </div>
      <div className="plan-content">
        <div className="plan-topline"><span>{meta.eyebrow}</span><span className="live-mark"><Sparkles size={12} /> vu récemment</span></div>
        <h3>{plan.title}</h3>
        <p className="venue-line"><Compass size={15} /> {plan.venue}</p>
        <div className="plan-facts">
          <span><MapPin size={14} /> {plan.address}</span>
          <span><CalendarDays size={14} /> {plan.date}</span>
          <span><Clock3 size={14} /> {plan.time}</span>
        </div>
        <div className="tag-row">{plan.tags.map(tag => <span className="tag" key={tag}>#{tag}</span>)}</div>
        {plan.chance !== undefined && (
          <div className="chance-box"><div><span className="chance-label">CHANCE SANS INVITATION</span><strong>{plan.chance}%</strong></div><div className="chance-bar"><span style={{ width: `${plan.chance}%` }} /></div></div>
        )}
        <p className="plan-note"><span>À retenir</span>{plan.note}</p>
        {plan.invite && (
          <div className="access-grid">
            <div><Users size={15} /><span>Accompagné ?<b>{plan.invite.companion}</b></span></div>
            <div><FileText size={15} /><span>Invitation<b>{plan.invite.guests}</b></span></div>
            <div><Clock3 size={15} /><span>File d’attente<b>{plan.invite.queue}</b></span></div>
          </div>
        )}
        <div className="comments-section">
          <div className="comments-head"><span><MessageCircle size={15} /> confirmations de la communauté</span><span>{plan.comments.length}</span></div>
          <div className="comment-list">{plan.comments.map((item, index) => <div className="comment" key={`${item.author}-${index}`}><div className="avatar">{item.author.charAt(0)}</div><div><p><b>{item.author}</b> <small>{item.time}</small></p><span>{item.text}</span>{item.confirmed && <em><Check size={11} /> valable</em>}</div></div>)}</div>
          <form className="comment-form" onSubmit={submitComment}><input aria-label="Ajouter une confirmation" value={comment} onChange={event => setComment(event.target.value)} placeholder="Tu y étais ? Confirme ou nuance…" /><button aria-label="Publier le commentaire" type="submit"><Send size={15} /></button></form>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [plans, setPlans] = useState(initialPlans);
  const [activeLevel, setActiveLevel] = useState<"Tous" | Level>("Tous");
  const [showForm, setShowForm] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [form, setForm] = useState({ title: "", venue: "", address: "", date: "", time: "", level: "Entrée libre" as Level, tags: "", note: "", chance: "" });
  const filteredPlans = useMemo(() => activeLevel === "Tous" ? plans : plans.filter(plan => plan.level === activeLevel), [activeLevel, plans]);

  const updateComment = (id: number, text: string) => setPlans(current => current.map(plan => plan.id === id ? { ...plan, comments: [...plan.comments, { author: "Toi", text, time: "à l’instant", confirmed: true }] } : plan));
  const submitPlan = (event: FormEvent) => {
    event.preventDefault();
    if (!form.title || !form.venue || !form.address || !form.date || !form.time || !form.note) return;
    const plan: Plan = { id: plans.length + 1, title: form.title, venue: form.venue, address: form.address, date: new Date(form.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }), time: form.time, level: form.level, tags: form.tags.split(",").map(item => item.trim()).filter(Boolean), image: form.level === "Select" ? imageUrls.fashion : form.level === "Sur liste" ? imageUrls.rooftop : imageUrls.gallery, note: form.note, chance: form.level === "Select" && form.chance ? Number(form.chance) : undefined, comments: [] };
    setPlans(current => [plan, ...current]);
    setForm({ title: "", venue: "", address: "", date: "", time: "", level: "Entrée libre", tags: "", note: "", chance: "" });
    setShowForm(false); setShowToast(true); window.setTimeout(() => setShowToast(false), 3200);
    window.setTimeout(() => document.getElementById("fil")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#top"><img src={imageUrls.mark} alt="" /><span><b>Débrouille</b><small>TA SOIRÉE À PARIS</small></span></a><nav><a href="#fil">Le fil</a><a href="#methode">La méthode</a><button className="header-cta" onClick={() => setShowForm(true)}><Plus size={15} /> publier un plan</button></nav><button className="mobile-publish" onClick={() => setShowForm(true)}><Plus size={18} /></button></header>
    <main id="top">
      <section className="hero-section"><div className="hero-image" /><div className="hero-overlay" /><div className="container hero-grid"><div className="hero-copy"><p className="kicker"><span /> le carnet des sorties parisiennes</p><h1>Le bon angle.<br /><i>Pas le bon badge.</i></h1><p className="hero-intro">Les soirées qui valent le détour, les portes qui s’ouvrent et les astuces qui font la différence. Une communauté de terrain, pour Paris après 19 h.</p><div className="hero-actions"><button className="primary-cta" onClick={() => document.getElementById("fil")?.scrollIntoView({ behavior: "smooth" })}>Explorer les plans <ArrowRight size={17} /></button><button className="text-cta" onClick={() => setShowForm(true)}>Partager une trouvaille <Plus size={16} /></button></div></div><div className="hero-aside"><div className="aside-card"><span className="aside-label">ce soir, dans le carnet</span><strong>03</strong><span>plans vérifiés<br />à Paris</span><div className="mini-line" /></div><div className="aside-note">« Les meilleures entrées<br />se jouent souvent<br />avant la porte. »</div></div></div><div className="hero-bottom container"><span><span className="pulse" /> mis à jour chaque semaine</span><span>Paris · 75</span></div></section>
      <section className="manifesto" id="methode"><div className="container manifesto-grid"><div className="section-label"><span>01</span><span>Notre façon de faire</span></div><div><h2>Pas de promesses en l’air.<br /><em>Des infos qui servent.</em></h2><p>Chaque plan est classé par niveau d’accès et annoté par celles et ceux qui l’ont réellement tenté. Adresse, timing, file, accompagnement : on met les détails utiles au bon endroit.</p></div><div className="manifesto-stats"><span><b>128</b><small>plans partagés</small></span><span><b>75</b><small>Paris, intra-muros</small></span><span><b>24h</b><small>pour confirmer</small></span></div></div></section>
      <section className="feed-section" id="fil"><div className="container"><div className="feed-header"><div><p className="kicker"><span /> le fil en ce moment</p><h2>Où sortir,<br /><i>sans se tromper de porte.</i></h2></div><div className="feed-meta"><span><Flame size={16} /> 3 plans actifs</span><button onClick={() => setShowForm(true)}><Plus size={15} /> publier un bon plan</button></div></div><div className="filter-row"><span className="filter-label">filtrer par accès</span>{(["Tous", "Entrée libre", "Sur liste", "Select"] as const).map(level => <button key={level} className={activeLevel === level ? "active" : ""} onClick={() => setActiveLevel(level)}>{level === "Tous" ? "Tous les plans" : level}<span>{level === "Tous" ? plans.length : plans.filter(plan => plan.level === level).length}</span></button>)}</div><div className="level-intro"><div className="level-line" /><p><b>{activeLevel === "Tous" ? "Les trois niveaux de débrouille" : levelMeta[activeLevel].eyebrow}</b> {activeLevel === "Tous" ? "— du vernissage sans invitation à la soirée qui se gagne à l’instinct." : `— ${levelMeta[activeLevel].description}`}</p></div><div className="plans-list">{filteredPlans.map(plan => <PlanCard key={plan.id} plan={plan} onComment={updateComment} />)}</div></div></section>
      <section className="subscribe-section"><div className="container subscribe-grid"><div><p className="kicker"><span /> le club, bientôt</p><h2>Les bons plans<br /><i>avant tout le monde.</i></h2></div><div><p>Un accès aux adresses les plus discrètes, aux rappels de dernière minute et à la sélection du week-end — sans bruit, sans spam.</p><button className="subscribe-cta" onClick={() => { setShowToast(true); window.setTimeout(() => setShowToast(false), 3000); }}>S’abonner — 10€/mois <ArrowRight size={16} /></button><small className="fine-print">Bouton de démonstration · aucun paiement n’est déclenché</small></div></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-brand"><img src={imageUrls.mark} alt="" /><span><b>Débrouille Ta Soirée</b><small>Paris, côté coulisses.</small></span></div><p>Une plateforme communautaire indépendante pour mieux sortir.</p><span className="footer-copy">© 2024 · Paris 75</span></div></footer>
    {showForm && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setShowForm(false); }}><div className="publish-modal"><div className="modal-head"><div><span className="kicker"><span /> contribution</span><h2>Partager un bon plan</h2></div><button onClick={() => setShowForm(false)} aria-label="Fermer"><X size={20} /></button></div><form onSubmit={submitPlan}><label>Titre du plan<input required value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="Ex. Vernissage à ne pas rater" /></label><div className="form-two"><label>Lieu<input required value={form.venue} onChange={event => setForm({ ...form, venue: event.target.value })} placeholder="Nom du lieu" /></label><label>Date<input required type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} /></label></div><label>Adresse<input required value={form.address} onChange={event => setForm({ ...form, address: event.target.value })} placeholder="Numéro, rue, arrondissement" /></label><div className="form-two"><label>Horaires<input required value={form.time} onChange={event => setForm({ ...form, time: event.target.value })} placeholder="20h — 02h" /></label><label>Niveau d’accès<select value={form.level} onChange={event => setForm({ ...form, level: event.target.value as Level })}><option>Entrée libre</option><option>Sur liste</option><option>Select</option></select></label></div>{form.level === "Select" && <label>Chance sans invitation (%)<input type="number" min="0" max="100" value={form.chance} onChange={event => setForm({ ...form, chance: event.target.value })} placeholder="25" /></label>}<label>Tags <small>(séparés par des virgules)</small><input value={form.tags} onChange={event => setForm({ ...form, tags: event.target.value })} placeholder="vernissage, marais" /></label><label>Le détail qui change tout<textarea required value={form.note} onChange={event => setForm({ ...form, note: event.target.value })} placeholder="Timing, porte à tenter, personne à contacter…" rows={4} /></label><button className="primary-cta form-submit" type="submit">Publier dans le fil <Send size={16} /></button></form></div></div>}
    {showToast && <div className="toast"><Check size={16} /><span>Ton info est dans le carnet.</span></div>}
  </div>;
}
