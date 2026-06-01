import { useState, useEffect, useRef } from "react";
import emailjs from '@emailjs/browser';

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

const C = {
  bg:       "#0f1117",
  surface:  "#161b27",
  surface2: "#1e2535",
  border:   "#2a3348",
  blue:     "#4b8ef0",
  blueL:    "#6aa3f5",
  blueDim:  "#1a2e4a",
  blueDimB: "#1f3660",
  grey:     "#e2e8f0",
  greyMid:  "#94a3b8",
  greyDim:  "#64748b",
};

const TECH_SKILLS = {
  Languages:      ["JavaScript", "TypeScript", "Python", "Java", "HTML", "CSS"],
  "Frameworks & Libraries": ["React.js", "Node.js", "Express.js", "Next.js", "Angular 19", "Spring Boot", "Flask", "Tailwind CSS", "Bootstrap"],
  Databases:      ["MongoDB Atlas", "MySQL", "PostgreSQL", "SQLite"],
  "AI / ML":      ["NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Jupyter Notebook", "REST AI APIs"],
  "Cloud & DevOps": ["Docker", "Vercel", "Render", "Git", "GitHub", "Postman", "REST API", "MongoDB Compass"],
};

const SOFT_SKILLS = [
  { icon: "📝", title: "Technical Documentation", desc: "Writing clear solution briefs, architecture diagrams, and API design docs that non-technical stakeholders actually understand." },
  { icon: "🤝", title: "Cross-functional Collaboration", desc: "Comfortable working across design, backend, and product teams — demonstrated at SIS Prosegur and GSSoC." },
  { icon: "🔍", title: "Analytical Thinking", desc: "Breaking down complex problems into clean, maintainable solutions. Strong competitive analysis and system design mindset." },
  { icon: "👥", title: "Leadership & Teamwork", desc: "Led code reviews and mentored contributors during GSSoC. Represented COER at IIT Roorkee's national E-Summit." },
  { icon: "💬", title: "Communication", desc: "Clear verbal and written communicator — from Swagger-documented APIs to stakeholder presentations and open-source PRs." },
  { icon: "🧩", title: "Problem Solving", desc: "Strong DSA foundation with a track record of shipping solutions under real-world production constraints." },
];

const PROJECTS = [
  {
    title: "FINOVA – Personal Finance Tracker",
    desc: "Production-grade REST API backend with role-based access control, financial record management, and aggregated dashboard analytics. Built on FastAPI with async SQLAlchemy 2.0 and JWT auth.",
    stack: ["Python", "FastAPI", "SQLite", "SQLAlchemy", "JWT", "Pydantic v2"],
    github: "https://github.com/ishipra/FINOVA.git",
    icon: "💰", date: "Feb 2026", tag: "Backend",
  },
  {
    title: "Real-Time 1:1 Messaging Platform",
    desc: "Low-latency real-time messaging with Socket.io WebSockets achieving sub-100ms delivery. Secure JWT auth, MongoDB storage, and full real-time sync between clients.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    github: "https://github.com/ishipra/tars-realtime-chat.git",
    icon: "💬", date: "Jan–Feb 2026", tag: "Full-Stack",
  },
  {
    title: "InsightScore – Student Performance Predictor",
    desc: "Machine learning application that predicts student academic performance using data analytics, feature engineering, and predictive modeling, helping educators identify at-risk students.",
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Flask"],
    github: "https://github.com/ishipra/student-performance-predictor-ml.git",
    icon: "🧠", date: "2026", tag: "Machine Learning",
  },
  {
    title: "WhatsApp Message Scheduler",
    desc: "Python-based automation tool that schedules and sends WhatsApp messages through browser automation, supporting timed communication workflows and productivity enhancement.",
    stack: ["Python", "Selenium", "PyWhatKit", "Automation", "WhatsApp Web"],
    github: "https://github.com/ishipra/whatsapp-scheduler.git",
    icon: "🚀", date: "2026", tag: "Automation",
  },
];

const LINKS = [
  { label: "GitHub",   url: "https://github.com/ishipra",                              icon: "⌥",  desc: "Source code & projects" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/shipra-sharma-0bb261328/",    icon: "in", desc: "Professional profile" },
  { label: "LeetCode", url: "https://leetcode.com/u/ishipra/",                         icon: "{}", desc: "DSA practice" },
  { label: "Email",    url: "mailto:ishiprasharma202@gmail.com",                       icon: "@",  desc: "ishiprasharma202@gmail.com" },
];

// ── hooks (defined OUTSIDE component, no useState inside) ────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Anim({ children, delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

function TypeWriter({ words }) {
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);
  const [del, setDel] = useState(false);
  const word = words[idx];
  useEffect(() => {
    const t = setTimeout(() => {
      if (!del) { if (char < word.length) setChar(c => c + 1); else setTimeout(() => setDel(true), 1500); }
      else { if (char > 0) setChar(c => c - 1); else { setDel(false); setIdx(i => (i + 1) % words.length); } }
    }, del ? 48 : 82);
    return () => clearTimeout(t);
  }, [char, del, word]);
  return (
    <span style={{ color: C.blue }}>
      {word.slice(0, char)}<span style={{ borderRight: `2px solid ${C.blue}`, animation: "blink 1s step-end infinite" }}>&nbsp;</span>
    </span>
  );
}

function SkillTag({ label }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-block", padding: "5px 13px", borderRadius: 20,
        fontSize: 12, fontWeight: 500, margin: "3px", cursor: "default", transition: "all 0.2s",
        background: hov ? C.blue : C.blueDim,
        color: hov ? "#fff" : C.blueL,
        border: `1px solid ${hov ? C.blue : C.blueDimB}`,
        transform: hov ? "translateY(-2px)" : "none",
      }}>
      {label}
    </span>
  );
}

// ── main component ───────────────────────────────────────────────────────
export default function Portfolio() {
  const [active, setActive]   = useState("Home");
  const [copied, setCopied]   = useState(false);
  const [form,   setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent,   setSent]     = useState(false);
  const [error,  setError]    = useState("");
  const refs = useRef({});

  const scrollTo = (id) => {
    refs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.dataset.s); }),
      { threshold: 0.3 }
    );
    Object.values(refs.current).forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("ishiprasharma202@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = async () => {
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in name, email and message.");
      return;
    }
    setSending(true);
    setError("");
    try {
      await emailjs.send(
        "service_xxxxxxx",    // ← replace with your Service ID
        "template_xxxxxxx",   // ← replace with your Template ID
        {
          from_name:  form.name,
          from_email: form.email,
          subject:    form.subject,
          message:    form.message,
        },
        "PKcqJG-pGHcLTKree"   // ← replace with your Public Key
      );
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (e) {
      setError("Something went wrong. Please email me directly.");
    }
    setSending(false);
  };

  // ── shared styles ──
  const card = { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 28 };
  const btnP = { display:"inline-flex", alignItems:"center", gap:8, background:C.blue, color:"#fff", border:"none", padding:"11px 22px", borderRadius:10, fontFamily:"inherit", fontSize:14, fontWeight:600, cursor:"pointer", textDecoration:"none", transition:"all 0.2s" };
  const btnO = { display:"inline-flex", alignItems:"center", gap:8, background:"transparent", color:C.blue, border:`1.5px solid ${C.blue}`, padding:"10px 22px", borderRadius:10, fontFamily:"inherit", fontSize:14, fontWeight:600, cursor:"pointer", textDecoration:"none", transition:"all 0.2s" };

  const Sec = ({ id, children, style = {} }) => (
    <section id={id} data-s={id} ref={el => refs.current[id] = el}
      style={{ padding: "96px 0 64px", maxWidth: 940, margin: "0 auto", ...style }}>
      {children}
    </section>
  );

  const Label = ({ t }) => (
    <div style={{ display:"inline-block", background:C.blueDim, color:C.blue, border:`1px solid ${C.blueDimB}`, borderRadius:8, padding:"4px 12px", fontSize:11, fontWeight:700, marginBottom:12, letterSpacing:"0.07em", textTransform:"uppercase" }}>{t}</div>
  );

  const H2 = ({ children }) => (
    <h2 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:34, color:C.grey, marginBottom:36, lineHeight:1.15 }}>{children}</h2>
  );

  const Chip = ({ label }) => (
    <span style={{ display:"inline-block", fontSize:12, padding:"3px 10px", borderRadius:20, background:C.surface2, color:C.greyMid, fontWeight:500, margin:"2px", border:`1px solid ${C.border}` }}>{label}</span>
  );

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:C.bg, color:C.grey, minHeight:"100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        @keyframes blink { 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .nav-link { background:none; border:none; cursor:pointer; font-family:inherit; font-size:14px; font-weight:500; padding:6px 14px; border-radius:8px; transition:all 0.2s; color:${C.greyMid}; }
        .nav-link:hover,.nav-link.on { color:${C.blue}; background:${C.blueDim}; }
        .proj-card { background:${C.surface}; border:1px solid ${C.border}; border-radius:16px; padding:28px; transition:all 0.3s; }
        .proj-card:hover { transform:translateY(-3px); border-color:${C.blue}55; box-shadow:0 12px 32px rgba(75,142,240,0.09); }
        .link-card { display:flex; align-items:center; gap:16px; background:${C.surface}; border:1px solid ${C.border}; border-radius:14px; padding:18px 22px; transition:all 0.25s; text-decoration:none; color:inherit; }
        .link-card:hover { border-color:${C.blue}; box-shadow:0 6px 20px rgba(75,142,240,0.1); transform:translateX(4px); }
        .exp-dot { position:relative; padding-left:24px; margin-bottom:30px; }
        .exp-dot::before { content:''; position:absolute; left:0; top:8px; width:9px; height:9px; border-radius:50%; background:${C.blue}; }
        .exp-dot::after { content:''; position:absolute; left:4px; top:17px; bottom:-10px; width:1.5px; background:${C.border}; }
        .exp-dot:last-child::after { display:none; }
        input,textarea { width:100%; padding:12px 16px; border:1.5px solid ${C.border}; border-radius:10px; font-family:inherit; font-size:14px; background:${C.surface2}; color:${C.grey}; outline:none; transition:border 0.2s; }
        input:focus,textarea:focus { border-color:${C.blue}; }
        input::placeholder,textarea::placeholder { color:${C.greyDim}; }
        ::-webkit-scrollbar { width:5px } ::-webkit-scrollbar-track { background:${C.bg} } ::-webkit-scrollbar-thumb { background:${C.border}; border-radius:10px }
      `}</style>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, background:C.bg+"ee", backdropFilter:"blur(12px)", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:940, margin:"0 auto", padding:"0 24px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:20, color:C.blue, letterSpacing:"-0.5px" }}>SS.</span>
          <div style={{ display:"flex", gap:4, alignItems:"center" }}>
            {NAV_LINKS.map(n => <button key={n} className={`nav-link${active===n?" on":""}`} onClick={() => scrollTo(n)}>{n}</button>)}
            <button style={{ ...btnP, padding:"7px 16px", fontSize:13, marginLeft:8 }} onClick={() => scrollTo("Resume")}>Resume</button>
          </div>
        </div>
      </nav>

      <div style={{ padding:"0 24px" }}>

        {/* HOME */}
        <Sec id="Home" style={{ paddingTop:148, minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:48, alignItems:"center" }}>
            <div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:C.blueDim, color:C.blue, border:`1px solid ${C.blueDimB}`, borderRadius:20, padding:"5px 14px", fontSize:12, fontWeight:600, marginBottom:24 }}>
                <span style={{ width:7, height:7, borderRadius:"50%", background:C.blue, display:"inline-block", animation:"blink 1.4s ease-in-out infinite" }}></span>
                Available for Internships
              </div>
              <h1 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:"clamp(36px,5vw,58px)", lineHeight:1.1, marginBottom:16, color:C.grey }}>
                Hi, I'm<br/><span style={{ color:C.blue }}>Shipra Sharma</span>
              </h1>
              <div style={{ fontSize:21, fontWeight:400, color:C.greyMid, marginBottom:28, minHeight:34 }}>
                <TypeWriter words={["MERN Stack Developer","Full-Stack Builder","Open Source Contributor","AI/ML Enthusiast","Cloud-Ready Developer"]} />
              </div>
              <p style={{ fontSize:16, color:C.greyMid, lineHeight:1.88, maxWidth:520, marginBottom:36 }}>
                CS undergrad at COER University with production internship experience at SIS Prosegur. I build real-time, secure web apps — from REST APIs to polished frontends — and I'm expanding into AI/ML and cloud.
              </p>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                <button style={btnP} onClick={() => scrollTo("Projects")}>View Projects →</button>
                <button style={btnO} onClick={() => scrollTo("Contact")}>Get in Touch</button>
              </div>
            </div>
            <div style={{ width:176, height:176, borderRadius:"50%", border:`3px solid ${C.blue}44`, animation:"float 4s ease-in-out infinite", flexShrink:0, boxShadow:`0 0 48px ${C.blue}1a`, overflow:"hidden" }}>
              <img src="/photo.jpeg" alt="Shipra Sharma" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top" }} />
            </div>
          </div>
          <div style={{ marginTop:60, display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
            {[["2+","Internship Projects"],["5+","Angular Modules Built"],["1000+","GSSoC Contributors"]].map(([n,l]) => (
              <div key={l} style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, padding:"20px 24px", textAlign:"center" }}>
                <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:30, color:C.blue }}>{n}</div>
                <div style={{ fontSize:13, color:C.greyMid, marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>
        </Sec>

        {/* ABOUT */}
        <Sec id="About">
          <Anim><Label t="About Me"/><H2>The person behind the code</H2></Anim>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40 }}>
            <Anim delay={0.1}>
              <p style={{ fontSize:15.5, color:C.greyMid, lineHeight:1.9, marginBottom:18 }}>
                I'm a final-year Computer Science student at <span style={{ color:C.grey, fontWeight:600 }}>COER University</span>, passionate about building full-stack web applications that solve real problems.
              </p>
              <p style={{ fontSize:15.5, color:C.greyMid, lineHeight:1.9, marginBottom:18 }}>
                My journey includes a <span style={{ color:C.grey, fontWeight:600 }}>production internship at SIS Prosegur</span> building Angular 19 modules for internal ops teams, and contributing to open-source as a <span style={{ color:C.grey, fontWeight:600 }}>GSSoC 2025</span> participant.
              </p>
              <p style={{ fontSize:15.5, color:C.greyMid, lineHeight:1.9 }}>
                I'm now expanding into <span style={{ color:C.grey, fontWeight:600 }}>AI/ML and cloud computing</span>, integrating intelligent features and cloud-native deployment into my projects.
              </p>
              <div style={{ marginTop:28, display:"flex", gap:12, flexWrap:"wrap" }}>
                {["Full-Stack Dev","REST APIs","Open Source","AI/ML","Cloud","Spring Boot"].map(t => (
                  <span key={t} style={{ background:C.blueDim, color:C.blue, border:`1px solid ${C.blueDimB}`, borderRadius:20, padding:"4px 13px", fontSize:12, fontWeight:600 }}>{t}</span>
                ))}
              </div>
            </Anim>
            <Anim delay={0.2}>
              <div style={{ ...card, marginBottom:14 }}>
                <div style={{ fontSize:12, fontWeight:700, color:C.blue, marginBottom:18, textTransform:"uppercase", letterSpacing:"0.07em" }}>Experience Timeline</div>
                <div className="exp-dot">
                  <div style={{ fontSize:14, fontWeight:600, color:C.grey }}>SIS Prosegur — Web Developer</div>
                  <div style={{ fontSize:12, color:C.blue, margin:"2px 0 5px" }}>Jul–Sep 2025 · Okhla, New Delhi</div>
                  <div style={{ fontSize:13, color:C.greyMid }}>Built 5+ Angular 19 modules, Swagger APIs, .NET backend contribution.</div>
                </div>
                <div className="exp-dot">
                  <div style={{ fontSize:14, fontWeight:600, color:C.grey }}>GirlScript Summer of Code</div>
                  <div style={{ fontSize:12, color:C.blue, margin:"2px 0 5px" }}>Sep–Nov 2025 · Open Source</div>
                  <div style={{ fontSize:13, color:C.greyMid }}>Bug fixes, docs, code reviews. Selected from 1,000+ applicants.</div>
                </div>
                <div className="exp-dot">
                  <div style={{ fontSize:14, fontWeight:600, color:C.grey }}>COER University</div>
                  <div style={{ fontSize:12, color:C.blue, margin:"2px 0 5px" }}>Aug 2023–Present · BTech CSE</div>
                  <div style={{ fontSize:13, color:C.greyMid }}>Building production projects alongside academics.</div>
                </div>
              </div>
              <div style={{ background:C.blueDim, border:`1px solid ${C.blueDimB}`, borderRadius:14, padding:18 }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.blue, marginBottom:10, letterSpacing:"0.07em", textTransform:"uppercase" }}>Achievements</div>
                <div style={{ fontSize:13, color:C.grey, marginBottom:7 }}>· GSSoC 2025 — Selected among 1,000+ contributors</div>
                <div style={{ fontSize:13, color:C.grey }}>· Strategy Showdown — E-Cell IIT Roorkee E-Summit'25</div>
              </div>
            </Anim>
          </div>
        </Sec>

        {/* SKILLS */}
        <Sec id="Skills">
          <Anim><Label t="Skills"/><H2>What I work with</H2></Anim>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:40 }}>
            {Object.entries(TECH_SKILLS).map(([cat, items], i) => (
              <Anim key={cat} delay={i * 0.08}>
                <div style={card}>
                  <div style={{ fontSize:11, fontWeight:700, color:C.blue, marginBottom:12, textTransform:"uppercase", letterSpacing:"0.08em" }}>{cat}</div>
                  <div>{items.map(s => <SkillTag key={s} label={s}/>)}</div>
                </div>
              </Anim>
            ))}
          </div>
          <Anim delay={0.1}>
            <div style={{ marginBottom:16 }}><Label t="Soft Skills & Professional Strengths"/></div>
          </Anim>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
            {SOFT_SKILLS.map((s, i) => (
              <Anim key={s.title} delay={i * 0.08}>
                <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, padding:22, height:"100%", transition:"border-color 0.25s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor=C.blue+"66"}
                  onMouseLeave={e => e.currentTarget.style.borderColor=C.border}>
                  <div style={{ fontSize:22, marginBottom:10 }}>{s.icon}</div>
                  <div style={{ fontSize:14, fontWeight:700, color:C.grey, marginBottom:7 }}>{s.title}</div>
                  <div style={{ fontSize:13, color:C.greyMid, lineHeight:1.75 }}>{s.desc}</div>
                </div>
              </Anim>
            ))}
          </div>
        </Sec>

        {/* PROJECTS */}
        <Sec id="Projects">
          <Anim>
            <Label t="Projects"/>
            <H2>Things I've built</H2>
            <p style={{ color:C.greyMid, fontSize:15, marginBottom:40, marginTop:-24 }}>Production-quality projects focused on clean architecture and real-world impact.</p>
          </Anim>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            {PROJECTS.map((p, i) => (
              <Anim key={p.title} delay={i * 0.1}>
                <div className="proj-card" style={{ height:"100%", display:"flex", flexDirection:"column" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ width:42, height:42, borderRadius:11, background:C.surface2, border:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{p.icon}</div>
                      <div>
                        <div style={{ fontSize:11, fontWeight:700, color:C.blue, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:2 }}>{p.tag}</div>
                        <div style={{ fontSize:13, color:C.greyDim }}>{p.date}</div>
                      </div>
                    </div>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ background:C.surface2, border:`1px solid ${C.border}`, borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:500, color:C.grey, textDecoration:"none" }}>GitHub ↗</a>
                  </div>
                  <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:700, fontSize:16, color:C.grey, marginBottom:10 }}>{p.title}</h3>
                  <p style={{ fontSize:14, color:C.greyMid, lineHeight:1.78, marginBottom:16, flex:1 }}>{p.desc}</p>
                  <div>{p.stack.map(s => <Chip key={s} label={s}/>)}</div>
                </div>
              </Anim>
            ))}
          </div>
          <Anim delay={0.3}>
            <div style={{ marginTop:20, background:C.surface, border:`1.5px dashed ${C.border}`, borderRadius:14, padding:24, textAlign:"center" }}>
              <div style={{ fontSize:13, color:C.greyMid }}>More projects live on GitHub</div>
              <a href="https://github.com/ishipra" target="_blank" rel="noopener noreferrer" style={{ ...btnO, marginTop:12, fontSize:13, padding:"8px 18px", display:"inline-flex" }}>View GitHub Profile</a>
            </div>
          </Anim>
        </Sec>

        {/* LINKS */}
        <Sec id="Links">
          <Anim><Label t="Links"/><H2>Find me online</H2></Anim>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            {LINKS.map((l,i) => (
              <Anim key={l.label} delay={i*0.1}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="link-card">
                  <div style={{ width:44, height:44, borderRadius:12, background:C.blueDim, border:`1px solid ${C.blueDimB}`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:C.blue, fontSize:16, flexShrink:0 }}>{l.icon}</div>
                  <div>
                    <div style={{ fontWeight:600, fontSize:15, color:C.grey }}>{l.label}</div>
                    <div style={{ fontSize:13, color:C.greyMid, marginTop:2 }}>{l.desc}</div>
                  </div>
                  <span style={{ marginLeft:"auto", color:C.greyDim, fontSize:18 }}>→</span>
                </a>
              </Anim>
            ))}
          </div>
        </Sec>

        {/* RESUME */}
        <Sec id="Resume">
          <Anim><Label t="Resume"/><H2>Download my Resume</H2></Anim>
          <Anim delay={0.1}>
            <div style={{ ...card, display:"flex", gap:36, alignItems:"center" }}>
              <div style={{ width:88, height:116, background:C.surface2, borderRadius:10, border:`2px solid ${C.border}`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <div style={{ fontSize:28 }}>📄</div>
                <div style={{ fontSize:10, color:C.blue, fontWeight:700, marginTop:6, letterSpacing:"0.05em" }}>PDF</div>
              </div>
              <div style={{ flex:1 }}>
                <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:700, fontSize:21, color:C.grey, marginBottom:6 }}>Shipra Sharma — Resume</h3>
                <p style={{ fontSize:14, color:C.greyMid, marginBottom:4 }}>Full-Stack Developer · Angular · Node.js · Spring Boot · REST APIs</p>
                <p style={{ fontSize:12, color:C.greyDim, marginBottom:22 }}>Updated 2026 · 1 page · PDF</p>
                <div style={{ display:"flex", gap:12 }}>
                  <a href="/SHIPRA_SHARMA.pdf" download style={btnP}>⬇ Download Resume</a>
                  <button style={btnO} onClick={() => scrollTo("Contact")}>Contact Me</button>
                </div>
              </div>
            </div>
          </Anim>
          <Anim delay={0.2}>
            <div style={{ marginTop:14, background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, padding:18, display:"flex", gap:24, flexWrap:"wrap" }}>
              {[["💼","Open to","Internships & FTE"],["⏰","Availability","Immediate"],["🌍","Mode","Remote / Hybrid / Onsite"],["📍","Location","Delhi, India"]].map(([e,k,v]) => (
                <div key={k} style={{ display:"flex", gap:10, alignItems:"center" }}>
                  <span style={{ fontSize:17 }}>{e}</span>
                  <div>
                    <div style={{ fontSize:10, color:C.blue, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.05em" }}>{k}</div>
                    <div style={{ fontSize:13, fontWeight:500, color:C.grey }}>{v}</div>
                  </div>
                </div>
              ))}
            </div>
          </Anim>
        </Sec>

        {/* CONTACT */}
        <Sec id="Contact">
          <Anim>
            <Label t="Contact"/>
            <H2>Let's work together</H2>
            <p style={{ color:C.greyMid, fontSize:15, marginBottom:40, marginTop:-24 }}>Open to internship opportunities, collaborations, and interesting projects.</p>
          </Anim>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:28 }}>
            <Anim delay={0.1}>
              <div style={card}>
                <div style={{ fontSize:14, fontWeight:600, color:C.grey, marginBottom:18 }}>Send a message</div>
                {sent ? (
                  <div style={{ background:C.blueDim, border:`1px solid ${C.blueDimB}`, borderRadius:12, padding:24, textAlign:"center" }}>
                    <div style={{ fontSize:28, marginBottom:8 }}>✅</div>
                    <div style={{ fontWeight:600, color:C.grey, marginBottom:6 }}>Message sent!</div>
                    <div style={{ fontSize:13, color:C.greyMid }}>I'll get back to you soon.</div>
                    <button onClick={() => setSent(false)} style={{ ...btnO, marginTop:14, fontSize:13, padding:"7px 16px" }}>Send another</button>
                  </div>
                ) : (
                  <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                    <input type="text" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
                    <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
                    <input type="text" placeholder="Subject" value={form.subject} onChange={e => setForm({...form, subject:e.target.value})} />
                    <textarea rows={4} placeholder="Tell me about your opportunity or project..." style={{ resize:"vertical" }} value={form.message} onChange={e => setForm({...form, message:e.target.value})} />
                    {error && <div style={{ fontSize:13, color:"#f87171" }}>{error}</div>}
                    <button onClick={handleSend} disabled={sending} style={{ ...btnP, justifyContent:"center", opacity: sending ? 0.7 : 1 }}>
                      {sending ? "Sending..." : "Send Message ✉"}
                    </button>
                  </div>
                )}
              </div>
            </Anim>
            <Anim delay={0.2}>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                <div style={card}>
                  <div style={{ fontSize:13, fontWeight:600, color:C.grey, marginBottom:12 }}>Direct contact</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:C.surface2, borderRadius:10, padding:"11px 14px" }}>
                      <div>
                        <div style={{ fontSize:10, color:C.greyDim, textTransform:"uppercase", fontWeight:700, letterSpacing:"0.05em" }}>Email</div>
                        <div style={{ fontSize:13, fontWeight:500, color:C.grey, marginTop:2 }}>ishiprasharma202@gmail.com</div>
                      </div>
                      <button onClick={copyEmail} style={{ background:copied?C.blue:C.blueDim, color:copied?"#fff":C.blue, border:`1px solid ${C.blueDimB}`, borderRadius:8, padding:"6px 11px", cursor:"pointer", fontSize:12, fontWeight:600, transition:"all 0.2s", fontFamily:"inherit" }}>
                        {copied ? "✓ Copied" : "Copy"}
                      </button>
                    </div>
                    <div style={{ background:C.surface2, borderRadius:10, padding:"11px 14px" }}>
                      <div style={{ fontSize:10, color:C.greyDim, textTransform:"uppercase", fontWeight:700, letterSpacing:"0.05em" }}>Phone</div>
                      <div style={{ fontSize:13, fontWeight:500, color:C.grey, marginTop:2 }}>+91-9625896849</div>
                    </div>
                  </div>
                </div>
                <div style={{ background:C.blue, borderRadius:14, padding:22, color:"#fff" }}>
                  <div style={{ fontSize:19, marginBottom:7 }}>🚀</div>
                  <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:700, fontSize:17, marginBottom:7 }}>Looking for an intern?</div>
                  <p style={{ fontSize:13.5, opacity:0.88, lineHeight:1.78, marginBottom:16 }}>Actively seeking internship roles in full-stack, AI/ML, and cloud development. Available immediately.</p>
                  <a href="mailto:ishiprasharma202@gmail.com?subject=Internship%20Opportunity" style={{ background:"#fff", color:C.blue, borderRadius:8, padding:"9px 16px", fontFamily:"inherit", fontSize:13, fontWeight:700, cursor:"pointer", textDecoration:"none", display:"inline-block" }}>Reach Out →</a>
                </div>
              </div>
            </Anim>
          </div>
        </Sec>

      </div>

      {/* FOOTER */}
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"28px 24px" }}>
        <div style={{ maxWidth:940, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:18, color:C.blue }}>SS.</span>
          <span style={{ fontSize:13, color:C.greyDim }}>© 2026 Shipra Sharma</span>
          <div style={{ display:"flex", gap:10 }}>
            {["Home","Projects","Contact"].map(n => (
              <button key={n} onClick={() => scrollTo(n)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, color:C.greyMid, fontFamily:"inherit" }}>{n}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}