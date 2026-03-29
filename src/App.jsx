import { useState, useEffect, useRef } from "react";

/* ─────────────────────────── MOCK DATA ─────────────────────────── */
const JOBS = [
  { id:1, title:"Développeur React.js", company:"TechStart DZ", cat:"Développement", salary:"5 000", type:"CDI", remote:true, rating:4.8, reviews:24, badge:"🔥 Populaire", color:"#00d4aa" },
  { id:2, title:"Rédacteur de contenu", company:"MediaAlgeria", cat:"Rédaction", salary:"2 500", type:"Freelance", remote:true, rating:4.6, reviews:18, badge:"⚡ Urgent", color:"#ff6b35" },
  { id:3, title:"Designer UI/UX", company:"Créatif Studio", cat:"Design", salary:"4 000", type:"CDD", remote:true, rating:4.9, reviews:31, badge:"✨ Premium", color:"#a855f7" },
  { id:4, title:"Data Analyst", company:"AnalyticsPlus", cat:"Data / IA", salary:"6 000", type:"CDI", remote:true, rating:4.7, reviews:12, badge:"💼 Stable", color:"#3b82f6" },
  { id:5, title:"Support client bilingue", company:"CallCenter Pro", cat:"Support", salary:"1 800", type:"Temps partiel", remote:true, rating:4.3, reviews:45, badge:"", color:"#10b981" },
  { id:6, title:"Monteur vidéo / Motion", company:"ContentFactory", cat:"Vidéo", salary:"3 500", type:"Freelance", remote:true, rating:4.5, reviews:9, badge:"🎬 Créatif", color:"#f59e0b" },
];

const CATS = [
  { name:"Développement", icon:"💻", count:342, color:"#00d4aa" },
  { name:"Rédaction", icon:"✍️", count:210, color:"#ff6b35" },
  { name:"Design", icon:"🎨", count:187, color:"#a855f7" },
  { name:"Data / IA", icon:"📊", count:156, color:"#3b82f6" },
  { name:"Support", icon:"📞", count:98, color:"#10b981" },
  { name:"Vidéo / Photo", icon:"🎬", count:74, color:"#f59e0b" },
  { name:"Marketing", icon:"📢", count:63, color:"#ec4899" },
  { name:"Traduction", icon:"🌐", count:41, color:"#06b6d4" },
];

const FORUMS = [
  { id:1, author:"Mehdi K.", avatar:"M", title:"Comment négocier ses tarifs en freelance ?", cat:"Conseils", views:312, replies:24, time:"2j", hot:true },
  { id:2, author:"Amel T.", avatar:"A", title:"Meilleurs outils pour travailler à distance", cat:"Outils", views:198, replies:11, time:"5j", hot:false },
  { id:3, author:"Rachid B.", avatar:"R", title:"Contrats freelance : protégez-vous juridiquement", cat:"Juridique", views:445, replies:33, time:"1sem", hot:true },
  { id:4, author:"Sara L.", avatar:"S", title:"Gérer sa solitude quand on travaille seul", cat:"Bien-être", views:289, replies:19, time:"3j", hot:false },
  { id:5, author:"Yacine D.", avatar:"Y", title:"Comment trouver ses premiers clients ?", cat:"Conseils", views:520, replies:42, time:"1j", hot:true },
];

const REVIEWS = [
  { author:"Amira B.", avatar:"A", job:"Développeuse React", rating:5, text:"Plateforme exceptionnelle ! J'ai trouvé 3 missions en moins d'un mois. Interface claire et recruteurs sérieux.", date:"Il y a 2 jours" },
  { author:"Karim M.", avatar:"K", job:"Designer UI", rating:5, text:"Le meilleur site pour freelances en Algérie. Les offres sont vérifiées et bien rémunérées.", date:"Il y a 5 jours" },
  { author:"Nadia R.", avatar:"N", job:"Rédactrice", rating:4, text:"Très bon service. J'aurais aimé plus de filtres de recherche mais globalement c'est excellent.", date:"Il y a 1 semaine" },
  { author:"Omar S.", avatar:"O", job:"Data Analyst", rating:5, text:"WorkHome m'a permis de doubler mes revenus en travaillant depuis chez moi. Merci !", date:"Il y a 2 semaines" },
];

const BLOG = [
  { id:1, title:"10 astuces pour booster votre productivité à domicile", cat:"Guide", read:"5 min", img:"💡", featured:true },
  { id:2, title:"Comment fixer vos tarifs freelance en 2025", cat:"Conseils", read:"4 min", img:"💰", featured:false },
  { id:3, title:"Les outils indispensables du télétravailleur", cat:"Outils", read:"6 min", img:"🛠️", featured:false },
  { id:4, title:"Témoignage : de salarié à freelance en 6 mois", cat:"Témoignage", read:"8 min", img:"🚀", featured:false },
];

const WILAYAS = [
  { id:1, name:"Alger",      lat:36.75, lng:3.06,   freelances:342, jobs:128, color:"#00d4aa" },
  { id:2, name:"Oran",       lat:35.70, lng:-0.63,  freelances:198, jobs:87,  color:"#ff6b35" },
  { id:3, name:"Constantine",lat:36.37, lng:6.61,   freelances:145, jobs:63,  color:"#a855f7" },
  { id:4, name:"Annaba",     lat:36.90, lng:7.77,   freelances:92,  jobs:41,  color:"#3b82f6" },
  { id:5, name:"Tlemcen",    lat:34.88, lng:-1.32,  freelances:78,  jobs:35,  color:"#f59e0b" },
  { id:6, name:"Sétif",      lat:36.19, lng:5.41,   freelances:110, jobs:52,  color:"#10b981" },
  { id:7, name:"Béjaïa",     lat:36.75, lng:5.06,   freelances:89,  jobs:38,  color:"#ec4899" },
  { id:8, name:"Blida",      lat:36.47, lng:2.83,   freelances:67,  jobs:29,  color:"#06b6d4" },
  { id:9, name:"Tizi Ouzou", lat:36.72, lng:4.05,   freelances:95,  jobs:44,  color:"#f59e0b" },
  { id:10,name:"Batna",      lat:35.56, lng:6.17,   freelances:72,  jobs:31,  color:"#00d4aa" },
];

const HISTORY_DATA = [
  { id:1,  type:"candidature", icon:"📨", title:"Candidature envoyée",    detail:"Développeur React.js — TechStart DZ",          date:"Aujourd'hui, 10:32", status:"en attente", color:"#f59e0b" },
  { id:2,  type:"message",     icon:"💬", title:"Nouveau message reçu",   detail:"TechStart DZ : Bonjour, votre profil nous intéresse...", date:"Aujourd'hui, 09:15", status:"non lu",    color:"#3b82f6" },
  { id:3,  type:"avis",        icon:"⭐", title:"Avis publié",             detail:"Vous avez noté WorkHome — 5 étoiles",           date:"Hier, 14:20",        status:"publié",     color:"#f59e0b" },
  { id:4,  type:"candidature", icon:"✅", title:"Candidature acceptée",   detail:"Designer UI/UX — Créatif Studio",               date:"Hier, 11:05",        status:"accepté",    color:"#00d4aa" },
  { id:5,  type:"paiement",    icon:"💰", title:"Paiement reçu",          detail:"Mission Créatif Studio — 12 000 DA",            date:"Il y a 2 jours",     status:"reçu",       color:"#00d4aa" },
  { id:6,  type:"profil",      icon:"✏️", title:"Profil mis à jour",      detail:"Ajout compétence : Figma, Tailwind CSS",        date:"Il y a 3 jours",     status:"fait",       color:"#a855f7" },
  { id:7,  type:"forum",       icon:"🗨️", title:"Réponse dans le forum",  detail:"Comment négocier ses tarifs ?",                 date:"Il y a 4 jours",     status:"publié",     color:"#a855f7" },
  { id:8,  type:"candidature", icon:"❌", title:"Candidature refusée",    detail:"Data Analyst — AnalyticsPlus",                  date:"Il y a 5 jours",     status:"refusé",     color:"#ff4d4d" },
  { id:9,  type:"paiement",    icon:"💰", title:"Paiement reçu",          detail:"Mission MediaAlgeria — 7 500 DA",               date:"Il y a 1 semaine",   status:"reçu",       color:"#00d4aa" },
  { id:10, type:"inscription",  icon:"🎉", title:"Compte créé",           detail:"Bienvenue sur WorkHome !",                      date:"Il y a 2 semaines",  status:"fait",       color:"#ff6b35" },
];

const CHAT_INIT = [
  { from:"bot", text:"Bonjour ! 👋 Je suis WorkBot, votre assistant. Comment puis-je vous aider ?" },
];

const QUICK_REPLIES = ["Offres populaires", "Conseils débutants", "Comment postuler ?", "Tarifs moyens"];

/* ─────────────────────────── STYLES ─────────────────────────── */
const G = {
  bg:"#F6F6F6", bg2:"#EEEEEE", bg3:"#E4E4F0", card:"#FFFFFF",
  border:"rgba(47,47,47,0.09)", border2:"rgba(47,47,47,0.15)",
  acc:"#6A69E0", acc2:"#4F4EC8", acc3:"#9190E8",
  text:"#2F2F2F", muted:"#9898A8", light:"#555566",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  body{background:#F6F6F6;color:#2F2F2F;font-family:'DM Sans',sans-serif;min-height:100vh;}
  ::-webkit-scrollbar{width:4px;height:4px;}
  ::-webkit-scrollbar-track{background:#EEEEEE;}
  ::-webkit-scrollbar-thumb{background:#6A69E0;border-radius:2px;}
  input,textarea{outline:none;font-family:'DM Sans',sans-serif;}
  button{cursor:pointer;font-family:'DM Sans',sans-serif;}
  a{text-decoration:none;color:inherit;}
`;

/* ─────────────────────────── COMPONENTS ─────────────────────────── */

function Avatar({ letter, size=36, color="#6A69E0" }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%", background:`${color}22`,
      border:`1.5px solid ${color}55`, display:"flex", alignItems:"center",
      justifyContent:"center", fontSize:size*0.38, fontWeight:700, color, flexShrink:0
    }}>{letter}</div>
  );
}

function Badge({ text, color="#00d4aa" }) {
  if (!text) return null;
  return (
    <span style={{
      background:`${color}18`, border:`1px solid ${color}44`, color,
      fontSize:10, fontWeight:600, padding:"2px 8px", borderRadius:20
    }}>{text}</span>
  );
}

function Stars({ n=5, size=13 }) {
  return (
    <span style={{color:"#f59e0b", fontSize:size}}>
      {"★".repeat(Math.floor(n))}{"☆".repeat(5-Math.floor(n))}
    </span>
  );
}

function Btn({ children, variant="primary", onClick, style={}, small=false }) {
  const s = {
    primary:{ background:`linear-gradient(135deg, ${G.acc}, ${G.acc2})`, color:"#fff", fontWeight:700 },
    secondary:{ background:"#F0F0F8", border:`1px solid ${G.border2}`, color:G.light },
    ghost:{ background:"transparent", border:"1px solid rgba(47,47,47,0.15)", color:G.muted },
    danger:{ background:"#ff4d4d18", border:"1px solid #ff4d4d44", color:"#ff6b6b" },
    success:{ background:"#00d4aa18", border:"1px solid #00d4aa44", color:G.acc },
    accent2:{ background:`linear-gradient(135deg, #e05a9a, #c0408a)`, color:"#fff", fontWeight:700 },
  }[variant] || {};
  return (
    <button onClick={onClick} style={{
      padding: small ? "6px 14px" : "10px 22px",
      borderRadius:10, fontSize: small ? 11 : 13,
      border:"none", transition:"all .2s", ...s, ...style
    }}>{children}</button>
  );
}

function Card({ children, style={}, glow="" }) {
  return (
    <div style={{
      background:"#FFFFFF", border:"1px solid rgba(47,47,47,0.08)",
      borderRadius:16, padding:20,
      boxShadow: glow ? `0 4px 24px ${glow}22, 0 1px 4px rgba(0,0,0,0.06)` : "0 1px 4px rgba(0,0,0,0.06)",
      ...style
    }}>{children}</div>
  );
}

function Input({ placeholder, value, onChange, type="text", multiline=false, style={} }) {
  const s = {
    background:"#fff", border:`1px solid ${G.border2}`, borderRadius:10,
    padding:"10px 14px", color:G.text, fontSize:13, width:"100%", ...style
  };
  if (multiline) return <textarea placeholder={placeholder} value={value} onChange={onChange} style={{...s, resize:"none", minHeight:80}} />;
  return <input type={type} placeholder={placeholder} value={value} onChange={onChange} style={s} />;
}

function Tag({ text, color=G.acc }) {
  return (
    <span style={{
      background:`${color}15`, color, border:`1px solid ${color}30`,
      fontSize:10, padding:"3px 9px", borderRadius:20, fontWeight:500
    }}>{text}</span>
  );
}

/* ─────────────────────────── NAVBAR ─────────────────────────── */
function Navbar({ page, setPage, user, setUser }) {
  const navs = ["Accueil","Forum","Blog","Avis","Carte"];
  const isHome = page === "Accueil";
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      background: isHome ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.97)",
      backdropFilter:"blur(20px)",
      borderBottom:"1px solid #e5e7eb",
      padding:"0 40px",
      display:"flex", alignItems:"center", justifyContent:"space-between", height:64,
      boxShadow:"0 1px 12px rgba(0,0,0,0.06)"
    }}>
      {/* Logo */}
      <div style={{display:"flex", alignItems:"center", gap:10, cursor:"pointer"}} onClick={()=>setPage("Accueil")}>
        <div style={{
          width:36, height:36, borderRadius:10,
          background:"linear-gradient(135deg,#10b981,#059669)",
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:18
        }}>🔧</div>
        <span style={{fontFamily:"Syne", fontWeight:800, fontSize:19, letterSpacing:-0.5}}>
          Work<span style={{color:"#10b981"}}>Home</span>
        </span>
      </div>

      {/* Nav links */}
      <div style={{display:"flex", gap:2}}>
        {navs.map(n => (
          <button key={n} onClick={()=>setPage(n)} style={{
            background: page===n ? "rgba(16,185,129,0.08)" : "transparent",
            color: page===n ? "#10b981" : "#555566",
            border: page===n ? "1px solid rgba(16,185,129,0.25)" : "1px solid transparent",
            padding:"6px 14px", borderRadius:8, fontSize:13,
            fontWeight: page===n ? 600 : 400, transition:"all .2s", cursor:"pointer"
          }}>{n}</button>
        ))}
        <button onClick={()=>setPage("ChoixProfil")} style={{
          background:"transparent", color:"#555566",
          border:"1px solid transparent",
          padding:"6px 14px", borderRadius:8, fontSize:13, cursor:"pointer"
        }}>Devenir technicien</button>
      </div>

      {/* Auth */}
      <div style={{display:"flex", gap:10, alignItems:"center"}}>
        {user ? (
          <>
            <button onClick={()=>setPage("Chatbot")} style={{
              background:"rgba(16,185,129,0.08)", border:"1px solid rgba(16,185,129,0.2)",
              borderRadius:10, padding:"7px 12px", color:"#10b981", fontSize:12,
              display:"flex", alignItems:"center", gap:6, cursor:"pointer"
            }}>🤖 Assistant</button>
            <div onClick={()=>setPage("Dashboard")} style={{
              display:"flex", alignItems:"center", gap:8, cursor:"pointer",
              background:"#f0fdf4", border:"1px solid rgba(16,185,129,0.25)",
              borderRadius:30, padding:"5px 14px 5px 6px"
            }}>
              <div style={{
                width:28, height:28, borderRadius:"50%",
                background:"linear-gradient(135deg,#10b981,#059669)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:12, fontWeight:700, color:"#fff"
              }}>{user[0].toUpperCase()}</div>
              <span style={{fontSize:13, color:"#2F2F2F", fontWeight:600}}>{user}</span>
            </div>
            <button onClick={()=>setUser(null)} style={{
              background:"transparent", border:"1px solid #e5e7eb",
              color:"#9898A8", padding:"6px 10px", borderRadius:8, fontSize:11, cursor:"pointer"
            }}>✕</button>
          </>
        ) : (
          <>
            <button onClick={()=>setPage("Login")} style={{
              background:"transparent", border:"none",
              color:"#555566", fontSize:13, fontWeight:600, cursor:"pointer"
            }}>Sign in</button>
            <button onClick={()=>setPage("ChoixProfil")} style={{
              background:"#10b981", color:"#fff", border:"none",
              padding:"9px 22px", borderRadius:9, fontSize:13,
              fontWeight:700, cursor:"pointer",
              boxShadow:"0 4px 14px rgba(16,185,129,0.3)"
            }}>Join</button>
          </>
        )}
      </div>
    </nav>
  );
}

/* ─────────────────────────── HOME ─────────────────────────── */
const GRN = "#10b981";
const GRN2 = "#059669";
const GRN_DARK = "#1a3a2a";

function Home({ setPage }) {
  const [search, setSearch] = useState("");
  const [catActive, setCatActive] = useState(null);

  const filteredTechs = catActive
    ? TECHNICIANS.filter(t => t.cat === catActive)
    : TECHNICIANS;

  return (
    <div style={{ background:"#fff", minHeight:"100vh", paddingTop:64 }}>

      {/* ── HERO ── */}
      <div style={{
        background:"linear-gradient(160deg, #f0fdf4 0%, #fff 60%)",
        padding:"56px 40px 48px", position:"relative", overflow:"hidden"
      }}>
        {/* Decorative blobs */}
        <div style={{
          position:"absolute", top:-60, right:-60, width:300, height:300,
          borderRadius:"50%", background:"rgba(16,185,129,0.07)", pointerEvents:"none"
        }}/>
        <div style={{
          position:"absolute", bottom:-80, left:-40, width:200, height:200,
          borderRadius:"50%", background:"rgba(5,150,105,0.05)", pointerEvents:"none"
        }}/>

        <div style={{ maxWidth:780, margin:"0 auto", textAlign:"center", position:"relative" }}>
          {/* Badge */}
          <div style={{
            display:"inline-flex", alignItems:"center", gap:8,
            background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.25)",
            borderRadius:20, padding:"5px 16px", fontSize:12, color:GRN,
            fontWeight:600, marginBottom:22
          }}>
            <span style={{width:7,height:7,borderRadius:"50%",background:GRN,display:"inline-block"}}/>
            500+ techniciens disponibles maintenant en Algérie
          </div>

          <h1 style={{
            fontFamily:"Syne", fontSize:46, fontWeight:800,
            color:"#1a2e1a", lineHeight:1.15, marginBottom:16, letterSpacing:-1.5
          }}>
            Trouvez un technicien<br/>
            <span style={{ color:GRN }}>à domicile</span>, rapidement
          </h1>

          <p style={{
            color:"#6b7280", fontSize:16, marginBottom:36,
            maxWidth:520, margin:"0 auto 36px", lineHeight:1.7
          }}>
            Des techniciens qualifiés et vérifiés prêts à intervenir chez vous.
            Plomberie, électricité, ménage, jardinage et bien plus.
          </p>

          {/* Search bar */}
          <div style={{
            display:"flex", alignItems:"center", maxWidth:680, margin:"0 auto 28px",
            background:"#fff", border:"2px solid #e5e7eb", borderRadius:16,
            padding:6, boxShadow:"0 8px 32px rgba(16,185,129,0.12)",
            transition:"border-color .2s"
          }}>
            <span style={{padding:"0 14px", fontSize:18}}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Quel service cherchez-vous ? (ex: plombier, électricien...)"
              style={{
                flex:1, border:"none", background:"transparent",
                fontSize:14, color:"#2F2F2F", padding:"12px 4px"
              }}
            />
            <button onClick={()=>setPage("ChoixProfil")} style={{
              background:"linear-gradient(135deg,#10b981,#059669)",
              color:"#fff", border:"none", padding:"12px 28px",
              borderRadius:12, fontSize:14, fontWeight:700, cursor:"pointer",
              boxShadow:"0 4px 14px rgba(16,185,129,0.35)"
            }}>Rechercher</button>
          </div>

          {/* Quick search tags */}
          <div style={{display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap"}}>
            {["🔧 Plomberie","⚡ Électricité","🧹 Ménage","🌿 Jardinage","❄️ Climatisation"].map(t=>(
              <button key={t} onClick={()=>setPage("ChoixProfil")} style={{
                background:"#fff", border:"1.5px solid #e5e7eb", color:"#555566",
                padding:"6px 14px", borderRadius:20, fontSize:12,
                cursor:"pointer", fontWeight:500, transition:"all .2s"
              }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── TRUST BAR ── */}
      <div style={{
        background:"#f9fafb", borderTop:"1px solid #e5e7eb", borderBottom:"1px solid #e5e7eb",
        padding:"16px 40px"
      }}>
        <div style={{ display:"flex", justifyContent:"center", gap:48, flexWrap:"wrap" }}>
          {[
            ["✅","Techniciens vérifiés","Identité & diplômes contrôlés"],
            ["🛡️","Paiement sécurisé","Paiement après service"],
            ["⭐","4.8/5 en moyenne","Basé sur +2000 avis"],
            ["⚡","Intervention rapide","Sous 2h en urgence"],
          ].map(([icon,title,sub])=>(
            <div key={title} style={{ display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:20 }}>{icon}</span>
              <div>
                <div style={{ fontWeight:700, fontSize:13, color:"#2F2F2F" }}>{title}</div>
                <div style={{ fontSize:11, color:"#9898A8" }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div style={{ padding:"44px 40px 24px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <h2 style={{ fontFamily:"Syne", fontSize:22, fontWeight:800, color:"#1a2e1a" }}>
            Nos catégories de services
          </h2>
          <button onClick={()=>setPage("Catégories")} style={{
            background:"transparent", border:"1.5px solid #e5e7eb",
            color:"#555566", padding:"6px 16px", borderRadius:8,
            fontSize:12, cursor:"pointer", fontWeight:500
          }}>Voir tout →</button>
        </div>
        <div style={{ display:"flex", gap:10, overflowX:"auto", paddingBottom:8 }}>
          {TECH_CATS.map(c => (
            <div key={c.name} onClick={()=>setCatActive(catActive===c.name ? null : c.name)}
              style={{
                display:"flex", flexDirection:"column", alignItems:"center", gap:8,
                padding:"16px 20px", borderRadius:16, cursor:"pointer", minWidth:96,
                border: catActive===c.name ? `2px solid ${c.color}` : "1.5px solid #e5e7eb",
                background: catActive===c.name ? `${c.color}0f` : "#fff",
                transition:"all .2s", flexShrink:0,
                boxShadow: catActive===c.name ? `0 4px 16px ${c.color}25` : "0 2px 6px rgba(0,0,0,0.04)"
              }}>
              <span style={{ fontSize:28 }}>{c.icon}</span>
              <span style={{ fontSize:11, fontWeight:600, color: catActive===c.name ? c.color : "#555566", textAlign:"center" }}>
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── TECHNICIANS ── */}
      <div style={{ padding:"8px 40px 48px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <h2 style={{ fontFamily:"Syne", fontSize:22, fontWeight:800, color:"#1a2e1a" }}>
            {catActive ? `Techniciens — ${catActive}` : "Techniciens populaires"}
            <span style={{
              marginLeft:10, fontSize:13, fontWeight:500, color:"#9898A8"
            }}>({filteredTechs.length} disponibles)</span>
          </h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:16 }}>
          {filteredTechs.map(t => (
            <div key={t.id} onClick={()=>setPage("ChoixProfil")}
              style={{
                border:"1.5px solid #e5e7eb", borderRadius:18, overflow:"hidden",
                cursor:"pointer", transition:"all .25s", background:"#fff",
                boxShadow:"0 2px 12px rgba(0,0,0,0.05)"
              }}>
              {/* Photo zone */}
              <div style={{
                height:155, position:"relative", overflow:"hidden",
                background:`linear-gradient(160deg, ${t.color || "#f0fdf4"}22, #f0fdf4)`
              }}>
                <div style={{
                  position:"absolute", inset:0, display:"flex",
                  alignItems:"center", justifyContent:"center", fontSize:64
                }}>{t.img}</div>
                {t.badge && (
                  <div style={{
                    position:"absolute", top:10, left:10,
                    background:GRN, color:"#fff",
                    fontSize:10, fontWeight:700, padding:"3px 10px",
                    borderRadius:20, boxShadow:"0 2px 8px rgba(16,185,129,0.3)"
                  }}>{t.badge}</div>
                )}
                <div style={{
                  position:"absolute", top:10, right:10,
                  background:"rgba(255,255,255,0.9)",
                  border:"1px solid #e5e7eb", borderRadius:20,
                  padding:"2px 8px", fontSize:10, fontWeight:700, color:GRN
                }}>Disponible</div>
              </div>
              {/* Content */}
              <div style={{ padding:"14px" }}>
                <div style={{ fontWeight:700, fontSize:13, marginBottom:3, color:"#1a2e1a" }}>
                  {t.cat}
                </div>
                <div style={{ fontSize:11, color:"#9898A8", marginBottom:8 }}>
                  {t.wilaya} · {t.reviews} missions
                </div>
                <div style={{
                  display:"flex", justifyContent:"space-between",
                  alignItems:"center", marginBottom:12
                }}>
                  <div>
                    <div style={{ fontSize:10, color:"#9898A8" }}>À partir de</div>
                    <div style={{ fontSize:15, fontWeight:800, color:GRN, fontFamily:"Syne" }}>
                      {t.price.toLocaleString()} DA
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ color:"#f59e0b", fontSize:12 }}>{"★".repeat(Math.floor(t.rating))}</div>
                    <div style={{ fontSize:10, color:"#9898A8" }}>{t.rating}/5</div>
                  </div>
                </div>
                {/* Tech avatar + name */}
                <div style={{
                  display:"flex", alignItems:"center", gap:8,
                  paddingTop:10, borderTop:"1px solid #f3f4f6"
                }}>
                  <div style={{
                    width:28, height:28, borderRadius:"50%",
                    background:"linear-gradient(135deg,#10b981,#059669)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:13, flexShrink:0
                  }}>{t.img}</div>
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:"#2F2F2F" }}>{t.name}</div>
                    <div style={{ fontSize:10, color:"#9898A8" }}>Technicien certifié</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div style={{ background:"#f9fafb", padding:"56px 40px" }}>
        <h2 style={{
          fontFamily:"Syne", fontSize:26, fontWeight:800, textAlign:"center",
          color:"#1a2e1a", marginBottom:8
        }}>Comment ça marche ?</h2>
        <p style={{ textAlign:"center", color:"#9898A8", marginBottom:44, fontSize:14 }}>
          Réservez un technicien en 3 étapes simples
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24, maxWidth:900, margin:"0 auto" }}>
          {[
            ["🔍","Recherchez","Trouvez le bon technicien par catégorie ou par wilaya, comparez les avis et les tarifs."],
            ["📅","Réservez","Choisissez votre créneau horaire et confirmez votre demande en quelques clics."],
            ["✅","Profitez","Le technicien intervient à domicile. Payez après avoir validé la mission."],
          ].map(([icon,title,desc],i)=>(
            <div key={title} style={{
              background:"#fff", borderRadius:18, padding:"28px 24px",
              border:"1.5px solid #e5e7eb", textAlign:"center",
              boxShadow:"0 2px 12px rgba(0,0,0,0.04)", position:"relative"
            }}>
              <div style={{
                width:56, height:56, borderRadius:"50%",
                background:"linear-gradient(135deg,#10b981,#059669)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:24, margin:"0 auto 16px",
                boxShadow:"0 8px 20px rgba(16,185,129,0.25)"
              }}>{icon}</div>
              <div style={{
                position:"absolute", top:20, left:20,
                width:28, height:28, borderRadius:"50%",
                background:"rgba(16,185,129,0.1)", border:"1.5px solid rgba(16,185,129,0.2)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:12, fontWeight:800, color:GRN
              }}>{i+1}</div>
              <div style={{ fontFamily:"Syne", fontWeight:700, fontSize:16, marginBottom:10, color:"#1a2e1a" }}>
                {title}
              </div>
              <p style={{ fontSize:13, color:"#6b7280", lineHeight:1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <div style={{
        background:"linear-gradient(135deg,#10b981,#059669)",
        padding:"48px 40px"
      }}>
        <div style={{ display:"flex", justifyContent:"center", gap:64, flexWrap:"wrap" }}>
          {[["500+","Techniciens vérifiés"],["48","Wilayas couvertes"],["2 000+","Missions réalisées"],["4.8★","Note moyenne"]].map(([v,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"Syne", fontSize:32, fontWeight:800, color:"#fff" }}>{v}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginTop:4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── AVIS CLIENTS ── */}
      <div style={{ padding:"56px 40px" }}>
        <h2 style={{ fontFamily:"Syne", fontSize:26, fontWeight:800, textAlign:"center", marginBottom:8, color:"#1a2e1a" }}>
          Ils nous font confiance
        </h2>
        <p style={{ textAlign:"center", color:"#9898A8", marginBottom:36, fontSize:14 }}>
          +2 000 avis vérifiés de clients satisfaits
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
          {REVIEWS.map((r,i)=>(
            <div key={r.author} style={{
              background:"#fff", border:"1.5px solid #e5e7eb",
              borderRadius:16, padding:20,
              boxShadow:"0 2px 10px rgba(0,0,0,0.04)"
            }}>
              <div style={{ color:"#f59e0b", fontSize:15, marginBottom:10 }}>
                {"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}
              </div>
              <p style={{ color:"#555566", fontSize:12, lineHeight:1.75, marginBottom:16 }}>
                "{r.text}"
              </p>
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                <div style={{
                  width:36, height:36, borderRadius:"50%",
                  background:`linear-gradient(135deg,#10b981,#059669)`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:14, fontWeight:700, color:"#fff"
                }}>{r.avatar}</div>
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:"#2F2F2F" }}>{r.author}</div>
                  <div style={{ fontSize:11, color:"#9898A8" }}>{r.job}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA TECHNICIEN ── */}
      <div style={{
        margin:"0 40px 56px",
        background:"linear-gradient(135deg,#1a2e1a,#2d5a3d)",
        borderRadius:24, padding:"48px 40px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        flexWrap:"wrap", gap:24
      }}>
        <div>
          <div style={{ fontSize:28, marginBottom:10 }}>🔧</div>
          <h2 style={{ fontFamily:"Syne", fontSize:24, fontWeight:800, color:"#fff", marginBottom:8 }}>
            Vous êtes technicien ?
          </h2>
          <p style={{ color:"rgba(255,255,255,0.75)", fontSize:14, maxWidth:420, lineHeight:1.6 }}>
            Rejoignez notre réseau de techniciens qualifiés et recevez des demandes directement dans votre wilaya.
          </p>
        </div>
        <button onClick={()=>setPage("ChoixProfil")} style={{
          background:"#10b981", color:"#fff", border:"none",
          padding:"16px 36px", borderRadius:12, fontSize:15,
          fontWeight:700, cursor:"pointer",
          boxShadow:"0 8px 24px rgba(16,185,129,0.4)"
        }}>Devenir technicien →</button>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ background:GRN_DARK, color:"#fff", padding:"52px 40px 28px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:40 }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
              <span style={{ fontSize:22 }}>🔧</span>
              <span style={{ fontFamily:"Syne", fontWeight:800, fontSize:18 }}>
                Work<span style={{color:GRN}}>Home</span>
              </span>
            </div>
            <p style={{ color:"#9ca3af", fontSize:12, lineHeight:1.8, maxWidth:260 }}>
              La plateforme de référence pour trouver des techniciens qualifiés à domicile en Algérie.
            </p>
            <div style={{ display:"flex", gap:8, marginTop:20 }}>
              {["📘","🐦","📸","💼"].map(ico=>(
                <div key={ico} style={{
                  width:34, height:34, borderRadius:"50%",
                  background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.1)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  cursor:"pointer", fontSize:14
                }}>{ico}</div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>À propos</div>
            {["Qui sommes nous ?","Blog","Contactez-nous","Carrières"].map(l=>(
              <div key={l} style={{ color:"#9ca3af", fontSize:12, marginBottom:9, cursor:"pointer" }}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Catégories</div>
            {["Ménage","Plomberie","Jardinage","Électricité","Serrurerie"].map(l=>(
              <div key={l} style={{ color:"#9ca3af", fontSize:12, marginBottom:9, cursor:"pointer" }}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Support</div>
            {["Centre d'aide","Termes & conditions","Confidentialité","Paiements"].map(l=>(
              <div key={l} style={{ color:"#9ca3af", fontSize:12, marginBottom:9, cursor:"pointer" }}>{l}</div>
            ))}
            <div style={{ marginTop:16 }}>
              <div style={{ fontWeight:700, fontSize:12, marginBottom:10 }}>On accepte</div>
              <div style={{ display:"flex", gap:6 }}>
                {["💳","🏧","📱"].map(p=>(
                  <div key={p} style={{
                    background:"rgba(255,255,255,0.08)", borderRadius:6,
                    padding:"4px 8px", fontSize:14
                  }}>{p}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <hr style={{ border:"1px solid #2d5a3d", marginBottom:20 }}/>
        <p style={{ color:"#6b7280", fontSize:11, textAlign:"center" }}>
          © 2025 WorkHome. Tous droits réservés. Plateforme algérienne de services à domicile.
        </p>
      </div>

    </div>
  );
}

/* ─────────────────────────── CATEGORIES ─────────────────────────── */
function Categories({ setPage }) {
  const [active, setActive] = useState("Tous");
  const filtered = active==="Tous" ? JOBS : JOBS.filter(j=>j.cat===active);
  return (
    <div style={{paddingTop:80, padding:"80px 40px 60px"}}>
      <h1 style={{fontFamily:"Syne", fontSize:32, fontWeight:800, marginBottom:8}}>
        Toutes les <span style={{color:G.acc}}>catégories</span>
      </h1>
      <p style={{color:G.muted, marginBottom:32}}>Parcourez les offres par domaine</p>

      {/* Category pills */}
      <div style={{display:"flex", gap:10, flexWrap:"wrap", marginBottom:36}}>
        {["Tous",...CATS.map(c=>c.name)].map(c=>(
          <button key={c} onClick={()=>setActive(c)} style={{
            background: active===c ? G.acc : G.bg3,
            color: active===c ? "#000" : G.light,
            border: `1px solid ${active===c ? G.acc : G.border2}`,
            padding:"8px 18px", borderRadius:20, fontSize:13, fontWeight: active===c?700:400,
            transition:"all .2s"
          }}>{c}</button>
        ))}
      </div>

      {/* Category cards grid */}
      <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:48}}>
        {CATS.map(c=>(
          <Card key={c.name} glow={c.color} style={{cursor:"pointer"}} onClick={()=>setActive(c.name)}>
            <div style={{
              width:50, height:50, borderRadius:14, marginBottom:12,
              background:`${c.color}20`, border:`1px solid ${c.color}40`,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:24
            }}>{c.icon}</div>
            <div style={{fontWeight:700, marginBottom:4}}>{c.name}</div>
            <div style={{color:c.color, fontSize:13, fontWeight:600}}>{c.count} offres disponibles</div>
          </Card>
        ))}
      </div>

      <h2 style={{fontFamily:"Syne", fontSize:20, fontWeight:700, marginBottom:20}}>
        Offres {active!=="Tous"?`— ${active}`:""} ({filtered.length})
      </h2>
      <div style={{display:"flex", flexDirection:"column", gap:12}}>
        {filtered.map(j=>(
          <Card key={j.id} style={{display:"flex", alignItems:"center", gap:20}}>
            <div style={{
              width:52, height:52, borderRadius:12, flexShrink:0,
              background:`${j.color}20`, border:`1px solid ${j.color}40`,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:24
            }}>💼</div>
            <div style={{flex:1}}>
              <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:4}}>
                <span style={{fontWeight:700, fontSize:15}}>{j.title}</span>
                <Badge text={j.badge} color={j.color}/>
              </div>
              <div style={{display:"flex", gap:8, alignItems:"center"}}>
                <span style={{color:G.muted, fontSize:12}}>{j.company}</span>
                <Tag text={j.cat} color={j.color}/>
                <Tag text={j.type} color={G.acc3}/>
              </div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontFamily:"Syne", fontSize:20, fontWeight:800, color:j.color}}>{j.salary} DA/h</div>
              <div style={{display:"flex", gap:6, justifyContent:"flex-end", marginTop:8}}>
                <Stars n={j.rating}/> <span style={{color:G.muted, fontSize:11}}>({j.reviews})</span>
              </div>
            </div>
            <Btn variant="primary" small style={{background:`linear-gradient(135deg,${j.color},${j.color}bb)`, color:"#fff"}}>
              Postuler
            </Btn>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── FORUM ─────────────────────────── */
function Forum() {
  const [active, setActive] = useState(null);
  const [reply, setReply] = useState("");
  const [newTopic, setNewTopic] = useState(false);
  const [title, setTitle] = useState("");
  const [threads, setThreads] = useState(FORUMS);
  const cats = ["Tous","Conseils","Outils","Juridique","Bien-être"];
  const [filter, setFilter] = useState("Tous");
  const filtered = filter==="Tous" ? threads : threads.filter(t=>t.cat===filter);

  const handleNew = () => {
    if (!title.trim()) return;
    setThreads([{id:Date.now(), author:"Vous", avatar:"V", title, cat:"Conseils", views:1, replies:0, time:"maintenant", hot:false}, ...threads]);
    setTitle(""); setNewTopic(false);
  };

  if (active) return (
    <div style={{paddingTop:80, padding:"80px 40px 60px"}}>
      <button onClick={()=>setActive(null)} style={{
        background:"transparent", border:`1px solid ${G.border2}`, color:G.muted,
        padding:"6px 14px", borderRadius:8, fontSize:12, marginBottom:24
      }}>← Retour au forum</button>
      <Card glow={G.acc3} style={{marginBottom:20}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16}}>
          <div>
            <Tag text={active.cat} color={G.acc3}/>
            <h2 style={{fontFamily:"Syne", fontSize:20, fontWeight:700, marginTop:10}}>{active.title}</h2>
          </div>
          <div style={{display:"flex", gap:8, alignItems:"center"}}>
            <Avatar letter={active.avatar} color={G.acc3}/>
            <div><div style={{fontWeight:600, fontSize:13}}>{active.author}</div><div style={{color:G.muted, fontSize:11}}>il y a {active.time}</div></div>
          </div>
        </div>
        <p style={{color:G.light, lineHeight:1.7, marginBottom:14}}>
          Bonjour à tous, je voulais partager mon expérience sur ce sujet important pour notre communauté.
          Après plusieurs années de freelancing, voici ce que j'ai appris...
        </p>
        <div style={{display:"flex", gap:16}}>
          <span style={{color:G.muted, fontSize:12}}>👍 {active.views} vues</span>
          <span style={{color:G.muted, fontSize:12}}>💬 {active.replies} réponses</span>
        </div>
      </Card>
      <div style={{marginBottom:20}}>
        {[1,2,3].map(i=>(
          <Card key={i} style={{marginBottom:12, borderLeft:`3px solid ${G.acc}44`}}>
            <div style={{display:"flex", gap:10, alignItems:"center", marginBottom:10}}>
              <Avatar letter={["A","K","N"][i-1]} size={28} color={[G.acc,G.acc2,G.acc3][i-1]}/>
              <div style={{fontWeight:600, fontSize:13}}>{["Amira B.","Karim M.","Nadia R."][i-1]}</div>
              <span style={{color:G.muted, fontSize:11, marginLeft:"auto"}}>il y a {i}j</span>
            </div>
            <p style={{color:G.light, fontSize:13, lineHeight:1.6}}>
              Très bon point ! J'ajouterais que l'important est de {["documenter tous vos contrats","rester professionnel en toutes circonstances","fixer des délais clairs dès le départ"][i-1]}.
            </p>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{fontWeight:600, marginBottom:10}}>Votre réponse</div>
        <Input multiline placeholder="Partagez votre avis..." value={reply} onChange={e=>setReply(e.target.value)} style={{marginBottom:10}}/>
        <Btn variant="primary" onClick={()=>setReply("")}>Publier la réponse</Btn>
      </Card>
    </div>
  );

  return (
    <div style={{paddingTop:80, padding:"80px 40px 60px"}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8}}>
        <h1 style={{fontFamily:"Syne", fontSize:32, fontWeight:800}}>
          Forum <span style={{color:G.acc3}}>communauté</span>
        </h1>
        <Btn variant="accent2" onClick={()=>setNewTopic(true)}>+ Nouveau sujet</Btn>
      </div>
      <p style={{color:G.muted, marginBottom:28}}>Échangez, posez vos questions, partagez votre expérience</p>

      {newTopic && (
        <Card glow={G.acc2} style={{marginBottom:24}}>
          <div style={{fontWeight:700, marginBottom:12}}>✏️ Créer un nouveau sujet</div>
          <Input placeholder="Titre de votre discussion..." value={title} onChange={e=>setTitle(e.target.value)} style={{marginBottom:10}}/>
          <div style={{display:"flex", gap:10}}>
            <Btn variant="primary" onClick={handleNew}>Publier</Btn>
            <Btn variant="ghost" onClick={()=>setNewTopic(false)}>Annuler</Btn>
          </div>
        </Card>
      )}

      <div style={{display:"flex", gap:8, marginBottom:24}}>
        {cats.map(c=>(
          <button key={c} onClick={()=>setFilter(c)} style={{
            background: filter===c ? G.acc3 : G.bg3,
            color: filter===c ? "#fff" : G.muted,
            border:`1px solid ${filter===c ? G.acc3 : G.border2}`,
            padding:"6px 16px", borderRadius:20, fontSize:12, transition:"all .2s"
          }}>{c}</button>
        ))}
      </div>

      <div style={{display:"flex", flexDirection:"column", gap:10}}>
        {filtered.map(t=>(
          <Card key={t.id} style={{cursor:"pointer", transition:"all .2s"}} onClick={()=>setActive(t)}>
            <div style={{display:"flex", gap:14, alignItems:"center"}}>
              <Avatar letter={t.avatar} color={t.hot?G.acc2:G.acc3}/>
              <div style={{flex:1}}>
                <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:4}}>
                  {t.hot && <span style={{fontSize:10, color:G.acc2}}>🔥 Populaire</span>}
                  <Tag text={t.cat} color={G.acc3}/>
                </div>
                <div style={{fontWeight:600, fontSize:14}}>{t.title}</div>
                <div style={{color:G.muted, fontSize:11, marginTop:3}}>par {t.author} · il y a {t.time}</div>
              </div>
              <div style={{display:"flex", gap:16, color:G.muted, fontSize:12}}>
                <span>💬 {t.replies}</span>
                <span>👁️ {t.views}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── BLOG ─────────────────────────── */
function Blog() {
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    {author:"Amira", text:"Excellent article, très utile !", time:"hier"},
    {author:"Karim", text:"Merci pour ces conseils pratiques.", time:"2j"},
  ]);

  const addComment = () => {
    if (!comment.trim()) return;
    setComments([{author:"Vous", text:comment, time:"maintenant"}, ...comments]);
    setComment("");
  };

  if (post) return (
    <div style={{paddingTop:80, padding:"80px 40px 60px", maxWidth:780, margin:"0 auto"}}>
      <button onClick={()=>setPost(null)} style={{
        background:"transparent", border:`1px solid ${G.border2}`, color:G.muted,
        padding:"6px 14px", borderRadius:8, fontSize:12, marginBottom:24
      }}>← Retour au blog</button>
      <div style={{display:"flex", gap:10, marginBottom:16}}>
        <Tag text={post.cat} color={G.acc}/> <Tag text={`${post.read} de lecture`} color={G.muted}/>
      </div>
      <h1 style={{fontFamily:"Syne", fontSize:30, fontWeight:800, marginBottom:20}}>{post.title}</h1>
      <div style={{
        background:`linear-gradient(135deg, ${G.acc}15, ${G.acc3}15)`,
        borderRadius:16, padding:48, textAlign:"center", fontSize:48, marginBottom:32
      }}>{post.img}</div>
      {["L'essentiel pour réussir","Mettez en place ces conseils dès aujourd'hui et vous verrez une amélioration significative.","La clé est la constance et la discipline au quotidien."].map((p,i)=>(
        <p key={i} style={{color:G.light, lineHeight:1.8, marginBottom:16, fontSize:15}}>{p}</p>
      ))}
      <hr style={{border:`1px solid ${G.border}`, margin:"32px 0"}}/>
      <h3 style={{fontFamily:"Syne", fontSize:18, fontWeight:700, marginBottom:20}}>
        💬 Commentaires ({comments.length})
      </h3>
      {comments.map((c,i)=>(
        <Card key={i} style={{marginBottom:12}}>
          <div style={{display:"flex", gap:10, alignItems:"center", marginBottom:8}}>
            <Avatar letter={c.author[0]} size={28}/>
            <div style={{fontWeight:600, fontSize:13}}>{c.author}</div>
            <span style={{color:G.muted, fontSize:11, marginLeft:"auto"}}>il y a {c.time}</span>
          </div>
          <p style={{color:G.light, fontSize:13}}>{c.text}</p>
        </Card>
      ))}
      <Card style={{marginTop:16}}>
        <Input placeholder="Votre commentaire..." value={comment} onChange={e=>setComment(e.target.value)} multiline style={{marginBottom:10}}/>
        <Btn variant="primary" onClick={addComment}>Publier</Btn>
      </Card>
    </div>
  );

  return (
    <div style={{paddingTop:80, padding:"80px 40px 60px"}}>
      <h1 style={{fontFamily:"Syne", fontSize:32, fontWeight:800, marginBottom:8}}>
        Blog & <span style={{color:G.acc}}>Articles</span>
      </h1>
      <p style={{color:G.muted, marginBottom:40}}>Guides, conseils et témoignages pour freelances</p>

      {/* Featured */}
      <Card glow={G.acc} style={{
        cursor:"pointer", marginBottom:40, padding:0, overflow:"hidden",
        display:"grid", gridTemplateColumns:"1fr 1fr"
      }} onClick={()=>setPost(BLOG[0])}>
        <div style={{
          background:`linear-gradient(135deg, ${G.acc}20, ${G.acc3}20)`,
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:72, padding:40
        }}>{BLOG[0].img}</div>
        <div style={{padding:32, display:"flex", flexDirection:"column", justifyContent:"center"}}>
          <div style={{display:"flex", gap:8, marginBottom:16}}>
            <Tag text="À la une" color={G.acc}/>
            <Tag text={BLOG[0].cat} color={G.acc3}/>
          </div>
          <h2 style={{fontFamily:"Syne", fontSize:22, fontWeight:700, lineHeight:1.3, marginBottom:16}}>{BLOG[0].title}</h2>
          <p style={{color:G.muted, fontSize:13, marginBottom:20}}>Une lecture indispensable pour tous les télétravailleurs...</p>
          <Btn variant="primary" style={{alignSelf:"flex-start"}}>Lire l'article →</Btn>
        </div>
      </Card>

      <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16}}>
        {BLOG.slice(1).map(b=>(
          <Card key={b.id} style={{cursor:"pointer"}} glow={G.acc3} onClick={()=>setPost(b)}>
            <div style={{
              background:`${G.acc3}15`, borderRadius:12, padding:24,
              textAlign:"center", fontSize:40, marginBottom:16
            }}>{b.img}</div>
            <div style={{display:"flex", gap:6, marginBottom:10}}>
              <Tag text={b.cat} color={G.acc3}/> <Tag text={b.read} color={G.muted}/>
            </div>
            <h3 style={{fontFamily:"Syne", fontSize:14, fontWeight:700, lineHeight:1.4, marginBottom:10}}>{b.title}</h3>
            <span style={{color:G.acc, fontSize:12}}>Lire →</span>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── AVIS ─────────────────────────── */
function Avis() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [reviews, setReviews] = useState(REVIEWS);

  const submit = () => {
    if (!text || !rating) return;
    setReviews([{author:"Vous", avatar:"V", job:"Membre", rating, text, date:"À l'instant"}, ...reviews]);
    setText(""); setRating(0);
  };

  return (
    <div style={{paddingTop:80, padding:"80px 40px 60px"}}>
      <h1 style={{fontFamily:"Syne", fontSize:32, fontWeight:800, marginBottom:8}}>
        Avis & <span style={{color:"#f59e0b"}}>Évaluations</span>
      </h1>
      <p style={{color:G.muted, marginBottom:40}}>Ce que pensent nos membres de WorkHome</p>

      {/* Overall */}
      <div style={{display:"grid", gridTemplateColumns:"300px 1fr", gap:20, marginBottom:48}}>
        <Card glow="#f59e0b" style={{textAlign:"center", padding:32}}>
          <div style={{fontFamily:"Syne", fontSize:56, fontWeight:800, color:"#f59e0b"}}>4.7</div>
          <Stars n={4.7} size={24}/>
          <div style={{color:G.muted, fontSize:12, marginTop:8}}>Basé sur {reviews.length} avis</div>
          <div style={{marginTop:20}}>
            {[5,4,3,2,1].map(s=>(
              <div key={s} style={{display:"flex", alignItems:"center", gap:8, marginBottom:6}}>
                <span style={{color:G.muted, fontSize:11, width:16}}>{s}★</span>
                <div style={{flex:1, background:"#fff", borderRadius:4, height:6, overflow:"hidden"}}>
                  <div style={{width:`${[72,16,8,3,1][5-s]}%`, height:"100%", background:"#f59e0b", borderRadius:4}}/>
                </div>
                <span style={{color:G.muted, fontSize:10, width:24}}>{[72,16,8,3,1][5-s]}%</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div style={{fontWeight:700, fontSize:16, marginBottom:20}}>✍️ Laisser un avis</div>
          <div style={{marginBottom:16}}>
            <div style={{color:G.muted, fontSize:12, marginBottom:8}}>Votre note</div>
            <div style={{display:"flex", gap:4}}>
              {[1,2,3,4,5].map(s=>(
                <span key={s} onMouseEnter={()=>setHover(s)} onMouseLeave={()=>setHover(0)}
                  onClick={()=>setRating(s)}
                  style={{fontSize:28, cursor:"pointer", color: s<=(hover||rating) ? "#f59e0b" : G.border2, transition:"color .1s"}}>★</span>
              ))}
            </div>
          </div>
          <Input multiline placeholder="Partagez votre expérience avec WorkHome..." value={text} onChange={e=>setText(e.target.value)} style={{marginBottom:14}}/>
          <Btn variant="primary" style={{background:"linear-gradient(135deg,#f59e0b,#d97706)"}} onClick={submit}>
            Publier mon avis
          </Btn>
        </Card>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14}}>
        {reviews.map((r,i)=>(
          <Card key={i}>
            <div style={{display:"flex", justifyContent:"space-between", marginBottom:12}}>
              <div style={{display:"flex", gap:10, alignItems:"center"}}>
                <Avatar letter={r.avatar} color="#f59e0b"/>
                <div>
                  <div style={{fontWeight:600, fontSize:14}}>{r.author}</div>
                  <div style={{color:G.muted, fontSize:11}}>{r.job}</div>
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <Stars n={r.rating}/>
                <div style={{color:G.muted, fontSize:10, marginTop:2}}>{r.date}</div>
              </div>
            </div>
            <p style={{color:G.light, fontSize:13, lineHeight:1.6}}>"{r.text}"</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── CHATBOT ─────────────────────────── */
function Chatbot() {
  const [msgs, setMsgs] = useState(CHAT_INIT);
  const [input, setInput] = useState("");
  const endRef = useRef();

  const RESPONSES = {
    "offres populaires":"Voici les offres les plus populaires en ce moment :\n1. Développeur React — 5000 DA/h\n2. Designer UI/UX — 4000 DA/h\n3. Data Analyst — 6000 DA/h",
    "conseils débutants":"Pour débuter en freelance :\n• Créez un profil complet avec votre portfolio\n• Commencez avec des tarifs compétitifs\n• Demandez des avis à chaque mission",
    "comment postuler ?":"Pour postuler à une offre :\n1. Créez votre compte\n2. Complétez votre profil\n3. Cliquez sur 'Postuler' sur l'offre de votre choix\n4. Envoyez votre message de motivation",
    "tarifs moyens":"Tarifs moyens par catégorie :\n• Développement : 4000–8000 DA/h\n• Design : 3000–6000 DA/h\n• Rédaction : 1500–3500 DA/h\n• Support : 1200–2500 DA/h",
  };

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMsgs(m => [...m, {from:"user", text:msg}]);
    setInput("");
    const key = msg.toLowerCase();
    const reply = Object.keys(RESPONSES).find(k=>key.includes(k));
    setTimeout(()=>{
      setMsgs(m => [...m, {from:"bot", text: reply ? RESPONSES[reply] : `Bonne question ! Je cherche les informations sur "${msg}"... En attendant, consultez notre Forum ou nos Articles de blog. 😊`}]);
    }, 800);
  };

  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:"smooth"}); }, [msgs]);

  return (
    <div style={{paddingTop:64, height:"100vh", display:"flex", flexDirection:"column", padding:"64px 0 0"}}>
      {/* Header */}
      <div style={{
        background:"#fff", borderBottom:`1px solid rgba(106,105,224,0.12)`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)",
        padding:"16px 32px", display:"flex", alignItems:"center", gap:14
      }}>
        <div style={{
          width:46, height:46, borderRadius:14,
          background:`linear-gradient(135deg, ${G.acc}, ${G.acc2})`,
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:22
        }}>🤖</div>
        <div>
          <div style={{fontFamily:"Syne", fontWeight:700}}>WorkBot</div>
          <div style={{color:G.acc, fontSize:12, display:"flex", alignItems:"center", gap:5}}>
            <span style={{width:7, height:7, borderRadius:"50%", background:G.acc, display:"inline-block"}}/>
            En ligne — Répond instantanément
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{flex:1, overflowY:"auto", padding:"24px 32px", display:"flex", flexDirection:"column", gap:14}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{
            display:"flex", gap:10, flexDirection: m.from==="user" ? "row-reverse" : "row",
            alignItems:"flex-end"
          }}>
            {m.from==="bot" && <div style={{fontSize:20}}>🤖</div>}
            <div style={{
              maxWidth:500,
              background: m.from==="user" ? `linear-gradient(135deg,${G.acc},${G.acc2})` : G.bg2,
              color: m.from==="user" ? "#fff" : G.text,
              border: m.from==="bot" ? `1px solid ${G.border}` : "none",
              padding:"12px 16px", borderRadius:14,
              borderBottomRightRadius: m.from==="user" ? 4 : 14,
              borderBottomLeftRadius: m.from==="bot" ? 4 : 14,
              fontSize:13, lineHeight:1.6, whiteSpace:"pre-line"
            }}>{m.text}</div>
          </div>
        ))}
        <div ref={endRef}/>
      </div>

      {/* Quick replies */}
      <div style={{padding:"0 32px 12px", display:"flex", gap:8, flexWrap:"wrap"}}>
        {QUICK_REPLIES.map(q=>(
          <button key={q} onClick={()=>send(q)} style={{
            background:"#F0F0F8", border:`1px solid ${G.border2}`, color:G.light,
            padding:"6px 14px", borderRadius:20, fontSize:11, cursor:"pointer"
          }}>{q}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{
        padding:"12px 32px 20px",
        borderTop:`1px solid ${G.border}`,
        display:"flex", gap:10
      }}>
        <input value={input} onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&send()}
          placeholder="Posez votre question..."
          style={{
            flex:1, background:"#fff", border:`1px solid ${G.border2}`,
            borderRadius:12, padding:"12px 16px", color:G.text, fontSize:13
          }}
        />
        <Btn variant="primary" onClick={()=>send()} style={{padding:"10px 20px"}}>Envoyer ➤</Btn>
      </div>
    </div>
  );
}

/* ─────────────────────────── AUTH ─────────────────────────── */
function Login({ setPage, setUser }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  return (
    <div style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:`radial-gradient(ellipse 60% 60% at 50% 50%, ${G.acc}14 0%, transparent 70%)`
    }}>
      <div style={{width:400}}>
        <div style={{textAlign:"center", marginBottom:32}}>
          <div style={{fontFamily:"Syne", fontSize:28, fontWeight:800}}>Bon retour ! 👋</div>
          <div style={{color:G.muted, marginTop:6}}>Connectez-vous à votre compte WorkHome</div>
        </div>
        <Card>
          <div style={{marginBottom:14}}><Input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
          <div style={{marginBottom:8}}><Input placeholder="Mot de passe" type="password" value={pass} onChange={e=>setPass(e.target.value)}/></div>
          <div style={{textAlign:"right", marginBottom:20}}>
            <span style={{color:G.acc, fontSize:12, cursor:"pointer"}}>Mot de passe oublié ?</span>
          </div>
          <Btn variant="primary" onClick={()=>{setUser(email.split("@")[0]||"Utilisateur"); setPage("Dashboard");}} style={{width:"100%", justifyContent:"center"}}>
            Se connecter
          </Btn>
          <div style={{display:"flex", gap:8, margin:"16px 0"}}>
            <hr style={{flex:1, border:`1px solid ${G.border}`}}/> <span style={{color:G.muted, fontSize:11}}>OU</span> <hr style={{flex:1, border:`1px solid ${G.border}`}}/>
          </div>
          <div style={{display:"flex", gap:8}}>
            <Btn variant="secondary" style={{flex:1, justifyContent:"center"}}>🌐 Google</Btn>
            <Btn variant="secondary" style={{flex:1, justifyContent:"center"}}>📘 Facebook</Btn>
          </div>
        </Card>
        <div style={{textAlign:"center", marginTop:20, color:G.muted, fontSize:13}}>
          Pas encore membre ?{" "}
          <span style={{color:G.acc, cursor:"pointer"}} onClick={()=>setPage("Register")}>Créer un compte</span>
        </div>
      </div>
    </div>
  );
}

function Register({ setPage, setUser }) {
  const [role, setRole] = useState("freelance");
  const [name, setName] = useState("");
  return (
    <div style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:`radial-gradient(ellipse 60% 60% at 50% 50%, ${G.acc}12 0%, transparent 70%)`
    }}>
      <div style={{width:420}}>
        <div style={{textAlign:"center", marginBottom:32}}>
          <div style={{fontFamily:"Syne", fontSize:28, fontWeight:800}}>Rejoindre WorkHome 🚀</div>
          <div style={{color:G.muted, marginTop:6}}>Créez votre compte gratuitement</div>
        </div>
        <Card>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20}}>
            {["freelance","recruteur"].map(r=>(
              <button key={r} onClick={()=>setRole(r)} style={{
                background: role===r ? (r==="freelance"?G.acc:G.acc2) : G.bg3,
                color: role===r ? "#000" : G.muted,
                border:`1px solid ${role===r?(r==="freelance"?G.acc:G.acc2):G.border2}`,
                padding:"12px", borderRadius:10, fontSize:13, fontWeight: role===r?700:400, transition:"all .2s"
              }}>{r==="freelance"?"💼 Je suis freelance":"🏢 Je recrute"}</button>
            ))}
          </div>
          {[["Prénom & Nom","name",setName],["Email","email",()=>{}],["Mot de passe","password",()=>{}],["Wilaya / Ville","text",()=>{}]].map(([p,t,s],i)=>(
            <div key={i} style={{marginBottom:10}}><Input placeholder={p} type={t}/></div>
          ))}
          {role==="freelance" && <div style={{marginBottom:10}}><Input placeholder="Vos compétences (ex: React, Design, Rédaction)"/></div>}
          <Btn variant="primary" onClick={()=>{setUser(name||"Nouveau membre"); setPage("Dashboard");}} style={{width:"100%", marginTop:8}}>
            Créer mon compte
          </Btn>
        </Card>
        <div style={{textAlign:"center", marginTop:20, color:G.muted, fontSize:13}}>
          Déjà membre ?{" "}
          <span style={{color:G.acc, cursor:"pointer"}} onClick={()=>setPage("Login")}>Se connecter</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── DASHBOARD ─────────────────────────── */
function Dashboard({ user, setPage }) {
  const [tab, setTab] = useState("candidatures");
  return (
    <div style={{paddingTop:80, padding:"80px 40px 60px"}}>
      <div style={{display:"flex", gap:16, alignItems:"center", marginBottom:36}}>
        <Avatar letter={user[0]} size={56}/>
        <div>
          <div style={{fontFamily:"Syne", fontSize:24, fontWeight:800}}>Bonjour, {user} 👋</div>
          <div style={{color:G.muted}}>Voici votre tableau de bord</div>
        </div>
        <Btn variant="ghost" small style={{marginLeft:"auto"}} onClick={()=>setPage("Profil")}>Voir mon profil public</Btn>
      </div>

      {/* Stats */}
      <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:32}}>
        {[["3","Candidatures","#00d4aa"],["1","En cours","#3b82f6"],["4.8★","Ma note","#f59e0b"],["15K","DA gagnés","#a855f7"]].map(([v,l,c])=>(
          <Card key={l} glow={c} style={{textAlign:"center"}}>
            <div style={{fontFamily:"Syne", fontSize:28, fontWeight:800, color:c}}>{v}</div>
            <div style={{color:G.muted, fontSize:12}}>{l}</div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div style={{display:"flex", gap:8, marginBottom:20}}>
        {["candidatures","offres sauvées","messages","paramètres"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{
            background: tab===t ? G.acc : G.bg3, color: tab===t ? "#000" : G.muted,
            border:`1px solid ${tab===t ? G.acc : G.border2}`,
            padding:"8px 16px", borderRadius:8, fontSize:12, textTransform:"capitalize", transition:"all .2s"
          }}>{t}</button>
        ))}
      </div>

      {tab==="candidatures" && (
        <div style={{display:"flex", flexDirection:"column", gap:10}}>
          {[["Développeur React.js","TechStart DZ","en attente","#f59e0b"],
            ["Designer UI/UX","Créatif Studio","accepté","#00d4aa"],
            ["Rédacteur","MediaAlgeria","refusé","#ff4d4d"]].map(([t,c,s,col])=>(
            <Card key={t} style={{display:"flex", alignItems:"center", gap:16}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{t}</div>
                <div style={{color:G.muted, fontSize:12}}>{c}</div>
              </div>
              <Tag text={s} color={col}/>
              <Btn variant="ghost" small>Détails</Btn>
            </Card>
          ))}
        </div>
      )}
      {tab==="offres sauvées" && (
        <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14}}>
          {JOBS.slice(0,3).map(j=>(
            <Card key={j.id} glow={j.color}>
              <div style={{fontWeight:600, marginBottom:6}}>{j.title}</div>
              <div style={{color:G.muted, fontSize:12, marginBottom:10}}>{j.company}</div>
              <div style={{color:j.color, fontWeight:700}}>{j.salary} DA/h</div>
            </Card>
          ))}
        </div>
      )}
      {tab==="messages" && (
        <div style={{display:"flex", flexDirection:"column", gap:10}}>
          {[["TechStart DZ","Bonjour, votre profil nous intéresse...","10:30","M"],
            ["Créatif Studio","Quand pouvez-vous commencer ?","hier","C"],
            ["MediaAlgeria","Merci pour votre candidature.","2j","M"]].map(([f,t,ti,l])=>(
            <Card key={f} style={{display:"flex", gap:12, alignItems:"center", cursor:"pointer"}}>
              <Avatar letter={l} size={36}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:600, fontSize:13}}>{f}</div>
                <div style={{color:G.muted, fontSize:12}}>{t}</div>
              </div>
              <span style={{color:G.muted, fontSize:11}}>{ti}</span>
            </Card>
          ))}
        </div>
      )}
      {tab==="paramètres" && (
        <Card style={{maxWidth:500}}>
          <div style={{fontWeight:700, marginBottom:20}}>Paramètres du compte</div>
          {["Nom complet","Email","Téléphone","Wilaya"].map(f=>(
            <div key={f} style={{marginBottom:12}}>
              <div style={{color:G.muted, fontSize:11, marginBottom:4}}>{f}</div>
              <Input placeholder={f}/>
            </div>
          ))}
          <Btn variant="primary" style={{marginTop:10}}>Sauvegarder</Btn>
        </Card>
      )}
    </div>
  );
}

/* ─────────────────────────── ADMIN ─────────────────────────── */
function Admin() {
  const [tab, setTab] = useState("offres");
  const [offers, setOffers] = useState(JOBS);
  const [users, setUsers] = useState([
    {name:"Amira Benali", type:"freelance", status:"actif", avatar:"A"},
    {name:"Karim Mansouri", type:"recruteur", status:"actif", avatar:"K"},
    {name:"Spam User", type:"freelance", status:"actif", avatar:"S"},
  ]);
  const [signals, setSignals] = useState([
    {type:"Avis suspect", msg:"Note artificielle détectée sur l'offre #3", count:3, color:"#ff4d4d"},
    {type:"Message forum", msg:"Contenu inapproprié signalé dans le forum Conseils", count:2, color:"#f59e0b"},
  ]);

  return (
    <div style={{paddingTop:80, padding:"80px 40px 60px"}}>
      <div style={{display:"flex", alignItems:"center", gap:12, marginBottom:8}}>
        <div style={{
          background:`linear-gradient(135deg,${G.acc2},#d97706)`,
          width:40, height:40, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20
        }}>⚙️</div>
        <div>
          <h1 style={{fontFamily:"Syne", fontSize:28, fontWeight:800}}>Panel Administration</h1>
          <div style={{color:G.muted, fontSize:12}}>Gestion complète de la plateforme</div>
        </div>
      </div>

      {/* KPIs */}
      <div style={{display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12, margin:"28px 0 28px"}}>
        {[["1.2K","Utilisateurs","#00d4aa"],["342","Offres actives","#3b82f6"],["18","Signalements","#ff4d4d"],["148","Topics forum","#a855f7"],["4.7★","Note globale","#f59e0b"]].map(([v,l,c])=>(
          <Card key={l} glow={c} style={{textAlign:"center", padding:16}}>
            <div style={{fontFamily:"Syne", fontSize:22, fontWeight:800, color:c}}>{v}</div>
            <div style={{color:G.muted, fontSize:11}}>{l}</div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div style={{display:"flex", gap:8, marginBottom:24}}>
        {["offres","utilisateurs","signalements","catégories"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{
            background: tab===t ? G.acc2 : G.bg3, color: tab===t ? "#fff" : G.muted,
            border:`1px solid ${tab===t ? G.acc2 : G.border2}`,
            padding:"8px 18px", borderRadius:8, fontSize:12, textTransform:"capitalize", transition:"all .2s"
          }}>{t}</button>
        ))}
      </div>

      {tab==="offres" && (
        <div>
          <div style={{display:"flex", justifyContent:"space-between", marginBottom:16}}>
            <div style={{fontWeight:700}}>Toutes les offres ({offers.length})</div>
            <Btn variant="success" small>+ Nouvelle offre</Btn>
          </div>
          {offers.map(j=>(
            <Card key={j.id} style={{marginBottom:10, display:"flex", alignItems:"center", gap:16}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{j.title}</div>
                <div style={{color:G.muted, fontSize:12}}>{j.company} · {j.cat}</div>
              </div>
              <Tag text="actif" color={G.acc}/>
              <div style={{display:"flex", gap:8}}>
                <Btn variant="secondary" small>✏️ Modifier</Btn>
                <Btn variant="danger" small onClick={()=>setOffers(o=>o.filter(x=>x.id!==j.id))}>🗑️</Btn>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab==="utilisateurs" && (
        <div>
          {users.map((u,i)=>(
            <Card key={i} style={{marginBottom:10, display:"flex", alignItems:"center", gap:14}}>
              <Avatar letter={u.avatar}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{u.name}</div>
                <Tag text={u.type} color={u.type==="freelance"?G.acc:G.acc2}/>
              </div>
              <Tag text={u.status} color={G.acc}/>
              <Btn variant="danger" small onClick={()=>setUsers(us=>us.map((x,j)=>j===i?{...x,status:"banni"}:x))}>
                🚫 Bannir
              </Btn>
            </Card>
          ))}
        </div>
      )}

      {tab==="signalements" && (
        <div>
          {signals.map((s,i)=>(
            <Card key={i} style={{marginBottom:12, borderLeft:`3px solid ${s.color}`}}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8}}>
                <div>
                  <div style={{fontWeight:700, color:s.color}}>{s.type}</div>
                  <div style={{color:G.light, fontSize:13, marginTop:4}}>{s.msg}</div>
                  <div style={{color:G.muted, fontSize:11, marginTop:4}}>Signalé {s.count} fois</div>
                </div>
              </div>
              <div style={{display:"flex", gap:8}}>
                <Btn variant="success" small>✓ Ignorer</Btn>
                <Btn variant="danger" small onClick={()=>setSignals(ss=>ss.filter((_,j)=>j!==i))}>🗑️ Supprimer</Btn>
              </div>
            </Card>
          ))}
          {signals.length===0 && <Card><div style={{textAlign:"center", color:G.acc, padding:20}}>✅ Aucun signalement en cours</div></Card>}
        </div>
      )}

      {tab==="catégories" && (
        <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14}}>
          {CATS.map(c=>(
            <Card key={c.name} glow={c.color} style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              <div>
                <div style={{fontSize:20}}>{c.icon}</div>
                <div style={{fontWeight:600, marginTop:6}}>{c.name}</div>
                <div style={{color:c.color, fontSize:12}}>{c.count} offres</div>
              </div>
              <div style={{display:"flex", flexDirection:"column", gap:6}}>
                <Btn variant="secondary" small>✏️</Btn>
                <Btn variant="danger" small>🗑️</Btn>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────── MAPS ─────────────────────────── */
function Maps() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("freelances");
  const [hover, setHover] = useState(null);

  // Algeria bounding box approx: lng -9 to 12, lat 19 to 38
  // We project onto a 700x500 SVG
  const project = (lat, lng) => {
    const x = ((lng + 9) / 21) * 660 + 20;
    const y = ((38 - lat) / 19) * 460 + 20;
    return { x, y };
  };

  const maxVal = Math.max(...WILAYAS.map(w => filter==="freelances" ? w.freelances : w.jobs));

  return (
    <div style={{ paddingTop: 80, padding: "80px 40px 100px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
        <div>
          <h1 style={{ fontFamily:"Syne", fontSize:32, fontWeight:800, marginBottom:6 }}>
            Carte <span style={{ color:"#06b6d4" }}>interactive</span>
          </h1>
          <p style={{ color:G.muted }}>Répartition des freelances et offres par wilaya en Algérie</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {["freelances","offres"].map(f => (
            <button key={f} onClick={()=>setFilter(f)} style={{
              background: filter===f ? G.acc : G.bg3,
              color: filter===f ? "#fff" : G.muted,
              border:`1px solid ${filter===f ? G.acc : G.border2}`,
              padding:"8px 20px", borderRadius:10, fontSize:13, fontWeight: filter===f?700:400, transition:"all .2s", textTransform:"capitalize"
            }}>{filter===f ? "●" : "○"} {f}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:20, marginTop:28 }}>
        {/* Map SVG */}
        <Card style={{ padding:0, overflow:"hidden", position:"relative" }} glow="${G.acc}">
          <div style={{
            background:`linear-gradient(160deg, #f0f0f8 0%, #eeeef8 50%, #f0f0f4 100%)`,
            borderRadius:16, padding:16, minHeight:520, position:"relative"
          }}>
            {/* Grid lines */}
            <svg width="100%" viewBox="0 0 700 500" style={{ position:"absolute", top:0, left:0, opacity:0.12 }}>
              {[0,1,2,3,4,5,6].map(i=>(
                <line key={`v${i}`} x1={i*116} y1={0} x2={i*116} y2={500} stroke="#6A69E0" strokeWidth="0.5"/>
              ))}
              {[0,1,2,3,4].map(i=>(
                <line key={`h${i}`} x1={0} y1={i*125} x2={700} y2={i*125} stroke="#6A69E0" strokeWidth="0.5"/>
              ))}
            </svg>

            {/* Algeria outline (simplified polygon) */}
            <svg width="100%" viewBox="0 0 700 500" style={{ position:"absolute", top:0, left:0 }}>
              <defs>
                <radialGradient id="mapglow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#6A69E0" stopOpacity="0.05"/>
                  <stop offset="100%" stopColor="#6A69E0" stopOpacity="0"/>
                </radialGradient>
              </defs>
              {/* Simplified Algeria shape */}
              <polygon
                points="120,30 280,20 420,25 520,40 600,80 640,150 650,220 620,300 580,380 520,440 440,480 360,490 280,480 200,460 130,420 80,360 50,280 40,200 60,120 90,60"
                fill="url(#mapglow)" stroke="#6A69E020" strokeWidth="1.5"
              />
              {/* Connecting lines between wilayas */}
              {WILAYAS.map((w,i) => {
                if (i===0) return null;
                const a = project(WILAYAS[0].lat, WILAYAS[0].lng);
                const b = project(w.lat, w.lng);
                return <line key={w.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#6A69E020" strokeWidth="1"/>;
              })}
              {/* Wilaya dots */}
              {WILAYAS.map(w => {
                const { x, y } = project(w.lat, w.lng);
                const val = filter==="freelances" ? w.freelances : w.jobs;
                const r = 8 + (val / maxVal) * 22;
                const isHov = hover===w.id;
                const isSel = selected?.id===w.id;
                return (
                  <g key={w.id} style={{ cursor:"pointer" }}
                    onClick={() => setSelected(w)}
                    onMouseEnter={() => setHover(w.id)}
                    onMouseLeave={() => setHover(null)}>
                    {/* Pulse ring */}
                    <circle cx={x} cy={y} r={r+6} fill="none" stroke={w.color} strokeWidth="1" opacity={isSel?0.6:0.2}/>
                    {/* Main dot */}
                    <circle cx={x} cy={y} r={r}
                      fill={isSel||isHov ? w.color : `${w.color}60`}
                      stroke={w.color} strokeWidth={isSel?2:1}
                      style={{ transition:"all .2s" }}
                    />
                    {/* Value label */}
                    <text x={x} y={y+1} textAnchor="middle" dominantBaseline="middle"
                      fill={isSel||isHov ? "#000" : w.color}
                      fontSize={r > 20 ? 11 : 9} fontWeight="700" fontFamily="DM Sans">
                      {val}
                    </text>
                    {/* City name */}
                    <text x={x} y={y + r + 12} textAnchor="middle"
                      fill={isHov||isSel ? "#f0f0f8" : "#888899"}
                      fontSize="10" fontFamily="DM Sans" fontWeight={isSel?"700":"400"}>
                      {w.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Legend */}
            <div style={{
              position:"absolute", bottom:16, left:16,
              background:"rgba(255,255,255,0.92)", border:`1px solid ${G.border2}`,
              borderRadius:10, padding:"10px 14px", fontSize:11, color:G.muted
            }}>
              <div style={{ color:"#6A69E0", fontWeight:700, marginBottom:6 }}>Légende</div>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:"#06b6d4" }}/>
                Grande concentration
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:"#06b6d460" }}/>
                Faible concentration
              </div>
            </div>

            {/* Compass */}
            <div style={{
              position:"absolute", top:16, right:16,
              background:"rgba(255,255,255,0.92)", border:`1px solid ${G.border2}`,
              borderRadius:10, padding:"8px 12px", fontSize:11, color:G.muted, textAlign:"center"
            }}>
              <div style={{ fontSize:18 }}>🧭</div>
              <div>N</div>
            </div>
          </div>
        </Card>

        {/* Side panel */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {/* Total stats */}
          <Card glow="${G.acc}">
            <div style={{ fontWeight:700, marginBottom:14, color:"#06b6d4" }}>📊 Statistiques nationales</div>
            {[
              ["Total freelances", WILAYAS.reduce((s,w)=>s+w.freelances,0), "#00d4aa"],
              ["Total offres", WILAYAS.reduce((s,w)=>s+w.jobs,0), "#ff6b35"],
              ["Wilayas actives", WILAYAS.length, "#a855f7"],
            ].map(([l,v,c]) => (
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                <span style={{ color:G.muted, fontSize:12 }}>{l}</span>
                <span style={{ fontFamily:"Syne", fontWeight:800, color:c, fontSize:16 }}>{v.toLocaleString()}</span>
              </div>
            ))}
          </Card>

          {/* Selected wilaya */}
          {selected ? (
            <Card glow={selected.color} style={{ border:`1px solid ${selected.color}44` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div style={{ fontFamily:"Syne", fontWeight:800, fontSize:18 }}>{selected.name}</div>
                <button onClick={()=>setSelected(null)} style={{
                  background:"transparent", border:"none", color:G.muted, fontSize:16
                }}>✕</button>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                <div style={{ background:`${selected.color}15`, borderRadius:10, padding:"10px", textAlign:"center" }}>
                  <div style={{ fontFamily:"Syne", fontSize:22, fontWeight:800, color:selected.color }}>{selected.freelances}</div>
                  <div style={{ color:G.muted, fontSize:10 }}>Freelances</div>
                </div>
                <div style={{ background:`${G.acc2}15`, borderRadius:10, padding:"10px", textAlign:"center" }}>
                  <div style={{ fontFamily:"Syne", fontSize:22, fontWeight:800, color:G.acc2 }}>{selected.jobs}</div>
                  <div style={{ color:G.muted, fontSize:10 }}>Offres actives</div>
                </div>
              </div>
              <Btn variant="primary" style={{ width:"100%", background:`linear-gradient(135deg,${selected.color},${selected.color}bb)` }}
                onClick={()=>{}}>
                Voir les offres à {selected.name}
              </Btn>
            </Card>
          ) : (
            <Card style={{ textAlign:"center", padding:24 }}>
              <div style={{ fontSize:32, marginBottom:8 }}>🗺️</div>
              <div style={{ color:G.muted, fontSize:13 }}>Cliquez sur une wilaya pour voir ses détails</div>
            </Card>
          )}

          {/* Top wilayas ranking */}
          <Card>
            <div style={{ fontWeight:700, marginBottom:12, fontSize:13 }}>
              🏆 Top wilayas — {filter}
            </div>
            {[...WILAYAS]
              .sort((a,b) => (filter==="freelances" ? b.freelances-a.freelances : b.jobs-a.jobs))
              .slice(0,5)
              .map((w,i) => {
                const val = filter==="freelances" ? w.freelances : w.jobs;
                const pct = Math.round((val/maxVal)*100);
                return (
                  <div key={w.id} style={{ marginBottom:10, cursor:"pointer" }} onClick={()=>setSelected(w)}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                        <span style={{ fontFamily:"Syne", fontWeight:800, color:w.color, fontSize:13 }}>#{i+1}</span>
                        <span style={{ fontSize:12 }}>{w.name}</span>
                      </div>
                      <span style={{ color:w.color, fontWeight:700, fontSize:12 }}>{val}</span>
                    </div>
                    <div style={{ background:"#fff", borderRadius:4, height:4, overflow:"hidden" }}>
                      <div style={{ width:`${pct}%`, height:"100%", background:w.color, borderRadius:4, transition:"width .5s" }}/>
                    </div>
                  </div>
                );
              })}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── HISTORIQUE ─────────────────────────── */
function Historique({ user }) {
  const [filter, setFilter] = useState("tout");
  const [search, setSearch] = useState("");

  const filters = [
    { key:"tout",         label:"Tout",           icon:"📋" },
    { key:"candidature",  label:"Candidatures",   icon:"📨" },
    { key:"paiement",     label:"Paiements",      icon:"💰" },
    { key:"message",      label:"Messages",       icon:"💬" },
    { key:"forum",        label:"Forum",          icon:"🗨️" },
    { key:"avis",         label:"Avis",           icon:"⭐" },
  ];

  const filtered = HISTORY_DATA.filter(h => {
    const matchFilter = filter==="tout" || h.type===filter;
    const matchSearch = !search || h.title.toLowerCase().includes(search.toLowerCase()) || h.detail.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  // Group by date period
  const groups = filtered.reduce((acc, h) => {
    const key = h.date.startsWith("Aujourd") ? "Aujourd'hui"
              : h.date.startsWith("Hier") ? "Hier"
              : h.date.includes("jours") ? "Cette semaine"
              : "Plus ancien";
    if (!acc[key]) acc[key] = [];
    acc[key].push(h);
    return acc;
  }, {});

  const totalPaid = HISTORY_DATA.filter(h=>h.type==="paiement").reduce((s,h)=>{
    const m = h.detail.match(/(\d[\d\s]*)\s*DA/);
    return s + (m ? parseInt(m[1].replace(/\s/g,"")) : 0);
  }, 0);

  const statusColor = { "en attente":"#f59e0b", "accepté":"#00d4aa", "refusé":"#ff4d4d", "reçu":"#00d4aa", "publié":"#a855f7", "fait":"#3b82f6", "non lu":"#ff6b35" };

  return (
    <div style={{ paddingTop:80, padding:"80px 40px 100px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
        <div>
          <h1 style={{ fontFamily:"Syne", fontSize:32, fontWeight:800, marginBottom:6 }}>
            Historique <span style={{ color:G.acc3 }}>d'activité</span>
          </h1>
          <p style={{ color:G.muted }}>Toutes vos actions sur WorkHome</p>
        </div>
        <Btn variant="ghost" small>Exporter CSV ↓</Btn>
      </div>

      {/* Summary cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, margin:"28px 0 32px" }}>
        {[
          ["📨", "Candidatures", HISTORY_DATA.filter(h=>h.type==="candidature").length, G.acc],
          ["✅", "Acceptées",   HISTORY_DATA.filter(h=>h.status==="accepté").length,     "#00d4aa"],
          ["💰", "Gains totaux",`${totalPaid.toLocaleString()} DA`,                       "#f59e0b"],
          ["📊", "Activités",   HISTORY_DATA.length,                                      G.acc3],
        ].map(([icon,label,val,color]) => (
          <Card key={label} glow={color} style={{ textAlign:"center" }}>
            <div style={{ fontSize:24, marginBottom:6 }}>{icon}</div>
            <div style={{ fontFamily:"Syne", fontSize:20, fontWeight:800, color }}>{val}</div>
            <div style={{ color:G.muted, fontSize:12 }}>{label}</div>
          </Card>
        ))}
      </div>

      {/* Chart — activity timeline (bar chart) */}
      <Card glow={G.acc3} style={{ marginBottom:28 }}>
        <div style={{ fontWeight:700, marginBottom:16 }}>📈 Activité des 7 derniers jours</div>
        <div style={{ display:"flex", gap:6, alignItems:"flex-end", height:80 }}>
          {["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map((day,i) => {
            const h = [20,45,30,70,85,55,40][i];
            const colors = ["#00d4aa","#a855f7","#ff6b35","#3b82f6","#00d4aa","#f59e0b","#a855f7"];
            return (
              <div key={day} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div style={{
                  width:"100%", height:`${h}%`, background:colors[i],
                  borderRadius:"4px 4px 0 0", opacity:0.8, minHeight:4, transition:"height .4s"
                }}/>
                <span style={{ fontSize:10, color:G.muted }}>{day}</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Search + Filter bar */}
      <div style={{ display:"flex", gap:10, marginBottom:24, flexWrap:"wrap", alignItems:"center" }}>
        <div style={{
          display:"flex", alignItems:"center", gap:8, flex:1, minWidth:200,
          background:"#fff", border:`1px solid ${G.border2}`, borderRadius:10, padding:"0 14px"
        }}>
          <span style={{ color:G.muted }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Rechercher dans l'historique..."
            style={{ flex:1, background:"transparent", border:"none", color:G.text, fontSize:13, padding:"10px 0" }}
          />
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {filters.map(f => (
            <button key={f.key} onClick={()=>setFilter(f.key)} style={{
              background: filter===f.key ? G.acc3 : G.bg3,
              color: filter===f.key ? "#fff" : G.muted,
              border:`1px solid ${filter===f.key ? G.acc3 : G.border2}`,
              padding:"8px 14px", borderRadius:10, fontSize:12, transition:"all .2s",
              display:"flex", alignItems:"center", gap:5
            }}>{f.icon} {f.label}</button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      {Object.keys(groups).map(groupKey => (
        <div key={groupKey} style={{ marginBottom:28 }}>
          <div style={{
            display:"flex", alignItems:"center", gap:10, marginBottom:14
          }}>
            <div style={{ height:1, flex:1, background:G.border }}/>
            <span style={{
              background:"#F0F0F8", border:`1px solid ${G.border2}`,
              borderRadius:20, padding:"4px 14px", fontSize:11, color:G.muted, fontWeight:600
            }}>{groupKey}</span>
            <div style={{ height:1, flex:1, background:G.border }}/>
          </div>

          <div style={{ position:"relative", paddingLeft:32 }}>
            {/* Vertical timeline line */}
            <div style={{
              position:"absolute", left:11, top:0, bottom:0,
              width:2, background:`linear-gradient(to bottom, ${G.acc}60, transparent)`
            }}/>

            {groups[groupKey].map((item, idx) => (
              <div key={item.id} style={{ position:"relative", marginBottom:12 }}>
                {/* Dot */}
                <div style={{
                  position:"absolute", left:-21, top:16,
                  width:14, height:14, borderRadius:"50%",
                  background:`${item.color}30`, border:`2px solid ${item.color}`,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:7
                }}/>

                <Card style={{ transition:"all .2s" }}>
                  <div style={{ display:"flex", gap:14, alignItems:"center" }}>
                    {/* Icon */}
                    <div style={{
                      width:44, height:44, borderRadius:12, flexShrink:0,
                      background:`${item.color}18`, border:`1px solid ${item.color}40`,
                      display:"flex", alignItems:"center", justifyContent:"center", fontSize:20
                    }}>{item.icon}</div>

                    {/* Content */}
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:3 }}>
                        <span style={{ fontWeight:600, fontSize:14 }}>{item.title}</span>
                        <span style={{
                          background:`${statusColor[item.status]||G.muted}18`,
                          color: statusColor[item.status]||G.muted,
                          border:`1px solid ${statusColor[item.status]||G.muted}40`,
                          fontSize:10, padding:"2px 8px", borderRadius:20, fontWeight:600
                        }}>{item.status}</span>
                      </div>
                      <div style={{ color:G.muted, fontSize:12 }}>{item.detail}</div>
                    </div>

                    {/* Time */}
                    <div style={{ color:G.muted, fontSize:11, textAlign:"right", flexShrink:0 }}>
                      {item.date.split(",")[1]||item.date}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <Card style={{ textAlign:"center", padding:40 }}>
          <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
          <div style={{ color:G.muted }}>Aucune activité trouvée</div>
        </Card>
      )}
    </div>
  );
}

/* ─────────────────────────── MAINTENANCE DATA ─────────────────────────── */
const WILAYAS_DZ = ["Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar","Blida","Bouira","Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Alger","Djelfa","Jijel","Sétif","Saïda","Skikda","Sidi Bel Abbès","Annaba","Guelma","Constantine","Médéa","Mostaganem","M'Sila","Mascara","Ouargla","Oran","El Bayadh","Illizi","Bordj Bou Arréridj","Boumerdès","El Tarf","Tindouf","Tissemsilt","El Oued","Khenchela","Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma","Aïn Témouchent","Ghardaïa","Relizane"];

const TECH_CATS = [
  { name:"Ménage",        icon:"🧹", color:"#10b981" },
  { name:"Plomberie",     icon:"🔧", color:"#3b82f6" },
  { name:"Électricité",   icon:"⚡", color:"#f59e0b" },
  { name:"Jardinage",     icon:"🌿", color:"#22c55e" },
  { name:"Serrurerie",    icon:"🔑", color:"#8b5cf6" },
  { name:"Chauffage",     icon:"🔥", color:"#ef4444" },
  { name:"Électroménager",icon:"🖥️", color:"#06b6d4" },
  { name:"WiFi & Réseau", icon:"📶", color:"#6A69E0" },
  { name:"Peinture",      icon:"🎨", color:"#ec4899" },
  { name:"Climatisation", icon:"❄️", color:"#0ea5e9" },
];

const TECHNICIANS = [
  { id:1, name:"Karim M.", cat:"Plomberie",      price:2500, rating:4.9, reviews:127, wilaya:"Alger",     img:"👨‍🔧", badge:"Top" },
  { id:2, name:"Ali T.",   cat:"Électricité",    price:3000, rating:4.8, reviews:89,  wilaya:"Oran",      img:"👷",   badge:"Pro" },
  { id:3, name:"Mehdi L.", cat:"Électroménager", price:1800, rating:4.7, reviews:64,  wilaya:"Constantine",img:"🧑‍🔧", badge:"" },
  { id:4, name:"Sara C.",  cat:"Ménage",         price:1200, rating:4.9, reviews:203, wilaya:"Alger",     img:"👩‍🔧", badge:"Top" },
  { id:5, name:"Youcef R.",cat:"Jardinage",      price:1500, rating:4.6, reviews:41,  wilaya:"Blida",     img:"👨‍🌾", badge:"" },
];

/* ─────────────────────────── PAGE CHOIX PROFIL ─────────────────────────── */
const DOMAINES = [
  { key:"Plombier",       icon:"🔧", label:"Plombier",         desc:"Fuites, installations, réparations",  color:"#3b82f6" },
  { key:"Électricien",    icon:"⚡", label:"Électricien",      desc:"Pannes, installations électriques",   color:"#f59e0b" },
  { key:"Enseignant",     icon:"📚", label:"Enseignant",       desc:"Cours particuliers, soutien scolaire", color:"#8b5cf6" },
  { key:"Ménage",         icon:"🧹", label:"Agent de ménage",  desc:"Nettoyage, entretien à domicile",     color:"#10b981" },
  { key:"Jardinier",      icon:"🌿", label:"Jardinier",        desc:"Taille, arrosage, entretien espaces", color:"#22c55e" },
  { key:"Peintre",        icon:"🎨", label:"Peintre",          desc:"Peinture intérieure et extérieure",   color:"#ec4899" },
  { key:"Cuisinier",      icon:"👨‍🍳", label:"Cuisinier",       desc:"Repas à domicile, traiteur",          color:"#ff6b35" },
  { key:"Informatique",   icon:"💻", label:"Informaticien",    desc:"Dépannage PC, réseau, WiFi",          color:"#6A69E0" },
  { key:"Climatisation",  icon:"❄️", label:"Climatisation",   desc:"Installation, entretien, réparation", color:"#06b6d4" },
  { key:"Serrurerie",     icon:"🔑", label:"Serrurier",        desc:"Ouverture, installation de serrures", color:"#d97706" },
  { key:"Coiffure",       icon:"💇", label:"Coiffeur/se",      desc:"Coiffure à domicile, soins",          color:"#e879f9" },
  { key:"Autre",          icon:"✨", label:"Autre domaine",    desc:"Décrivez votre activité",             color:"#9898A8" },
];

function ChoixProfil({ setPage, setUser }) {
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState(1); // 1=choix domaine, 2=inscription

  if (step === 2 && selected) {
    return <RegisterMaintenance setPage={setPage} setUser={setUser} domaine={selected}/>;
  }

  const dom = DOMAINES.find(d => d.key === selected);

  return (
    <div style={{
      minHeight:"100vh", background:"#fff",
      display:"flex", flexDirection:"column", alignItems:"center",
      padding:"40px 24px 60px"
    }}>
      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8, cursor:"pointer" }}
        onClick={()=>setPage("Accueil")}>
        <div style={{
          width:36, height:36, borderRadius:10,
          background:"linear-gradient(135deg,#10b981,#059669)",
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:18
        }}>🔧</div>
        <span style={{ fontFamily:"Syne", fontWeight:800, fontSize:19 }}>
          Work<span style={{color:"#10b981"}}>Home</span>
        </span>
      </div>

      {/* Progress */}
      <div style={{ display:"flex", gap:8, marginBottom:36, marginTop:8 }}>
        <div style={{
          width:8, height:8, borderRadius:"50%",
          background: step>=1 ? "#10b981" : "#e5e7eb"
        }}/>
        <div style={{
          width:8, height:8, borderRadius:"50%",
          background: step>=2 ? "#10b981" : "#e5e7eb"
        }}/>
      </div>

      <h1 style={{
        fontFamily:"Syne", fontSize:28, fontWeight:800,
        color:"#1a2e1a", marginBottom:8, textAlign:"center"
      }}>
        Quel est votre domaine ?
      </h1>
      <p style={{ color:"#9898A8", fontSize:14, marginBottom:36, textAlign:"center" }}>
        Sélectionnez votre activité pour créer votre profil
      </p>

      {/* Domaines grid */}
      <div style={{
        display:"grid", gridTemplateColumns:"repeat(4,1fr)",
        gap:12, width:"100%", maxWidth:760, marginBottom:32
      }}>
        {DOMAINES.map(d => (
          <div key={d.key} onClick={()=>setSelected(d.key)} style={{
            border: selected===d.key ? `2px solid ${d.color}` : "1.5px solid #e5e7eb",
            borderRadius:16, padding:"18px 14px", cursor:"pointer",
            background: selected===d.key ? `${d.color}0d` : "#fff",
            transition:"all .2s", textAlign:"center", position:"relative",
            boxShadow: selected===d.key ? `0 4px 20px ${d.color}25` : "0 2px 8px rgba(0,0,0,0.04)"
          }}>
            {/* Checkmark */}
            {selected===d.key && (
              <div style={{
                position:"absolute", top:10, right:10,
                width:22, height:22, borderRadius:"50%",
                background:d.color, display:"flex",
                alignItems:"center", justifyContent:"center",
                color:"#fff", fontSize:12, fontWeight:700
              }}>✓</div>
            )}
            <div style={{ fontSize:32, marginBottom:10 }}>{d.icon}</div>
            <div style={{
              fontWeight:700, fontSize:13, color:"#1a2e1a",
              marginBottom:4
            }}>{d.label}</div>
            <div style={{
              fontSize:10, color:"#9898A8", lineHeight:1.5
            }}>{d.desc}</div>
          </div>
        ))}
      </div>

      {/* Selected info banner */}
      {selected && dom && (
        <div style={{
          display:"flex", alignItems:"center", gap:12,
          background:`${dom.color}0d`, border:`1.5px solid ${dom.color}40`,
          borderRadius:12, padding:"12px 20px", marginBottom:24,
          width:"100%", maxWidth:760
        }}>
          <span style={{ fontSize:24 }}>{dom.icon}</span>
          <div>
            <div style={{ fontWeight:700, fontSize:14, color:"#1a2e1a" }}>
              {dom.label} sélectionné
            </div>
            <div style={{ fontSize:12, color:"#9898A8" }}>{dom.desc}</div>
          </div>
          <div style={{ marginLeft:"auto" }}>
            <span style={{
              background:dom.color, color:"#fff",
              fontSize:10, padding:"3px 10px", borderRadius:20, fontWeight:700
            }}>✓ Sélectionné</span>
          </div>
        </div>
      )}

      {/* Continue button */}
      <button
        onClick={()=>{ if(selected) setStep(2); }}
        style={{
          width:"100%", maxWidth:760,
          background: selected ? "linear-gradient(135deg,#10b981,#059669)" : "#e5e7eb",
          color: selected ? "#fff" : "#9898A8",
          border:"none", padding:"16px", borderRadius:12,
          fontSize:15, fontWeight:700,
          cursor: selected ? "pointer" : "not-allowed",
          transition:"all .2s",
          boxShadow: selected ? "0 8px 24px rgba(16,185,129,0.3)" : "none",
          marginBottom:16
        }}>
        {selected ? `Continuer comme ${dom?.label} →` : "Choisissez votre domaine"}
      </button>

      <div style={{ color:"#9898A8", fontSize:13 }}>
        Déjà un compte ?{" "}
        <span onClick={()=>setPage("Login")}
          style={{ color:"#10b981", cursor:"pointer", fontWeight:600 }}>
          Se connecter
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────── REGISTER MAINTENANCE ─────────────────────────── */
function RegisterMaintenance({ setPage, setUser, domaine }) {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [wilaya, setWilaya] = useState("Adrar");
  const [newsletter, setNewsletter] = useState(true);
  const [cgu, setCgu] = useState(false);

  const handleSubmit = () => {
    if (!prenom || !nom || !email || !pass || !cgu) return;
    setUser(prenom);
    setPage("Dashboard");
  };

  return (
    <div style={{ minHeight:"100vh", background:"#fff", padding:"40px 24px", display:"flex", flexDirection:"column", alignItems:"center" }}>
      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:32 }}>
        <div style={{ fontSize:24 }}>🔧</div>
        <span style={{ fontFamily:"Syne", fontWeight:800, fontSize:20 }}>
          <span style={{ color:"#2F2F2F" }}>Work</span>
          <span style={{ color:"#10b981" }}>Home</span>
        </span>
      </div>

      <div style={{ width:"100%", maxWidth:520 }}>
        {/* Domaine badge */}
        {domaine && (()=>{
          const d = DOMAINES.find(x=>x.key===domaine);
          return d ? (
            <div style={{
              display:"flex", alignItems:"center", gap:10,
              background:`${d.color}0d`, border:`1.5px solid ${d.color}40`,
              borderRadius:12, padding:"10px 16px", marginBottom:20
            }}>
              <span style={{fontSize:22}}>{d.icon}</span>
              <div>
                <div style={{fontWeight:700, fontSize:13, color:"#1a2e1a"}}>{d.label}</div>
                <div style={{fontSize:11, color:"#9898A8"}}>Votre domaine sélectionné</div>
              </div>
              <button onClick={()=>setPage("ChoixProfil")} style={{
                marginLeft:"auto", background:"transparent", border:"none",
                color:"#9898A8", fontSize:11, cursor:"pointer", textDecoration:"underline"
              }}>Changer</button>
            </div>
          ) : null;
        })()}

        <h1 style={{ fontFamily:"Syne", fontSize:22, fontWeight:800, marginBottom:20, color:"#2F2F2F" }}>
          Créez votre profil {domaine ? `de ${DOMAINES.find(x=>x.key===domaine)?.label}` : ""}
        </h1>

        {/* Social buttons */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
          <button style={{
            border:"1.5px solid #d1d5db", borderRadius:10, padding:"12px",
            background:"#fff", fontWeight:600, fontSize:13, cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center", gap:8
          }}>🍎 Continuer avec Apple</button>
          <button style={{
            border:"none", borderRadius:10, padding:"12px",
            background:"#4285F4", color:"#fff", fontWeight:600, fontSize:13, cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center", gap:8
          }}>G Continuer avec Google</button>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
          <hr style={{ flex:1, border:"1px solid #e5e7eb" }}/>
          <span style={{ color:"#9898A8", fontSize:13 }}>ou</span>
          <hr style={{ flex:1, border:"1px solid #e5e7eb" }}/>
        </div>

        {/* Name fields */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
          <div>
            <label style={{ fontSize:13, fontWeight:600, color:"#2F2F2F", display:"block", marginBottom:6 }}>Prénom</label>
            <input value={prenom} onChange={e=>setPrenom(e.target.value)}
              style={{ width:"100%", border:"1.5px solid #d1d5db", borderRadius:9, padding:"11px 13px", fontSize:13, color:"#2F2F2F" }}
            />
          </div>
          <div>
            <label style={{ fontSize:13, fontWeight:600, color:"#2F2F2F", display:"block", marginBottom:6 }}>Nom</label>
            <input value={nom} onChange={e=>setNom(e.target.value)}
              style={{ width:"100%", border:"1.5px solid #d1d5db", borderRadius:9, padding:"11px 13px", fontSize:13, color:"#2F2F2F" }}
            />
          </div>
        </div>

        {/* Email */}
        <div style={{ marginBottom:14 }}>
          <label style={{ fontSize:13, fontWeight:600, color:"#2F2F2F", display:"block", marginBottom:6 }}>Adresse e-mail</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
            style={{ width:"100%", border:"1.5px solid #d1d5db", borderRadius:9, padding:"11px 13px", fontSize:13, color:"#2F2F2F" }}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom:14 }}>
          <label style={{ fontSize:13, fontWeight:600, color:"#2F2F2F", display:"block", marginBottom:6 }}>Mot de passe</label>
          <div style={{ position:"relative" }}>
            <input type={showPass ? "text" : "password"} value={pass} onChange={e=>setPass(e.target.value)}
              placeholder="Mot de passe (8 caractères minimum)"
              style={{ width:"100%", border:"1.5px solid #d1d5db", borderRadius:9, padding:"11px 40px 11px 13px", fontSize:13, color:"#2F2F2F" }}
            />
            <span onClick={()=>setShowPass(!showPass)} style={{
              position:"absolute", right:13, top:"50%", transform:"translateY(-50%)",
              cursor:"pointer", fontSize:16, color:"#9898A8"
            }}>{showPass ? "👁️" : "🙈"}</span>
          </div>
        </div>

        {/* Wilaya */}
        <div style={{ marginBottom:20 }}>
          <label style={{ fontSize:13, fontWeight:600, color:"#2F2F2F", display:"block", marginBottom:6 }}>Wilaya</label>
          <select value={wilaya} onChange={e=>setWilaya(e.target.value)} style={{
            width:"100%", border:"1.5px solid #d1d5db", borderRadius:9,
            padding:"11px 13px", fontSize:13, color:"#2F2F2F", background:"#fff", cursor:"pointer"
          }}>
            {WILAYAS_DZ.map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>

        {/* Checkboxes */}
        <div style={{ marginBottom:12, display:"flex", alignItems:"flex-start", gap:10 }}>
          <input type="checkbox" checked={newsletter} onChange={e=>setNewsletter(e.target.checked)}
            style={{ marginTop:2, accentColor:"#10b981", width:16, height:16, cursor:"pointer" }}
          />
          <span style={{ fontSize:12, color:"#555566", lineHeight:1.5 }}>
            Envoyez-moi des emails avec des conseils pour trouver le technicien dont j'ai besoin.
          </span>
        </div>

        <div style={{ marginBottom:24, display:"flex", alignItems:"flex-start", gap:10 }}>
          <input type="checkbox" checked={cgu} onChange={e=>setCgu(e.target.checked)}
            style={{ marginTop:2, accentColor:"#10b981", width:16, height:16, cursor:"pointer" }}
          />
          <span style={{ fontSize:12, color:"#555566", lineHeight:1.5 }}>
            Oui, je comprends et j'accepte les{" "}
            <span style={{ color:"#10b981", cursor:"pointer", fontWeight:600 }}>termes et conditions</span>
            {" "}et la{" "}
            <span style={{ color:"#10b981", cursor:"pointer", fontWeight:600 }}>politique de confidentialité</span>
          </span>
        </div>

        {/* Submit */}
        <button onClick={handleSubmit} style={{
          width:"100%", background: cgu ? "#10b981" : "#9ca3af",
          color:"#fff", border:"none", padding:"15px", borderRadius:12,
          fontSize:15, fontWeight:700, cursor: cgu ? "pointer" : "not-allowed",
          marginBottom:16, transition:"background .2s"
        }}>
          Créer mon compte
        </button>

        <div style={{ textAlign:"center", color:"#9898A8", fontSize:13 }}>
          Déjà un compte ?{" "}
          <span onClick={()=>setPage("Login")} style={{ color:"#10b981", cursor:"pointer", fontWeight:600 }}>
            Se connecter
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── MAINTENANCE ACCUEIL ─────────────────────────── */
function MaintenanceAccueil({ setPage }) {
  const [search, setSearch] = useState("");
  const [catActive, setCatActive] = useState(null);

  const filtered = catActive
    ? TECHNICIANS.filter(t => t.cat === catActive)
    : TECHNICIANS;

  return (
    <div style={{ background:"#fff", minHeight:"100vh" }}>
      {/* Navbar */}
      <div style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        background:"#fff", borderBottom:"1px solid #e5e7eb",
        padding:"0 32px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between"
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:20 }}>🔧</span>
          <span style={{ fontFamily:"Syne", fontWeight:800, fontSize:17 }}>
            <span style={{ color:"#2F2F2F" }}>Work</span>
            <span style={{ color:"#10b981" }}>Home</span>
          </span>
        </div>
        <div style={{ display:"flex", gap:24, alignItems:"center" }}>
          <span style={{ fontSize:13, color:"#555566", cursor:"pointer" }}>🌐 FR</span>
          <span onClick={()=>setPage("ChoixProfil")} style={{ fontSize:13, color:"#555566", cursor:"pointer", fontWeight:500 }}>Devenir un technicien</span>
          <span style={{ fontSize:13, color:"#555566", cursor:"pointer" }}>Forum</span>
          <span onClick={()=>setPage("Login")} style={{ fontSize:13, color:"#2F2F2F", cursor:"pointer", fontWeight:600 }}>Sign in</span>
          <button onClick={()=>setPage("ChoixProfil")} style={{
            background:"#10b981", color:"#fff", border:"none",
            padding:"8px 20px", borderRadius:8, fontSize:13, fontWeight:700, cursor:"pointer"
          }}>Join</button>
        </div>
      </div>

      <div style={{ paddingTop:60 }}>
        {/* Search bar */}
        <div style={{ padding:"24px 32px 0" }}>
          <div style={{
            display:"flex", alignItems:"center", gap:0,
            border:"1.5px solid #d1d5db", borderRadius:12, overflow:"hidden",
            boxShadow:"0 2px 12px rgba(0,0,0,0.06)"
          }}>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Recherchez un technicien à domicile..."
              style={{ flex:1, border:"none", padding:"16px 20px", fontSize:14, color:"#2F2F2F", background:"#fff" }}
            />
            <button style={{
              background:"#10b981", border:"none", padding:"16px 22px",
              cursor:"pointer", fontSize:18
            }}>🔍</button>
          </div>
        </div>

        {/* Categories */}
        <div style={{ padding:"20px 32px", overflowX:"auto" }}>
          <div style={{ display:"flex", gap:10, minWidth:"max-content" }}>
            {TECH_CATS.map(c => (
              <div key={c.name} onClick={()=>setCatActive(catActive===c.name ? null : c.name)}
                style={{
                  display:"flex", flexDirection:"column", alignItems:"center", gap:8,
                  padding:"12px 16px", borderRadius:12, cursor:"pointer",
                  border: catActive===c.name ? `2px solid ${c.color}` : "1.5px solid #e5e7eb",
                  background: catActive===c.name ? `${c.color}10` : "#fff",
                  minWidth:80, transition:"all .2s"
                }}>
                <span style={{ fontSize:26 }}>{c.icon}</span>
                <span style={{ fontSize:11, fontWeight:600, color: catActive===c.name ? c.color : "#555566", textAlign:"center" }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero text */}
        <div style={{ textAlign:"center", padding:"32px 32px 24px" }}>
          <h1 style={{ fontFamily:"Syne", fontSize:32, fontWeight:800, color:"#2F2F2F", marginBottom:12, lineHeight:1.2 }}>
            Trouvez un technicien à domicile<br/>pour toute maintenance
          </h1>
          <p style={{ color:"#9898A8", fontSize:15 }}>
            Consultez des annonces de techniciens locaux prêts à vous aider
          </p>
        </div>

        {/* Technicians grid */}
        <div style={{ padding:"0 32px 40px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:16 }}>
            {filtered.map(t => (
              <div key={t.id} style={{
                border:"1.5px solid #e5e7eb", borderRadius:14, overflow:"hidden",
                cursor:"pointer", transition:"all .2s", background:"#fff",
                boxShadow:"0 2px 8px rgba(0,0,0,0.04)"
              }}>
                {/* Image placeholder */}
                <div style={{
                  height:140, background:`linear-gradient(135deg, #f0fdf4, #dcfce7)`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:56, position:"relative"
                }}>
                  {t.img}
                  {t.badge && (
                    <div style={{
                      position:"absolute", top:10, left:10,
                      background:"#10b981", color:"#fff",
                      fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:20
                    }}>{t.badge}</div>
                  )}
                </div>
                {/* Info */}
                <div style={{ padding:"12px" }}>
                  <div style={{ fontWeight:700, fontSize:13, marginBottom:3, color:"#2F2F2F" }}>
                    {t.cat} à domicile
                  </div>
                  <div style={{ fontSize:12, color:"#10b981", fontWeight:700, marginBottom:8 }}>
                    À partir de {t.price.toLocaleString()} DA
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{
                      width:26, height:26, borderRadius:"50%",
                      background:"#f0fdf4", border:"1.5px solid #10b981",
                      display:"flex", alignItems:"center", justifyContent:"center", fontSize:12
                    }}>{t.img}</div>
                    <div>
                      <div style={{ fontSize:11, fontWeight:600, color:"#2F2F2F" }}>{t.name}</div>
                      <div style={{ fontSize:10, color:"#f59e0b" }}>
                        {"★".repeat(Math.floor(t.rating))} <span style={{ color:"#9898A8" }}>{t.wilaya}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ background:"#1a3a2a", color:"#fff", padding:"48px 32px 32px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:40, marginBottom:40 }}>
            <div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:16 }}>À propos</div>
              {["Qui sommes nous ?", "Blog", "Contactez-nous"].map(l=>(
                <div key={l} style={{ color:"#9ca3af", fontSize:13, marginBottom:8, cursor:"pointer" }}>{l}</div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:16 }}>Catégories</div>
              {["Ménage", "Plomberie", "Jardinage", "Électricité"].map(l=>(
                <div key={l} style={{ color:"#9ca3af", fontSize:13, marginBottom:8, cursor:"pointer" }}>{l}</div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:16 }}>Support</div>
              {["Centre d'aide", "Termes et conditions", "Politique de confidentialité"].map(l=>(
                <div key={l} style={{ color:"#9ca3af", fontSize:13, marginBottom:8, cursor:"pointer" }}>{l}</div>
              ))}
            </div>
          </div>
          <hr style={{ border:"1px solid #2d5a3d", marginBottom:24 }}/>
          <p style={{ color:"#9ca3af", fontSize:12, textAlign:"center" }}>
            <strong style={{ color:"#fff" }}>WorkHome</strong> est votre plateforme de référence pour trouver facilement des techniciens qualifiés pour toute maintenance à domicile.
          </p>
          <p style={{ color:"#6b7280", fontSize:11, textAlign:"center", marginTop:16 }}>
            © 2025 WorkHome. Tous droits réservés.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── APP ─────────────────────────── */
export default function App() {
  const [page, setPage] = useState("Accueil");
  const [user, setUser] = useState(null);

  const adminMode = page === "Admin";

  const render = () => {
    switch(page) {
      case "Accueil":    return <Home setPage={setPage}/>;
      case "Catégories": return <Categories setPage={setPage}/>;
      case "Forum":      return <Forum/>;
      case "Blog":       return <Blog/>;
      case "Avis":       return <Avis/>;
      case "Chatbot":    return <Chatbot/>;
      case "Carte":      return <Maps/>;
      case "Historique": return <Historique user={user}/>;
      case "Login":      return <Login setPage={setPage} setUser={setUser}/>;
      case "Register":   return <Register setPage={setPage} setUser={setUser}/>;
      case "Dashboard":  return user ? <Dashboard user={user} setPage={setPage}/> : <Login setPage={setPage} setUser={setUser}/>;
      case "Admin":      return <Admin/>;
      case "ChoixProfil":         return <ChoixProfil setPage={setPage} setUser={setUser}/>;
      case "RegisterMaintenance": return <RegisterMaintenance setPage={setPage} setUser={setUser} domaine={null}/>;
      case "MaintenanceAccueil":  return <MaintenanceAccueil setPage={setPage}/>;
      default:           return <Home setPage={setPage}/>;
    }
  };

  return (
    <>
      <style>{css}</style>
      {!adminMode && !["ChoixProfil","RegisterMaintenance"].includes(page) && <Navbar page={page} setPage={setPage} user={user} setUser={setUser}/>}
      {adminMode && (
        <div style={{
          position:"fixed", top:0, left:0, right:0, zIndex:100,
          background:"rgba(255,255,255,0.92)", backdropFilter:"blur(20px)",
          borderBottom:`1px solid rgba(106,105,224,0.12)`, padding:"0 32px",
          display:"flex", alignItems:"center", justifyContent:"space-between", height:64
        }}>
          <span style={{fontFamily:"Syne", fontWeight:800, fontSize:18}}>
            Work<span style={{color:G.acc}}>Home</span> <span style={{color:G.acc2, fontSize:13}}>Admin</span>
          </span>
          <Btn variant="ghost" small onClick={()=>setPage("Accueil")}>← Site public</Btn>
        </div>
      )}
      <div style={{minHeight:"100vh"}}>{render()}</div>

      {/* Floating nav bottom */}
      {!["Login","Register","Chatbot","ChoixProfil","RegisterMaintenance","MaintenanceAccueil","Accueil"].includes(page) && (
        <div style={{
          position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)",
          background:"#fff", border:`1px solid rgba(106,105,224,0.18)`, borderRadius:24,
          padding:"8px 16px", display:"flex", gap:4,
          boxShadow:`0 8px 32px rgba(106,105,224,0.18), 0 2px 8px rgba(0,0,0,0.08)`,
          zIndex:50
        }}>
          {[
            ["🏠","Accueil"],
            ["📂","Catégories"],
            ["💬","Forum"],
            ["📝","Blog"],
            ["⭐","Avis"],
            ["🗺️","Carte"],
            ["🤖","Chatbot"],
            ["🔧","ChoixProfil"],
            ...(user ? [["📊","Dashboard"],["🕓","Historique"]] : []),
            ["⚙️","Admin"],
          ].map(([ico,p])=>(
            <button key={p} onClick={()=>setPage(p)} title={p} style={{
              background: page===p ? `${G.acc}18` : "transparent",
              color: page===p ? G.acc : "#9898A8",
              border: page===p ? `1px solid ${G.acc}44` : "1px solid transparent",
              width:40, height:40, borderRadius:12, fontSize:16, transition:"all .2s"
            }}>{ico}</button>
          ))}
        </div>
      )}
    </>
  );
}
