import { useEffect, useMemo, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import { supabase } from "./supabase";
import type { Session } from "@supabase/supabase-js";

import {
  ArrowLeft,
  ArrowRight,
  BookHeart,
  Download,
  Mic,
  MicOff,
  LogOut,
  Brain,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  ExternalLink,
  Flower2,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  Home,
  Leaf,
  LifeBuoy,
  Menu,
  MessageCircleHeart,
  MoonStar,
  Phone,
  Play,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  Trash2,
  Users,
  Wind,
  X,
} from "lucide-react";

type Page =
  | "home"
  | "bridge"
  | "companion"
  | "connection"
  | "professional"
  | "student"
  | "wellness"
  |"moderator"
  | "impact";

const navItems: { id: Page; label: string; short: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", short: "Home", icon: Home },
  { id: "companion", label: "AI Companion", short: "Companion", icon: MessageCircleHeart },
  { id: "connection", label: "Human Connection", short: "Connect", icon: Users },
  { id: "professional", label: "Professional Help", short: "Help", icon: LifeBuoy },
  { id: "student", label: "Student Support", short: "Students", icon: GraduationCap },
  { id: "wellness", label: "My Wellness", short: "Wellness", icon: Leaf },
  { id: "moderator", label: "Moderator Dashboard", short: "Moderator", icon: ShieldCheck },
];

const go = (page: Page) => {
  window.location.hash = page;
};

function App() {
  const [page, setPage] = useState<Page>(() => (window.location.hash.slice(1) as Page) || "home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [passwordRecovery, setPasswordRecovery] = useState(false);

  useEffect(() => {
    const update = () => {
      const next = (window.location.hash.slice(1) || "home") as Page;
      setPage(next);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
  let mounted = true;

  supabase.auth.getSession().then(({ data: { session } }) => {
    if (mounted) {
      setSession(session);
      setAuthLoading(false);
    }
  });

  const {
  data: { subscription },
} = supabase.auth.onAuthStateChange((event, session) => {
  setSession(session);
  setAuthLoading(false);

  if (event === "PASSWORD_RECOVERY") {
    setPasswordRecovery(true);
  }
});

  return () => {
    mounted = false;
    subscription.unsubscribe();
  };
}, []);
  const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    alert("Unable to log out: " + error.message);
    return;
  }

  setMenuOpen(false);
};
  const content: Record<Page, React.ReactNode> = {
    home: <HomePage />,
    bridge: <SupportBridge />,
    companion: <Companion />,
    connection: <Connection />,
    professional: <Professional />,
    student: <StudentCentre />,
    wellness: <Wellness />,
    impact: <Impact />,
    moderator: <ModeratorDashboard />,
  };
    if (authLoading) {
    return <p style={{ textAlign: "center", padding: "50px" }}>
      Loading HeartSpace...
    </p>;
  }

  if (passwordRecovery) {
  return <PasswordReset onComplete={() => setPasswordRecovery(false)} />;
}

if (!session) {
  return <Auth />;
}

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="topbar">
        <button className="brand" onClick={() => go("home")} aria-label="HeartSpace home">
          <span className="brand-mark">
            <SunMedium size={20} />
          </span>
          <img
  src="/heartspace-logo.png"
  alt="HeartSpace"
  className="heartspace-nav-logo"
/>
<span>
  <b>HeartSpace</b>
  <small>Every Feeling Deserves a Place</small>
</span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button className="emergency-btn" onClick={() => setEmergency(true)}>
          <Phone size={16} /> Urgent help
        </button>
        <button
  onClick={handleLogout}
  style={{
    padding: "10px 16px",
    borderRadius: "10px",
    border: "1px solid #d5e2e7",
    background: "#ffffff",
    color: "#285d70",
    cursor: "pointer",
    fontWeight: 600
  }}
>
  <LogOut size={16} /> Logout
</button>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Open navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        {menuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => go(item.id)}>
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
            <button onClick={() => go("bridge")}>
              <Sparkles size={18} />
              2-Minute Support Bridge
            </button>
<button onClick={handleLogout}>
  <LogOut size={18} />
  Logout
</button>
          </div>
        )}
      </header>
      <main id="main">{content[page] ?? content.home}</main>
      <button
        className="floating-help"
        onClick={() => setEmergency(true)}
        aria-label="Open urgent support"
      >
        <Phone size={19} />
        <span>Urgent support</span>
      </button>
      <nav className="bottom-nav" aria-label="Mobile navigation">
        {navItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            className={page === item.id ? "active" : ""}
            onClick={() => go(item.id)}
          >
            <item.icon />
            <span>{item.short}</span>
          </button>
        ))}
      </nav>
      {emergency && <EmergencyModal close={() => setEmergency(false)} />}
    </div>
  );
}

function Auth() {
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [linkSent, setLinkSent] = useState(false);

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const cleanEmail = email.trim().toLowerCase();
    const cleanConfirmEmail = confirmEmail.trim().toLowerCase();

    if (cleanEmail !== cleanConfirmEmail) {
      setError("Email addresses do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${window.location.origin}/`,
        },
      });

      if (error) throw error;

      setLinkSent(true);
      setMessage(
        "Sign-in link sent successfully! Please check your email and click the link to access HeartSpace."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send sign-in link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
    const handleGoogleLogin = async () => {
    setError("");

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
        },
      });

      if (error) throw error;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in with Google. Please try again."
      );
    }
  };
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "25px",
      background: "#f0f7f8"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "430px",
        padding: "35px",
        borderRadius: "22px",
        background: "#ffffff",
        boxShadow: "0 10px 35px rgba(40,80,100,0.10)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <img
            src="/heartspace-logo.png"
            alt="HeartSpace Logo"
            style={{
              width: "110px",
              height: "110px",
              objectFit: "contain",
              display: "block",
              margin: "0 auto 18px"
            }}
          />

          <h1 style={{ color: "#285d70" }}>Welcome to HeartSpace</h1>
          <p style={{ color: "#71838a" }}>
            Every feeling deserves a place.
          </p>
        </div>

        <form onSubmit={handleAuth}>
          <label htmlFor="auth-email">Email Address</label>

          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setLinkSent(false);
              setMessage("");
              setError("");
            }}
            placeholder="Enter your email address"
            required
            autoComplete="email"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px",
              margin: "10px 0 20px",
              border: "1px solid #d5e2e7",
              borderRadius: "10px"
            }}
          />

          <label htmlFor="confirm-email">Confirm Email Address</label>

          <input
            id="confirm-email"
            type="email"
            value={confirmEmail}
            onChange={(e) => {
              setConfirmEmail(e.target.value);
              setLinkSent(false);
              setMessage("");
              setError("");
            }}
            placeholder="Re-enter your email address"
            required
            autoComplete="email"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px",
              margin: "10px 0 20px",
              border: "1px solid #d5e2e7",
              borderRadius: "10px"
            }}
          />

          {error && (
            <p role="alert" style={{ color: "#c0392b" }}>
              {error}
            </p>
          )}

          {message && (
            <p role="status" style={{ color: "#28734d" }}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: "#397d91",
              color: "white",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            {loading
              ? "Sending..."
              : linkSent
                ? "Resend Sign-in Link"
                : "Send Sign-in Link"}
          </button>
          
          <button
            type="button"
            onClick={handleGoogleLogin}
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "15px",
              border: "1px solid #d5e2e7",
              borderRadius: "10px",
              background: "#ffffff",
              color: "#285d70",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Continue with Google
          </button>

        </form>
      </div>
    </section>
  );
}


function EmergencyModal({ close }: { close: () => void }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="urgent-title"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div className="modal emergency-modal">
        <button className="icon-btn modal-close" onClick={close} aria-label="Close">
          <X />
        </button>
        <div className="urgent-icon">
          <HeartHandshake />
        </div>
        <span className="eyebrow danger">Immediate support</span>
        <h2 id="urgent-title">You don’t have to face this moment alone.</h2>
        <p>
          If you may hurt yourself or someone else, or you’re in immediate danger, call emergency
          services now or go to the nearest emergency department. If possible, stay with someone you
          trust.
        </p>
        <div className="urgent-actions">
          <a className="button danger-btn" href="tel:112">
            <Phone size={18} /> Call 112 — Emergency
          </a>
          <a className="button primary" href="tel:14416">
            <Phone size={18} /> Call 14416 — Tele-MANAS
          </a>
        </div>
        <div className="soft-note">
          <ShieldCheck size={18} />
          <span>
            HeartSpace cannot monitor emergencies. Tele-MANAS is India’s Government tele-mental health
            service. Call availability may vary by location.
          </span>
        </div>
        <button
          className="text-button"
          onClick={() => {
            close();
            go("professional");
          }}
        >
          See all verified support resources <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero section">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={15} /> A gentler place to begin
          </div>
          <h1>
            Sometimes, all we need is <em>someone who listens.</em>
          </h1>
          <p className="lede">
            A safe space to express yourself, discover support and reconnect with people. You
            deserve to be heard, understood and supported.
          </p>
          <div className="button-row">
            <button className="button primary" onClick={() => go("bridge")}>
              Get started <ArrowRight size={18} />
            </button>
            <button
              className="button secondary"
              onClick={() =>
                document.querySelector("#offers")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore HeartSpace
            </button>
          </div>
          <div className="trust-row">
            <span>
              <ShieldCheck /> Private by design
            </span>
            <span>
              <Heart /> No registration needed
            </span>
          </div>
        </div>
        <div className="hero-art">
          <img
            src="/umeed-hero.png"
            alt="Two people sitting together on a green hill, watching a hopeful sunrise"
          />
          <div className="art-message">
            <span className="pulse-dot"></span>
            <div>
              <b>You matter.</b>
              <small>This feeling does not define your whole story.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="bridge-banner section">
        <div className="bridge-orb">
          <Compass />
        </div>
        <div>
          <span className="eyebrow light">Start here</span>
          <h2>Not sure what kind of support you need?</h2>
          <p>
            Take two quiet minutes. We’ll help you name the feeling and choose one gentle next step.
          </p>
        </div>
        <button className="button white" onClick={() => go("bridge")}>
          Try the Support Bridge <ArrowRight size={18} />
        </button>
      </section>

      <section className="section mission-grid">
        <div>
          <span className="eyebrow">Our mission</span>
          <h2 className="section-title">
            Every feeling deserves space
            <br />
            Every person deserves support.
          </h2>
        </div>
        <div className="mission-copy">
          <p>
            When life feels heavy, finding the right words—or the right person—can be hard. HeartSpace
            creates a calm first step between feeling alone and finding support.
          </p>
          <p>
            We’re here to make emotional care easier to understand, more accessible, and deeply
            human.
          </p>
        </div>
        <div className="mission-card">
          <HeartHandshake />
          <b>Listen without judgement</b>
          <span>Expression comes before advice.</span>
        </div>
        <div className="mission-card">
          <Compass />
          <b>Find the next right step</b>
          <span>Small, realistic and personal.</span>
        </div>
        <div className="mission-card">
          <Users />
          <b>Reconnect with people</b>
          <span>Because healing rarely happens alone.</span>
        </div>
      </section>

      <section className="section pale-section" id="offers">
        <div className="section-heading">
          <span className="eyebrow">What HeartSpace offers</span>
          <h2 className="section-title">Support that meets you where you are</h2>
          <p>Explore in your own time. There is no “right” way to begin.</p>
        </div>
        <div className="offer-grid">
          <FeatureCard
            icon={MessageCircleHeart}
            tone="blue"
            title="A companion who listens"
            text="Share what’s on your mind in a respectful, private demonstration conversation."
            action="Open companion"
            page="companion"
          />
          <FeatureCard
            icon={Users}
            tone="lavender"
            title="A sense of belonging"
            text="Discover thoughtfully designed support circles and compassionate sample stories."
            action="Explore circles"
            page="connection"
          />
          <FeatureCard
            icon={LifeBuoy}
            tone="teal"
            title="Qualified human support"
            text="Find official Indian helplines, programmes and trusted service directories."
            action="Find help"
            page="professional"
          />
          <FeatureCard
            icon={GraduationCap}
            tone="peach"
            title="Support for student life"
            text="Practical help for exams, expectations, loneliness, career worries and more."
            action="Visit centre"
            page="student"
          />
        </div>
      </section>

      <section className="section how">
        <div className="section-heading">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">A soft path forward</h2>
        </div>
        <div className="steps">
          {[
            ["01", "Express", "Name what is happening without needing to explain it perfectly."],
            [
              "02",
              "Understand",
              "Receive a calm reflection and make a little space around the feeling.",
            ],
            [
              "03",
              "Connect",
              "Choose a next step: a tool, a person, a community or professional care.",
            ],
          ].map(([n, t, p]) => (
            <div className="step" key={n}>
              <span>{n}</span>
              <div>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section impact-callout">
        <div>
          <span className="eyebrow light">Social impact</span>
          <h2>
            Small connections.
            <br />
            Meaningful change.
          </h2>
          <p>
            HeartSpace imagines a future where students and underserved communities can find emotional
            support early, without shame or confusion.
          </p>
          <button className="button white" onClick={() => go("impact")}>
            Explore our impact vision
          </button>
        </div>
        <div className="impact-mosaic">
          <div>
            <GraduationCap />
            <b>Student wellbeing</b>
          </div>
          <div>
            <Heart />
            <b>Less stigma</b>
          </div>
          <div>
            <MessageCircleHeart />
            <b>More open conversations</b>
          </div>
          <div>
            <Compass />
            <b>Regional access</b>
          </div>
        </div>
      </section>

      <section className="section safety-strip">
        <ShieldCheck />
        <div>
          <h3>Built around dignity, privacy and responsible support</h3>
          <p>
            No compulsory registration. Private tools stay on this device. Clear AI limitations.
            Professional resources are always within reach.
          </p>
        </div>
        <button className="text-button" onClick={() => go("professional")}>
          View safety resources <ArrowRight size={16} />
        </button>
      </section>
      <Footer />
    </>
  );
}

function FeatureCard({
  icon: Icon,
  tone,
  title,
  text,
  action,
  page,
}: {
  icon: typeof Heart;
  tone: string;
  title: string;
  text: string;
  action: string;
  page: Page;
}) {
  return (
    <article className="feature-card">
      <div className={`feature-icon ${tone}`}>
        <Icon />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="text-button" onClick={() => go(page)}>
        {action}
        <ArrowRight size={16} />
      </button>
    </article>
  );
}

const feelings = [
  "Lonely",
  "Stressed",
  "Sad",
  "Overwhelmed",
  "Anxious",
  "Confused",
  "Emotionally exhausted",
  "Disconnected",
  "I just need someone to listen",
];
const needs = [
  "Someone to listen",
  "A little encouragement",
  "Help calming my mind",
  "Help understanding my thoughts",
  "Connection with another person",
  "Professional support",
];

function SupportBridge() {
  const [step, setStep] = useState(1);
  const [feeling, setFeeling] = useState("");
  const [need, setNeed] = useState("");
  const reset = () => {
    setStep(1);
    setFeeling("");
    setNeed("");
  };
  const responses: Record<string, string> = {
    Lonely:
      "Loneliness can make the world feel much quieter than it really is. Wanting closeness is not a weakness—it is a deeply human need.",
    Stressed:
      "You have been carrying a lot. Stress can narrow everything down to the next demand, but you deserve a moment that asks nothing of you.",
    Sad: "There is no need to rush sadness away. It makes sense to want gentleness and company while this feeling moves through you.",
    Overwhelmed:
      "When too many things arrive at once, even small tasks can feel impossible. You do not need to solve everything in this moment.",
    Anxious:
      "Your mind may be trying very hard to protect you by scanning every possibility. For now, we can help it return to what is here.",
    Confused:
      "Not having clear words is okay. Sometimes understanding begins by simply noticing what feels heavy.",
    "Emotionally exhausted":
      "Emotional tiredness is real. You are allowed to pause before deciding what comes next.",
    Disconnected:
      "Feeling far away from yourself or others can be unsettling. A small, safe point of contact can be enough for this moment.",
    "I just need someone to listen":
      "You do not have to turn this into a lesson or a solution. Your experience is worthy of being heard as it is.",
  };
  const activities: Record<string, string> = {
    "Someone to listen":
      "Write one honest sentence beginning with “What I wish someone understood is…” You do not have to share it.",
    "A little encouragement":
      "Place a hand over your heart and name one difficult thing you have already made it through.",
    "Help calming my mind":
      "Look around slowly and name three blue things. Let your exhale be a little longer than your inhale.",
    "Help understanding my thoughts":
      "Make two small lists: “What I know” and “What my worry is predicting.” Keep each to three lines.",
    "Connection with another person":
      "Send one low-pressure message: “I’ve been thinking of you. Do you have ten minutes to talk this week?”",
    "Professional support":
      "Save Tele-MANAS (14416) in your phone. You do not need to call now—making support easier to reach is already a step.",
  };
  return (
    <div className="bridge-page">
      <div className="bridge-top">
        <button className="back-link" onClick={() => go("home")}>
          <ArrowLeft /> Back home
        </button>
        <span>Private • No sign-in • About 2 minutes</span>
      </div>
      <div className="bridge-progress" aria-label={`Step ${step} of 3`}>
        <div style={{ width: `${(step / 3) * 100}%` }}></div>
      </div>
      <section className="bridge-card">
        <div className="step-label">STEP {step} OF 3</div>
        {step === 1 && (
          <>
            <div className="bridge-heading">
              <div className="illustrated-icon">
                <MoonStar />
              </div>
              <h1>
                How are you feeling <em>right now?</em>
              </h1>
              <p>Choose the closest match. It doesn’t have to be exact.</p>
            </div>
            <div className="choice-grid">
              {feelings.map((f) => (
                <button
                  className={`choice ${feeling === f ? "selected" : ""}`}
                  key={f}
                  onClick={() => setFeeling(f)}
                >
                  {f}
                  <span>{feeling === f && <Check />}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="bridge-heading">
              <div className="illustrated-icon">
                <HandHeart />
              </div>
              <h1>
                What would help you <em>most?</em>
              </h1>
              <p>We’ll shape your next step around what you need—not what you “should” do.</p>
            </div>
            <div className="choice-grid two">
              {needs.map((n) => (
                <button
                  className={`choice ${need === n ? "selected" : ""}`}
                  key={n}
                  onClick={() => setNeed(n)}
                >
                  {n}
                  <span>{need === n && <Check />}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 3 && (
          <div className="bridge-result">
            <div className="result-sun">
              <SunMedium />
            </div>
            <span className="eyebrow">A note for this moment</span>
            <h1>
              You deserve support,
              <br />
              <em>not pressure.</em>
            </h1>
            <p className="response">{responses[feeling]}</p>
            <div className="small-step">
              <div>
                <Leaf />
              </div>
              <span>
                <small>ONE GENTLE THING TO TRY</small>
                {activities[need]}
              </span>
            </div>
            <h3>Choose what feels right next</h3>
            <div className="destination-grid">
              <button onClick={() => go("companion")}>
                <MessageCircleHeart />
                <span>
                  <b>Talk to the companion</b>
                  <small>
                    {need === "Someone to listen"
                      ? "Stay with the feeling"
                      : "Reflect and find a next step"}
                  </small>
                </span>
                <ChevronRight />
              </button>
              <button onClick={() => go("connection")}>
                <Users />
                <span>
                  <b>Explore human connection</b>
                  <small>See stories and support circles</small>
                </span>
                <ChevronRight />
              </button>
              <button onClick={() => go("professional")}>
                <LifeBuoy />
                <span>
                  <b>Find professional help</b>
                  <small>Official and trusted resources</small>
                </span>
                <ChevronRight />
              </button>
              <button onClick={() => go(feeling.includes("exhausted") ? "wellness" : "student")}>
                <Wind />
                <span>
                  <b>
                    {feeling.includes("exhausted")
                      ? "Try a grounding exercise"
                      : "Visit student support"}
                  </b>
                  <small>Practical, gentle activities</small>
                </span>
                <ChevronRight />
              </button>
            </div>
            <button className="text-button restart" onClick={reset}>
              <RotateCcw /> Start again
            </button>
          </div>
        )}
        {step < 3 && (
          <div className="bridge-actions">
            <button
              className="button secondary"
              onClick={() => (step === 1 ? go("home") : setStep(step - 1))}
            >
              <ArrowLeft /> Back
            </button>
            <button
              className="button primary"
              disabled={step === 1 ? !feeling : !need}
              onClick={() => setStep(step + 1)}
            >
              Continue <ArrowRight />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

type SpeechRecognitionAlternativeLike = {
  transcript: string;
};

type SpeechRecognitionResultLike = {
  0: SpeechRecognitionAlternativeLike;
  length: number;
  isFinal: boolean;
};

type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
};

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechRecognitionConstructorLike =
  new () => SpeechRecognitionLike;

type WindowWithSpeechRecognition = Window & {
  SpeechRecognition?: SpeechRecognitionConstructorLike;
  webkitSpeechRecognition?: SpeechRecognitionConstructorLike;
};
const starters = [
  "I feel lonely today",
  "I am mentally exhausted",
  "I feel nobody understands me",
  "I am stressed about my future",
  "I cannot stop overthinking",
  "I am worried about my studies",
  "I just want someone to listen",
  "I don’t know how I am feeling",
];

function Companion() {
  const [mode, setMode] = useState<"listen" | "guide">("listen");
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: "Hi, I’m here with you. You don’t need to have the right words. What has today felt like for you?",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseInputRef = useRef("");
  useEffect(() => {
  if (endRef.current) {
    endRef.current.scrollIntoView({
      behavior: "smooth",
    });
  }
}, [messages, typing]);
const toggleVoiceInput = () => {
  setVoiceError("");

  // Stop recording if the microphone is already active
  if (recognitionRef.current) {
    recognitionRef.current.stop();
    setListening(false);
    return;
  }

  // Check browser support
  const browser = window as WindowWithSpeechRecognition;

  const SpeechRecognition =
    browser.SpeechRecognition || browser.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    setVoiceError(
      "Voice input is not supported in this browser. Please try Chrome or Microsoft Edge."
    );
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = true;

  // Preserve any text already typed
  baseInputRef.current = input.trim();

  recognition.onresult = (event) => {
    let transcript = "";

    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }

    const previousText = baseInputRef.current;
    const spokenText = transcript.trim();

    setInput(
      [previousText, spokenText].filter(Boolean).join(" ")
    );
  };

  recognition.onerror = (event) => {
    if (
      event.error === "not-allowed" ||
      event.error === "service-not-allowed"
    ) {
      setVoiceError(
        "Microphone permission denied. Please allow microphone access in your browser settings."
      );
    } else if (event.error === "no-speech") {
      setVoiceError("No speech detected. Please try again.");
    } else if (event.error === "audio-capture") {
      setVoiceError("Microphone not found. Check your microphone connection.");
    } else {
      setVoiceError("Voice input failed. Please try again.");
    }

    setListening(false);
  };

  recognition.onend = () => {
    setListening(false);
    recognitionRef.current = null;
  };

  try {
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  } catch {
    recognitionRef.current = null;
    setListening(false);
    setVoiceError("Could not start the microphone. Please try again.");
  }
};

  const reply = (text: string) => {
    const lower = text.toLowerCase();
    if (/(suicide|kill myself|self harm|hurt myself|end my life|want to die)/.test(lower)) {
      return "I’m really sorry you’re in this much pain. I’m glad you said something. I can’t keep you safe by myself—please call 112 if you may act now, or Tele-MANAS at 14416. If you can, move away from anything you could use to hurt yourself and tell a trusted person: “I’m not safe alone right now.”";
    }
    if (mode === "listen") {
      if (lower.includes("lonely") || lower.includes("alone"))
        return "Feeling lonely can hurt in a very physical way. I’m here to listen—not to rush you out of it. When does the loneliness feel strongest: in quiet moments, around other people, or somewhere else?";
      if (lower.includes("exhaust") || lower.includes("tired"))
        return "It sounds like you have had to keep going even when there was very little left in the tank. What has been taking the most out of you lately?";
      if (lower.includes("study") || lower.includes("exam"))
        return "It sounds like studies have become more than just work—they’re carrying fear and pressure too. Which part feels heaviest right now?";
      return "Thank you for trusting me with that. It sounds like there is a lot beneath those words. Would it help to tell me what happened just before you started feeling this way?";
    }
    if (lower.includes("lonely") || lower.includes("alone"))
      return "Let’s make connection feel smaller and safer. Choose one: send a simple “thinking of you” message, sit for ten minutes in a familiar shared space, or call someone without needing a big reason. Which feels least difficult?";
    if (lower.includes("overthink") || lower.includes("anx"))
      return "Try a “now, not later” reset: name one fact you know, one worry your mind is predicting, and one action that belongs only to today. We can do those three together.";
    if (lower.includes("study") || lower.includes("exam"))
      return "For the next 15 minutes, choose one tiny task—one page, three questions, or one concept. Put the rest on a parking list. Progress counts even when it is small.";
    return "We can make this more manageable. What is one part you can influence today, even slightly? We can turn that into a gentle ten-minute step.";
  };
  const send = (text = input) => {
    if (!text.trim() || typing) return;
    setMessages((m) => [...m, { from: "user", text: text.trim() }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: reply(text) }]);
    }, 850);
  };
  return (
    <div className="page companion-page">
      <PageIntro
        eyebrow="AI emotional companion"
        title="A quiet place to talk."
        text="Share at your own pace. UMEED’s companion listens first and offers gentle, practical support when you ask."
      />
      <div className="demo-disclosure">
        <Sparkles />
        <span>
          <b>Interactive demonstration mode</b> — Responses are thoughtfully pre-written, not
          generated by live AI. This is not therapy or emergency monitoring.
        </span>
      </div>
      <div className="chat-layout">
        <aside className="chat-side">
          <h3>How would you like me to respond?</h3>
          <button
            className={mode === "listen" ? "mode active" : "mode"}
            onClick={() => setMode("listen")}
          >
            <Heart />
            <span>
              <b>Listening mode</b>
              <small>Understanding before suggestions</small>
            </span>
            <Check />
          </button>
          <button
            className={mode === "guide" ? "mode active" : "mode"}
            onClick={() => setMode("guide")}
          >
            <Compass />
            <span>
              <b>Guidance mode</b>
              <small>Small, practical next steps</small>
            </span>
            <Check />
          </button>
          <div className="privacy-note">
  <ShieldCheck />
  <span>
    <b>Privacy matters</b>
    <small>
      Typed demo messages stay in this browser tab.
      Voice recognition may be processed by your browser's
      speech service. Avoid dictating highly sensitive information.
    </small>
  </span>
</div>
          <button
            className="clear-btn"
            onClick={() =>
              setMessages([
                { from: "bot", text: "We can begin again. What would you like me to understand?" },
              ])
            }
          >
            <Trash2 /> Clear conversation
          </button>
        </aside>
        <section className="chat-panel">
          <div className="chat-header">
            <div className="avatar">
              <Flower2 />
            </div>
            <div>
              <b>HeartSpace Companion</b>
              <span>
                <i></i> Demonstration mode
              </span>
            </div>
            <button className="mini-help" onClick={() => (window.location.href = "tel:14416")}>
              <Phone /> Get urgent help
            </button>
          </div>
          {messages.length <= 1 && (
            <div className="starter-area">
              <small>YOU CAN START WITH</small>
              <div>
                {starters.slice(0, 4).map((s) => (
                  <button key={s} onClick={() => send(s)}>
                    {s}
                    <ArrowRight />
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="messages" aria-live="polite">
            {messages.map((m, i) => (
              <div className={`message ${m.from}`} key={i}>
                {m.from === "bot" && (
                  <span className="tiny-avatar">
                    <Flower2 />
                  </span>
                )}
                <p>{m.text}</p>
              </div>
            ))}
            {typing && (
              <div className="message bot">
                <span className="tiny-avatar">
                  <Flower2 />
                </span>
                <p className="typing">
                  <i></i>
                  <i></i>
                  <i></i>
                </p>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label className="sr-only" htmlFor="message">
              Your message
            </label>
            <textarea
  id="message"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Share what’s on your mind…"
  rows={1}
  onKeyDown={(e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }}
/>

{/* Microphone button */}
<button
  type="button"
  onClick={toggleVoiceInput}
  disabled={typing}
  aria-label={listening ? "Stop voice input" : "Start voice input"}
  aria-pressed={listening}
  title={listening ? "Stop recording" : "Speak your message"}
  style={{
    width: "44px",
    height: "44px",
    minWidth: "44px",
    borderRadius: "50%",
    border: "1px solid #d5e5df",
    background: listening ? "#ffe5e5" : "#edf6f2",
    color: listening ? "#c0392b" : "#46796b",
    display: "grid",
    placeItems: "center",
    cursor: typing ? "not-allowed" : "pointer",
  }}
>
  {listening ? <MicOff size={20} /> : <Mic size={20} />}
</button>

{/* Send button */}
<button
  type="submit"
  disabled={!input.trim() || typing}
  aria-label="Send message"
>
  <Send />
</button>
          </form>
          {listening && (
  <p role="status" style={{ color: "#46796b", fontSize: "13px" }}>
    🎤 Listening... Speak now. Tap the microphone to stop.
  </p>
)}

{voiceError && (
  <p
    role="alert"
    style={{ color: "#c0392b", fontSize: "13px" }}
  >
    {voiceError}
  </p>
)}
          <p className="chat-limit">
            HeartSpace cannot diagnose conditions or replace a counsellor. In immediate danger, call{" "}
            <a href="tel:112">112</a>.
          </p>
        </section>
      </div>
    </div>
  );
}

const circles = [
  [
    "Student Support Circle",
    "A gentle space for study pressure, campus life and finding your footing.",
    ["exam stress", "hostel life", "motivation"],
    GraduationCap,
  ],
  [
    "Loneliness Support Circle",
    "For moments when you feel unseen, disconnected or far from home.",
    ["belonging", "making friends", "living alone"],
    Heart,
  ],
  [
    "Stress Management Circle",
    "Share calm, realistic ways to make demanding days more manageable.",
    ["boundaries", "rest", "overthinking"],
    Wind,
  ],
  [
    "Career Anxiety Circle",
    "A place to unpack uncertainty about work, purpose and next steps.",
    ["job search", "change", "confidence"],
    BriefcaseBusiness,
  ],
  [
    "Emotional Well-being Circle",
    "Learn to recognise emotions and respond to yourself with care.",
    ["self-awareness", "coping", "resilience"],
    Flower2,
  ],
  [
    "Personal Growth Circle",
    "Celebrate small steps and learn without perfection or comparison.",
    ["habits", "confidence", "reflection"],
    Sparkles,
  ],
  [
    "General Support Circle",
    "A welcoming starting point when you are not sure where you fit.",
    ["daily life", "listening", "encouragement"],
    Users,
  ],
] as const;

function Connection() {
  const [selected, setSelected] = useState(0);
const [joinLoading, setJoinLoading] = useState(false);
const [requestStatus, setRequestStatus] = useState<string | null>(null);
const [joinError, setJoinError] = useState("");
const [myRequests, setMyRequests] = useState<any[]>([]);
const [requestsLoading, setRequestsLoading] = useState(false);
const c = circles[selected];
const loadMyRequests = async () => {
  setRequestsLoading(true);

  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    setMyRequests([]);
    setRequestsLoading(false);
    return;
  }
  const { data: authData } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("circle_join_requests")
    .select("id, status, created_at, circle_id")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("My requests error:", error);
  } else {
    setMyRequests(data || []);
  }

  setRequestsLoading(false);
};
useEffect(() => {
  loadMyRequests();
}, []);

  const handleJoin = async () => {
  setJoinLoading(true);
  setJoinError("");
  setRequestStatus(null);

  try {
    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
      setJoinError("Please sign in before requesting to join a circle.");
      return;
    }

    const { data: circle, error: circleError } = await supabase
      .from("Support Circles")
      .select("id")
      .eq("name", c[0])
      .single();

    if (circleError || !circle) {
      throw new Error("Could not find this support circle.");
    }

    const { error: insertError } = await supabase
      .from("circle_join_requests")
      .insert({
        circle_id: circle.id,
        user_id: userData.user.id,
        status: "pending",
      });

    if (insertError) {
      if (insertError.code === "23505") {
        await loadMyRequests();
        setRequestStatus("pending");
        return;
      }

      console.error("Join request insert error:", insertError);
      throw new Error(insertError.message);
    }

    await loadMyRequests();
    setRequestStatus("pending");

  } catch (error) {
    console.error("Join request error:", error);

    setJoinError(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );

  } finally {
    setJoinLoading(false);
  }
};
  return (
    <div className="page connection-page">
      <PageIntro
        eyebrow="Human connection network"
        title="You are not the only one."
        text="Explore supportive spaces built around shared experiences, empathy and the simple relief of being understood."
      />
      <div className="safety-banner">
        <ShieldCheck />
        <div>
          <b>Safety before scale</b>
          <span>
           Support circle discussions shown here are fictional demonstrations.
Join requests are functional and require moderator approval.
Discussion posting remains disabled while additional safety and
moderation features are developed.
          </span>
        </div>
      </div>
      <div className="circle-layout">
        <div className="circle-grid">
          {circles.map((circle, i) => {
            const Icon = circle[3];
            return (
              <button
                key={circle[0]}
                onClick={() => setSelected(i)}
                className={`circle-card ${selected === i ? "selected" : ""}`}
              >
                <div>
                  <Icon />
                </div>
                <h3>{circle[0]}</h3>
                <p>{circle[1]}</p>
                <span>
                  Explore circle <ArrowRight />
                </span>
              </button>
            );
          })}
        </div>
        <aside className="circle-detail">
          <span className="demo-chip">FICTIONAL SAMPLE</span>
          <h2>{c[0]}</h2>
          <p>{c[1]}</p>
          <div className="topic-row">
            {c[2].map((x) => (
              <span key={x}>#{x}</span>
            ))}
          </div>
          <div className="sample-post">
            <div className="anon-avatar">A</div>
            <div>
              <b>Anonymous student · demonstration</b>
              <p>
                “Some days everyone seems to have their group figured out. I’m surrounded by people,
                but still feel alone. Has anyone else felt this way?”
              </p>
              <div className="reactions">
                <span>
                  <Heart size={15} /> You’re not alone · 12
                </span>
                <span>
                  <MessageCircleHeart size={15} /> 4 kind responses
                </span>
              </div>
            </div>
          </div>
          <div className="kind-response">
            <b>A compassionate response</b>
            <p>
              “Yes. Being around people isn’t always the same as feeling known. I’m glad you said it
              out loud. You deserve connections where you can be yourself.”
            </p>
          </div>
          <div className="guidelines">
            <h4>Circle agreements</h4>
            <ul>
              <li>Listen without judging or diagnosing</li>
              <li>Protect privacy; never share identifying details</li>
              <li>Encourage professional help when safety is at risk</li>
            </ul>
          </div>
          <button
  className="button primary full"
  onClick={handleJoin}
  disabled={joinLoading}
>
  {joinLoading ? "Submitting..." : "Request to join circle"}
</button>

{requestStatus === "pending" && (
  <div role="status" className="kind-response">
    <b>Request submitted! 💚</b>
    <p>Your request is pending moderator approval.</p>
  </div>
)}

{joinError && (
  <div role="alert" className="kind-response">
    <b>Unable to submit request</b>
    <p>{joinError}</p>
  </div>
)}
        </aside>
      </div>
            <div className="circle-detail">
        <h2>My Circle Requests</h2>

        {requestsLoading && <p>Loading your requests...</p>}

        {!requestsLoading && myRequests.length === 0 && (
          <p>You haven't requested to join any circles yet.</p>
        )}

        {myRequests.map((request) => {
          const circleName =
            circles.find((item) => item[0] === request.circleName)?.[0] ||
            "Support Circle";

          return (
            <div className="sample-post" key={request.id}>
              <b>{circleName}</b>
              <p>
  Status:{" "}
  <strong>
    {request.status === "pending"
      ? "⏳ Pending moderator approval"
      : request.status === "approved"
      ? "✅ Approved"
      : "❌ Rejected"}
  </strong>
</p>
              <p>
                Submitted: {new Date(request.created_at).toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const resources = [
  {
    name: "Tele-MANAS",
    category: "Tele-counselling",
    label: "Free government service",
    description:
      "Government of India’s 24/7 tele-mental health assistance and networking across states and union territories.",
    phone: "14416",
    site: "https://telemanas.mohfw.gov.in/",
  },
  {
    name: "Emergency Response Support System",
    category: "Emergency assistance",
    label: "National emergency number",
    description:
      "Pan-India emergency response for police, fire, health and other urgent assistance.",
    phone: "112",
    site: "https://www.mha.gov.in/emergency-response-support-system-erss",
  },
  {
    name: "National Mental Health Programme",
    category: "Government programmes",
    label: "Official information",
    description:
      "Ministry of Health and Family Welfare information on India’s mental health programme and district services.",
    site: "https://dghs.mohfw.gov.in/national-mental-health-programme.php",
  },
  {
  name: "MANODARPAN",
  category: "Student counselling",
  label: "Student support initiative",
  description: "Mental health and emotional support information for students.",
  site: "https://ncert.nic.in/manodarpan.php",
},
];

function Professional() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(resources.map((r) => r.category))];
  const filtered = resources.filter(
    (r) =>
      (category === "All" || r.category === category) &&
      `${r.name} ${r.description}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="page professional-page">
      <PageIntro
        eyebrow="Professional help directory"
        title="The right support can change the path."
        text="Start with verified official services. Reaching out is not an admission of failure—it is an act of care."
      />
      <div className="urgent-bar">
        <div>
          <Phone />
          <span>
            <b>Need help right now?</b>
            <small>
              For immediate danger, call 112. For mental health support in India, call Tele-MANAS.
            </small>
          </span>
        </div>
        <a href="tel:112">Call 112</a>
        <a href="tel:14416">Call 14416</a>
      </div>
      <div className="directory-tools">
        <label>
          <Search />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services or support type"
          />
        </label>
        <div className="filter-scroll">
          {categories.map((c) => (
            <button
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
              key={c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="resource-grid">
        {filtered.map((r) => (
          <article className="resource-card" key={r.name}>
            <div className="resource-head">
              <div>
                <LifeBuoy />
              </div>
              <span>{r.label}</span>
            </div>
            <small>{r.category}</small>
            <h3>{r.name}</h3>
            <p>{r.description}</p>
            <div className="resource-actions">
              {r.phone && (
                <a className="button primary" href={`tel:${r.phone}`}>
                  <Phone /> {r.phone}
                </a>
              )}
              <a className="button secondary" href={r.site}>
              Official website <ExternalLink />
              </a>
            </div>
          </article>
        ))}
        {!filtered.length && (
          <div className="empty">
            <Search />
            <h3>No resources match that search</h3>
            <p>Try another term or view all categories.</p>
            <button
              className="text-button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      <div className="verification-note">
        <ShieldCheck />
        <div>
          <h3>About this directory</h3>
          <p>
            HeartSpace lists only official programme information in this demonstration and does not
            endorse individual providers. Services can change; always confirm details on the
            official website. No invented ratings, prices or availability are shown.
          </p>
        </div>
      </div>
    </div>
  );
}

const studentTopics = [
  [
    "Exam Stress",
    "Your result matters, but it is not a measure of your worth.",
    [
      "Shrink the task: choose one 20-minute study target.",
      "Write worries on paper before beginning.",
      "Plan sleep as part of preparation, not a reward.",
    ],
    "Try 4–6 breathing: inhale for 4, exhale for 6, five times.",
  ],
  [
    "Hostel Loneliness",
    "A new place can feel lonely even when it is crowded.",
    [
      "Create one familiar evening ritual.",
      "Spend time in a shared space without pressure to talk.",
      "Invite one person for tea or a walk.",
    ],
    "Message someone from home with one ordinary detail from your day.",
  ],
  [
    "Academic Pressure",
    "Constant performance pressure can turn learning into fear.",
    [
      "Separate today’s work from the whole semester.",
      "Ask a teacher what “good enough” looks like.",
      "Notice comparison and return to your own plan.",
    ],
    "Unclench your jaw, drop your shoulders, and take three slow breaths.",
  ],
  [
    "Career Confusion",
    "You do not need your entire future mapped today.",
    [
      "List what energises you, not only job titles.",
      "Choose one person to ask about their work.",
      "Run a small experiment: course, project or shadowing.",
    ],
    "Write: “For the next three months, I’m curious about…”",
  ],
  [
    "Placement Anxiety",
    "Placements can make every rejection feel personal. It isn’t.",
    [
      "Set a daily application limit.",
      "Practise one answer, not the whole interview.",
      "Keep one non-placement activity in your week.",
    ],
    "Name three strengths with evidence from real moments.",
  ],
  [
    "Family Expectations",
    "Loving your family and wanting a different path can both be true.",
    [
      "Choose a calm time for the conversation.",
      "Use “I feel / I need” rather than blame.",
      "Ask a trusted adult to help mediate.",
    ],
    "Draft the conversation first. You do not have to send it.",
  ],
  [
    "Friendship Problems",
    "Conflict and distance can make campus feel very small.",
    [
      "Pause before sending the reactive message.",
      "Describe impact rather than assuming intention.",
      "Let one difficult friendship make room for others.",
    ],
    "Ask: “What do I need from a healthy friendship?”",
  ],
  [
    "Fear of Failure",
    "Fear often grows when one outcome carries your whole identity.",
    [
      "Define what you would learn if it goes badly.",
      "Remember a past recovery, not just a past success.",
      "Set a process goal you control.",
    ],
    "Complete: “Even if this is hard, I will still be…”",
  ],
  [
    "Financial Stress",
    "Money stress can take up enormous mental space.",
    [
      "List immediate needs before longer-term worries.",
      "Check official scholarships and student aid.",
      "Speak with your institution’s student support office.",
    ],
    "Take one administrative step, then pause without guilt.",
  ],
  [
    "Low Self-Confidence",
    "Confidence is often built after action, not before it.",
    [
      "Keep a small evidence list of things you handled.",
      "Replace “I can’t” with “I’m learning to”.",
      "Practise in low-stakes settings.",
    ],
    "Stand, breathe out slowly, and name one thing you did well today.",
  ],
];

function StudentCentre() {
  const [selected, setSelected] = useState(0);
  const topic = studentTopics[selected];
  return (
    <div className="page student-page">
      <PageIntro
        eyebrow="Student wellness centre"
        title="Student life is a lot to carry."
        text="Friendly, practical support for the parts of student life nobody puts on the timetable."
      />
      <div className="student-layout">
        <aside className="topic-list">
          <h3>What’s weighing on you?</h3>
          {studentTopics.map((t, i) => (
            <button
              key={t[0]}
              className={selected === i ? "active" : ""}
              onClick={() => setSelected(i)}
            >
              <span>{i + 1}</span>
              {t[0]}
              <ChevronRight />
            </button>
          ))}
        </aside>
        <section className="topic-panel">
          <div className="topic-visual">
            <GraduationCap />
          </div>
          <span className="eyebrow">You are more than one difficult season</span>
          <h2>{topic[0]}</h2>
          <p className="topic-lede">{topic[1]}</p>
          <h3>Three things that may help</h3>
          <div className="strategy-list">
            {topic[2].map((s, i) => (
              <div key={s}>
                <span>{i + 1}</span>
                <p>{s}</p>
              </div>
            ))}
          </div>
          <div className="grounding-card">
            <Wind />
            <div>
              <small>A 60-SECOND RESET</small>
              <p>{topic[3]}</p>
            </div>
          </div>
          <div className="topic-actions">
            <button className="button primary" onClick={() => go("companion")}>
              Talk it through
            </button>
            <button className="button secondary" onClick={() => go("professional")}>
              Find student support
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

const moods = [
  ["Happy", "☀"],
  ["Sad", "◒"],
  ["Lonely", "○"],
  ["Stressed", "≋"],
  ["Anxious", "⌁"],
  ["Angry", "△"],
  ["Confused", "?"],
  ["Exhausted", "◡"],
  ["Calm", "〜"],
  ["Hopeful", "✦"],
];
type MoodEntry = { mood: string; note: string; date: string };

function Wellness() {
  const [tab, setTab] = useState<"mood" | "journal" | "activities">("mood");
  

const exportWellnessPDF = () => {
  try {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 20;

    const cream = [250, 248, 240];
    const sage = [91, 125, 104];
    const darkGreen = [48, 79, 61];
    const textColor = [75, 75, 68];
    const lightSage = [221, 231, 218];
    const muted = [130, 137, 122];

    let y = 25;

    const drawFlower = (x: number, yPos: number, size: number) => {
      doc.setFillColor(213, 190, 174);

      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5;
        const px = x + Math.cos(angle) * size;
        const py = yPos + Math.sin(angle) * size;

        doc.ellipse(px, py, size * 0.55, size * 0.35, "F");
      }

      doc.setFillColor(190, 155, 105);
      doc.circle(x, yPos, size * 0.3, "F");
    };

    const drawSprig = (
      x: number,
      yPos: number,
      scale: number,
      direction: number
    ) => {
      doc.setDrawColor(...sage);
      doc.setLineWidth(0.6);

      doc.line(
        x,
        yPos,
        x + direction * 30 * scale,
        yPos - 38 * scale
      );

      for (let i = 0; i < 5; i++) {
        const progress = i / 5;
        const leafX = x + direction * 30 * scale * progress;
        const leafY = yPos - 38 * scale * progress;

        doc.setFillColor(...lightSage);

        doc.ellipse(
          leafX - direction * 3 * scale,
          leafY - 3 * scale,
          3 * scale,
          1.5 * scale,
          "F"
        );

        doc.ellipse(
          leafX + direction * 3 * scale,
          leafY - 7 * scale,
          3 * scale,
          1.5 * scale,
          "F"
        );
      }

      drawFlower(
        x + direction * 30 * scale,
        yPos - 38 * scale,
        3 * scale
      );
    };

    const paintPage = () => {
      doc.setFillColor(...cream);
      doc.rect(0, 0, pageWidth, pageHeight, "F");

      doc.setDrawColor(...lightSage);
      doc.setLineWidth(0.5);
      doc.line(margin, 15, pageWidth - margin, 15);

      drawSprig(12, 48, 0.55, 1);
      drawSprig(198, 255, 0.55, -1);
    };

    const addNewPage = () => {
      doc.addPage();
      paintPage();
      y = 27;
    };

    const addText = (
      value: string,
      size = 11,
      color = textColor,
      bold = false
    ) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      doc.setTextColor(...color);

      const lines = doc.splitTextToSize(value, 168);
      const lineHeight = size * 0.48 + 2;

      lines.forEach((line: string) => {
        if (y + lineHeight > 270) {
          addNewPage();
        }

        doc.text(line, margin, y);
        y += lineHeight;
      });

      y += 2;
    };

    const addHeading = (heading: string) => {
      if (y > 245) {
        addNewPage();
      }

      y += 4;
      addText(heading, 16, darkGreen, true);

      doc.setDrawColor(...lightSage);
      doc.setLineWidth(0.7);
      doc.line(margin, y, pageWidth - margin, y);

      y += 7;
    };

    const moodCheckIns: MoodEntry[] = JSON.parse(
      localStorage.getItem("umeed-moods") || "[]"
    );

    const journalEntries = Object.keys(localStorage)
      .filter((key) =>
        /^umeed-journal-.*-\d{4}-\d{2}-\d{2}$/.test(key)
      )
      .map((key) => {
        const rest = key.slice("umeed-journal-".length);
        const match = rest.match(/^(.*)-(\d{4}-\d{2}-\d{2})$/);

        return {
          type: match ? match[1] : "Personal reflection",
          date: match ? match[2] : "",
          text: localStorage.getItem(key) || "",
        };
      })
      .filter((entry) => entry.text.trim() !== "")
      .sort((a, b) => b.date.localeCompare(a.date));

    // COVER PAGE
    doc.setFillColor(...cream);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    drawSprig(18, 90, 1.5, 1);
    drawSprig(192, 215, 1.5, -1);

    drawFlower(105, 76, 5);

    doc.setTextColor(...sage);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text("A PERSONAL WELLNESS JOURNEY", 105, 105, {
      align: "center",
    });

    doc.setTextColor(...darkGreen);
    doc.setFont("times", "bold");
    doc.setFontSize(34);
    doc.text("HeartSpace", 105, 132, {
      align: "center",
    });

    doc.setDrawColor(...sage);
    doc.setLineWidth(0.8);
    doc.line(65, 143, 145, 143);

    doc.setFont("times", "italic");
    doc.setFontSize(19);
    doc.setTextColor(...sage);
    doc.text("My Wellness Journey", 105, 158, {
      align: "center",
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(...muted);
    doc.text(
      `Prepared on ${new Date().toLocaleDateString()}`,
      105,
      178,
      { align: "center" }
    );

    doc.setFont("times", "italic");
    doc.setFontSize(14);
    doc.setTextColor(...darkGreen);
    doc.text("Every Feeling Deserves a Place.", 105, 205, {
      align: "center",
    });

    // MOOD HISTORY
    addNewPage();
    addHeading("Mood Check-in History");

    if (moodCheckIns.length === 0) {
      addText("No mood check-ins have been saved yet.");
    } else {
      moodCheckIns.forEach((entry) => {
        addText(`Mood: ${entry.mood}`, 12, darkGreen, true);

        addText(
          `Date: ${new Date(entry.date).toLocaleString()}`,
          10,
          muted
        );

        if (entry.note) {
          addText(`Reflection: ${entry.note}`, 11);
        }

        y += 4;
      });
    }

    // JOURNAL REFLECTIONS
    y += 5;
    addHeading("Personal Journal Reflections");

    if (journalEntries.length === 0) {
      addText("No journal reflections have been saved yet.");
    } else {
      journalEntries.forEach((entry) => {
        addText(entry.type, 13, darkGreen, true);
        addText(`Date: ${entry.date}`, 10, muted);
        addText(entry.text, 11);
        y += 6;
      });
    }

    // CLOSING PAGE
    addNewPage();

    drawSprig(20, 95, 1.4, 1);
    drawSprig(190, 210, 1.4, -1);
    drawFlower(105, 105, 5);

    doc.setFont("times", "bold");
    doc.setFontSize(25);
    doc.setTextColor(...darkGreen);
    doc.text("A gentle reminder", 105, 145, {
      align: "center",
    });

    doc.setFont("times", "italic");
    doc.setFontSize(16);
    doc.setTextColor(...sage);

    doc.text(
      [
        "Your feelings matter.",
        "Your journey matters.",
        "Take each day at your own pace.",
      ],
      105,
      165,
      {
        align: "center",
        lineHeightFactor: 1.8,
      }
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...muted);
    doc.text("HeartSpace", 105, 215, {
      align: "center",
    });

    // PAGE NUMBERS
    const totalPages = doc.getNumberOfPages();

    for (let i = 2; i <= totalPages; i++) {
      doc.setPage(i);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...muted);

      doc.text(
        `HeartSpace  |  ${i} of ${totalPages}`,
        105,
        287,
        { align: "center" }
      );
    }

    doc.save("HeartSpace-Premium-Wellness-Report.pdf");
  } catch (error) {
    console.error("PDF export error:", error);
    alert("Unable to create your wellness PDF. Please try again.");
  }
};

  return (
    <div className="page wellness-page">
      <PageIntro
        eyebrow="My wellness"
        title="Small rituals. Your own pace."
        text="Private tools for noticing patterns, making space for thoughts and returning to the present."
      />
      <div className="wellness-tabs">
        <button className={tab === "mood" ? "active" : ""} onClick={() => setTab("mood")}>
          <SunMedium /> Mood tracker
        </button>
        <button className={tab === "journal" ? "active" : ""} onClick={() => setTab("journal")}>
          <BookHeart /> Personal journal
        </button>
        <button
          className={tab === "activities" ? "active" : ""}
          onClick={() => setTab("activities")}
        >
          <Wind /> Feel better
        </button>
      </div>
            <div className="wellness-export">
        <button
  type="button"
  className="button secondary"
  onClick={exportWellnessPDF}
>
  <Download size={18} />
  Download wellness report (PDF)
</button>
        <p>
          Keep a personal backup of your mood check-ins and journal entries.
        </p>
      </div>
      {tab === "mood" && <MoodTracker />}
      {tab === "journal" && <Journal />}
      {tab === "activities" && <Activities />}
    </div>
  );
}

function MoodTracker() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [entries, setEntries] = useState<MoodEntry[]>(() =>
    JSON.parse(localStorage.getItem("umeed-moods") || "[]"),
  );
 const save = () => {
  if (!mood) {
    setSaveMessage("Please select your mood first.");
    return;
  }

  const next = [
    ...entries,
    {
      mood,
      note,
      date: new Date().toISOString(),
    },
  ];

  try {
    localStorage.setItem("umeed-moods", JSON.stringify(next));

    setEntries(next);
    setMood("");
    setNote("");
    setSaveMessage("Your check-in has been saved successfully! 💚");
  } catch (error) {
    setSaveMessage("Unable to save. Please check your browser storage settings.");
  }
};
const deleteCheckIn = (date: string) => {
  if (window.confirm("Are you sure you want to delete this check-in?")) {
    const next = entries.filter((entry) => entry.date !== date);

    try {
      localStorage.setItem("umeed-moods", JSON.stringify(next));
      setEntries(next);
    } catch (error) {
      setSaveMessage("Unable to delete this check-in.");
    }
  }
};
  return (
    <div className="tool-card mood-tool">
      <section>
        <span className="eyebrow">A gentle check-in</span>
        <h2>How are you feeling today?</h2>
        <p>There is no good or bad mood. Just notice what is here.</p>
        <div className="mood-grid">
          {moods.map(([m, symbol]) => (
            <button key={m} className={mood === m ? "selected" : ""} onClick={() => setMood(m)}>
              <span>{symbol}</span>
              {m}
            </button>
          ))}
        </div>
        <label className="note-field">
          <span>
            Add a note <small>optional</small>
          </span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What might be contributing to this feeling?"
          />
        </label>
        <button
  type="button"
  className="button primary"
  disabled={!mood}
  onClick={save}
>
  Save today's check-in
</button>

{saveMessage && (
  <p role="status" style={{ marginTop: "12px", color: "#46796b" }}>
    {saveMessage}
  </p>
)}
      </section>
      <aside className="mood-chart">
        <h3>Your recent check-ins</h3>
        <p>Private on this device</p>
        {entries.length ? (
          <div className="chart">
            {entries.map((e, i) => {
              const height = 35 + moods.findIndex((x) => x[0] === e.mood) * 5;
              return (
                <div key={i} title={`${e.mood}${e.note ? `: ${e.note}` : ""}`}>
                  <span style={{ height }}></span>
                  <b>{moods.find((x) => x[0] === e.mood)?.[1]}</b>
                  <small>{new Date(e.date).toLocaleDateString("en", { weekday: "short" })}</small>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-mini">
            <MoonStar />
            <b>Your chart will grow here</b>
            <span>Save a check-in to begin noticing your week.</span>
          </div>
        )}
        <div className="reflection-note">
          <CircleHelp />
          <span>
            Mood patterns are for personal reflection only. They are not a diagnosis or medical
            assessment.
          </span>
        </div>
            </aside>

      <div className="mood-history">
        <h2>Your mood history</h2>
        <p>All your saved check-ins, stored privately on this device.</p>

        {entries.length > 0 ? (
          [...entries].reverse().map((entry, index) => (
            <article
              key={`${entry.date}-${index}`}
              className="mood-history-item"
            >
              <div>
                <b>{entry.mood}</b>
                <small>
                  {new Date(entry.date).toLocaleString("en", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}
                </small>

                {entry.note && (
                  <p>{entry.note}</p>
                )}
              </div>

              <button
                type="button"
                className="icon-btn"
                title="Delete check-in"
                onClick={() => deleteCheckIn(entry.date)}
              >
                <Trash2 size={16} />
              </button>
            </article>
          ))
        ) : (
          <p>No mood check-ins saved yet.</p>
        )}
      </div>
    </div>
  );
}

const journalTypes = [
  "Daily reflection",
  "Gratitude journal",
  "Unsent letter",
  "Future-self letter",
  "Personal achievement",
];
function Journal() {
  const [type, setType] = useState(journalTypes[0]);
  const today = new Date().toLocaleDateString("en-CA");

const [text, setText] = useState(
  () => localStorage.getItem(`umeed-journal-${journalTypes[0]}-${today}`) || "",
);
  const [saved, setSaved] = useState(false);
  const [history, setHistory] = useState<
  { date: string; text: string }[]
>([]);

useEffect(() => {
  const allEntries: { date: string; text: string }[] = [];

  journalTypes.forEach((journalType) => {
    Object.keys(localStorage).forEach((key) => {
      const prefix = `umeed-journal-${journalType}-`;

      if (key.startsWith(prefix)) {
        const date = key.slice(prefix.length);
        const entryText = localStorage.getItem(key);

        if (entryText) {
          allEntries.push({
            date,
            text: entryText,
          });
        }
      }
    });
  });

  setHistory(
    allEntries.sort((a, b) => b.date.localeCompare(a.date))
  );
}, [type, saved]);
  const changeType = (t: string) => {
  setType(t);
  setText(localStorage.getItem(`umeed-journal-${t}-${today}`) || "");
  setSaved(false);
};
  const save = () => {
  localStorage.setItem(`umeed-journal-${type}-${today}`, text);
  setSaved(true);
  setTimeout(() => setSaved(false), 1800);
};
 const clear = () => {
  if (window.confirm("Clear only today's entry from this device?")) {
    setText("");
    localStorage.removeItem(`umeed-journal-${type}-${today}`);
    setSaved(false);
  }
};
  return (
    <div className="tool-card journal-tool">
      <aside>
        <span className="eyebrow">Choose a page</span>
        {journalTypes.map((t) => (
          <button key={t} className={type === t ? "active" : ""} onClick={() => changeType(t)}>
            <BookHeart />
            {t}
            <ChevronRight />
          </button>
        ))}
        <div className="privacy-note">
          <ShieldCheck />
          <span>
            <b>Yours alone</b>
            <small>
              Entries are stored only in this browser’s local storage and never transmitted.
            </small>
          </span>
        </div>
      </aside>
      <section>
        <div className="journal-head">
          <div>
            <small>{new Date().toLocaleDateString("en", { dateStyle: "long" })}</small>
            <h2>{type}</h2>
          </div>
          <button className="icon-btn" onClick={clear} title="Clear entry">
            <Trash2 />
          </button>
        </div>
        <p className="prompt">
          {type === "Gratitude journal"
            ? "What are three small things that made today a little softer?"
            : type === "Unsent letter"
              ? "Say what you need to say, without needing to send it."
              : type === "Future-self letter"
                ? "What do you hope your future self remembers about this season?"
                : type === "Personal achievement"
                  ? "What did you handle, try or learn—even if nobody noticed?"
                  : "What has been taking up space in your mind today?"}
        </p>
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSaved(false);
          }}
          placeholder="Begin wherever you are…"
        />
        <div className="journal-footer">
          <span>{text.trim().split(/\s+/).filter(Boolean).length} words</span>
          <button className="button primary" onClick={save}>
            {saved ? (
              <>
                <Check /> Saved privately
              </>
            ) : (
              "Save on this device"
            )}
          </button>
        </div>
                <div className="reflection-history">
          <h3>Previous reflections</h3>

          {history.length > 0 ? (
            history.map((entry, index) => (
              <article key={`${entry.date}-${index}`}>
                <div className="reflection-history-header">
  <b>
    {new Date(`${entry.date}T00:00:00`).toLocaleDateString(
      "en",
      { dateStyle: "long" }
    )}
  </b>

  <button
    type="button"
    onClick={() => {
      if (window.confirm("Delete this reflection permanently?")) {
        journalTypes.forEach((journalType) => {
          const key = `umeed-journal-${journalType}-${entry.date}`;

          const stored = localStorage.getItem(key);

          if (stored === entry.text) {
            localStorage.removeItem(key);
          }
        });

        setHistory((previous) =>
          previous.filter(
            (item) => !(item.date === entry.date && item.text === entry.text)
          )
        );

        if (entry.date === today && entry.text === text) {
          setText("");
          setSaved(false);
        }
      }
    }}
  >
    <Trash2 size={16} /> Delete
  </button>
</div>

<p style={{ whiteSpace: "pre-wrap" }}>{entry.text}</p>
              </article>
            ))
          ) : (
            <p>Your saved reflections will appear here.</p>
          )}
        </div>
      </section>
    </div>
  );
}

const activityList = [
  ["Two-minute breathing", 120, "Breathe in gently… then let the exhale be longer.", Wind],
  [
    "Five-senses grounding",
    150,
    "Notice 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.",
    Compass,
  ],
  [
    "Guided relaxation",
    180,
    "Soften your forehead, release your jaw, and let your shoulders drop.",
    Leaf,
  ],
  [
    "Short mindful break",
    60,
    "For this minute, nothing needs to be solved. Notice each breath arrive.",
    Clock3,
  ],
  [
    "Positive self-reflection",
    120,
    "Remember one moment when you were kind, capable or brave.",
    Star,
  ],
  [
    "Gentle movement",
    90,
    "Roll your shoulders slowly, stretch your hands, and move without strain.",
    Sparkles,
  ],
] as const;
function Activities() {
  const [chosen, setChosen] = useState(0);
  const [left, setLeft] = useState(activityList[0][1]);
  const [running, setRunning] = useState(false);
  const activity = activityList[chosen];
  useEffect(() => {
    setLeft(activity[1]);
    setRunning(false);
  }, [chosen, activity]);
  useEffect(() => {
    if (!running || left <= 0) return;
    const timer = window.setInterval(() => setLeft((v) => v - 1), 1000);
    return () => clearInterval(timer);
  }, [running, left]);
  const pct = 100 - (left / activity[1]) * 100;
  return (
    <div className="tool-card activity-tool">
      <aside>
        {activityList.map((a, i) => {
          const Icon = a[3];
          return (
            <button
              key={a[0]}
              className={chosen === i ? "active" : ""}
              onClick={() => setChosen(i)}
            >
              <Icon />
              <span>
                <b>{a[0]}</b>
                <small>{Math.ceil(a[1] / 60)} min</small>
              </span>
              <ChevronRight />
            </button>
          );
        })}
      </aside>
      <section>
        <span className="eyebrow">A pause for right now</span>
        <h2>{activity[0]}</h2>
        <p>{activity[2]}</p>
        <div
          className={`breath-visual ${running ? "running" : ""}`}
          style={{ "--progress": `${pct * 3.6}deg` } as React.CSSProperties}
        >
          <div>
            <Wind />
            <b>
              {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
            </b>
            <small>
              {left === 0 ? "Complete" : running ? "Breathe gently" : "Ready when you are"}
            </small>
          </div>
        </div>
        <div className="timer-actions">
          <button
            className="button primary"
            onClick={() => (left === 0 ? setLeft(activity[1]) : setRunning((v) => !v))}
          >
            {left === 0 ? (
              <>
                <RotateCcw /> Again
              </>
            ) : running ? (
              "Pause"
            ) : (
              <>
                <Play /> Begin
              </>
            )}
          </button>
          <button
            className="button secondary"
            onClick={() => {
              setRunning(false);
              setLeft(activity[1]);
            }}
          >
            Reset
          </button>
        </div>
        <small className="body-note">
          Move or breathe only in ways that feel comfortable. Stop if you feel unwell.
        </small>
      </section>
    </div>
  );
}

function Impact() {
  const indicators = [
    ["People reached", "—", Users],
    ["Support resources accessed", "—", LifeBuoy],
    ["Awareness activities", "—", Sparkles],
    ["Community initiatives", "—", HeartHandshake],
    ["Professional support referrals", "—", Compass],
  ];
  return (
    <div className="page impact-page">
      <PageIntro
        eyebrow="Our social impact vision"
        title="Small connections. Meaningful change."
        text="HeartSpace is designed to make emotional support easier to find, easier to understand and safer to begin."
      />
      <div className="impact-values">
        {[
          "Improved access to emotional support",
          "Student well-being awareness",
          "Less stigma around expressing feelings",
          "Kindness and human connection",
          "Professional resource access",
          "Regional-language accessibility",
        ].map((v, i) => (
          <div key={v}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <h3>{v}</h3>
            <p>
              {
                [
                  "A welcoming first step that does not require registration.",
                  "Practical support for the pressures students actually face.",
                  "Language that treats feelings as human—not shameful.",
                  "Tools that encourage safe, meaningful moments of care.",
                  "Clear pathways from self-help to qualified human support.",
                  "A future roadmap shaped around inclusion and local context.",
                ][i]
              }
            </p>
          </div>
        ))}
      </div>
      <section className="dashboard-demo">
        <div className="dashboard-head">
          <div>
            <span className="eyebrow">Impact dashboard</span>
            <h2>What we hope to measure responsibly</h2>
          </div>
          <span className="demo-chip">ILLUSTRATIVE DEMONSTRATION DATA</span>
        </div>
        <div className="indicator-grid">
          {indicators.map(([label, value, Icon]) => (
            <div key={label as string}>
              <Icon />
              <b>{value as string}</b>
              <span>{label as string}</span>
            </div>
          ))}
        </div>
        <p>
          No real user counts, referrals or achievements are claimed. A future production dashboard
          would report only consent-based, privacy-preserving aggregate measures.
        </p>
      </section>
      <div className="brand-finale">
        <SunMedium />
        <h2>
          One conversation can make a difference.
          <br />
          One connection can restore hope.
        </h2>
        <p>Every Feelings Deserves a Place</p>
        <button className="button white" onClick={() => go("bridge")}>
          Find your next step
        </button>
      </div>
    </div>
  );
}
function ModeratorDashboard() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRequests = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("circle_join_requests")
      .select("id, circle_id, user_id, status, created_at")
      .eq("status", "pending")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (!data || data.length === 0) {
      setRequests([]);
      setLoading(false);
      return;
    }

    const circleIds = [...new Set(data.map((r) => r.circle_id))];

    const { data: circlesData, error: circlesError } = await supabase
      .from("Support Circles")
      .select("id, name")
      .in("id", circleIds);

    if (circlesError) {
      setError(circlesError.message);
      setLoading(false);
      return;
    }

    const updatedRequests = data.map((request) => ({
      ...request,
      circleName:
        circlesData?.find((circle) => circle.id === request.circle_id)?.name ||
        "Unknown circle",
    }));

    setRequests(updatedRequests);
    setLoading(false);
  };

  
const updateRequest = async (
  requestId: string,
  newStatus: "approved" | "rejected"
) => {
  setError("");

  const { data, error } = await supabase
    .from("circle_join_requests")
    .update({ status: newStatus })
    .eq("id", requestId)
    .select("id, status")
    .maybeSingle();

  if (error) {
    console.error("UPDATE REQUEST ERROR:", error);
    setError(error.message);
    return;
  }

  if (!data) {
    setError(
      "Request was not updated. Check the request ID and Supabase UPDATE permissions."
    );
    return;
  }

  console.log("REQUEST STATUS UPDATED:", data);

  setRequests((previous) =>
    previous.filter((request) => request.id !== requestId)
  );
};

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="page">
      <PageIntro
        eyebrow="HeartSpace administration"
        title="Moderator Dashboard"
        text="Review support circle requests with care and compassion."
      />

      <div className="circle-detail">
        <h2>Pending Join Requests</h2>

        <button
          className="button secondary"
          onClick={loadRequests}
          disabled={loading}
        >
          Refresh Requests
        </button>

        {loading && <p>Loading requests...</p>}

        {error && <p role="alert">{error}</p>}

        {!loading && !error && requests.length === 0 && (
          <p>No pending requests right now.</p>
        )}

        {requests.map((request) => (
          <div className="sample-post" key={request.id}>
            <div>
              <b>{request.circleName}</b>
              <p>Request status: Pending</p>
              <p>
                Submitted:{" "}
                {new Date(request.created_at).toLocaleString()}
              </p>

              <button
                className="button primary"
                onClick={() =>
                  updateRequest(request.id, "approved")
                }
              >
                Approve
              </button>

              <button
                className="button secondary"
                onClick={() =>
                  updateRequest(request.id, "rejected")
                }
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div>
          <button className="brand footer-brand" onClick={() => go("home")}>
            <span className="brand-mark">
              <SunMedium />
            </span>
            <span>
              <b>HeartSpace</b>
              <small>Every Feeling Deserves a Place</small>
            </span>
          </button>
          <p>
            A little support. A real connection.
            <br />A reason to hope.
          </p>
        </div>
        <div>
          <b>Explore</b>
          <button onClick={() => go("bridge")}>Support Bridge</button>
          <button onClick={() => go("companion")}>AI Companion</button>
          <button onClick={() => go("connection")}>Human Connection</button>
        </div>
        <div>
          <b>Support</b>
          <button onClick={() => go("professional")}>Professional Help</button>
          <button onClick={() => go("student")}>Student Wellness</button>
          <button onClick={() => go("wellness")}>Private Wellness Tools</button>
        </div>
        <div>
          <b>In a crisis</b>
          <a href="tel:112">Emergency: 112</a>
          <a href="tel:14416">Tele-MANAS: 14416</a>
          <span>HeartSpace is not a crisis service.</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 HeartSpace. A social-impact demonstration.</span>
        <span>Privacy first • Responsible AI • Human support matters</span>
      </div>
    </footer>
  );
}

export default App;
