import { useState, useEffect } from "react";

const WEEKS = [
  {
    id: 1,
    title: "Basics & Begrüßungen",
    subtitle: "Erstmal die Grundlagen, Digga",
    icon: "🤙",
    color: "#FF6B35",
    words: [
      {
        term: "Digga / Diggah",
        meaning: "Kumpel, Freund – universelle Anrede",
        example: "Digga, was geht bei dir?",
        level: "Einsteiger",
        origin: "Kommt aus Hamburg, vom Wort 'Dicker'",
        dosDonts: "✅ Unter Freunden / ❌ Im Meeting mit dem Chef"
      },
      {
        term: "Brudi / Bruder",
        meaning: "Enger Freund, wie ein Bruder",
        example: "Brudi, ich schwör, das war so wild!",
        level: "Einsteiger",
        origin: "Aus dem Arabischen/Türkischen Sprachraum übernommen",
        dosDonts: "✅ Unter Kumpels / ❌ In der E-Mail an HR"
      },
      {
        term: "Alda / Alta",
        meaning: "Alter! – Ausruf der Überraschung oder Anrede",
        example: "Alda, hast du das gesehen?!",
        level: "Einsteiger",
        origin: "Verkürzung von 'Alter', seit den 90ern populär",
        dosDonts: "✅ Wenn was Krasses passiert / ❌ Beim Elternabend"
      },
      {
        term: "Sheesh",
        meaning: "Wow! Ausdruck von Erstaunen oder Bewunderung",
        example: "Sheesh, die neue PlayStation ist krass!",
        level: "Einsteiger",
        origin: "Aus dem Englischen/Arabischen, viral durch TikTok",
        dosDonts: "✅ Wenn du beeindruckt bist / ❌ Zu oft benutzen = cringe"
      },
      {
        term: "Was geht? / Was geht ab?",
        meaning: "Was ist los? Wie geht's?",
        example: "Hey, was geht heute Abend?",
        level: "Einsteiger",
        origin: "Klassiker seit den 2000ern, immer noch aktuell",
        dosDonts: "✅ Lockerer Gesprächseinstieg / ❌ Am Telefon mit Kunden"
      }
    ],
    challenge: "Begrüße diese Woche mindestens einmal jemanden mit 'Was geht, Digga?' und beobachte die Reaktion. 😄"
  },
  {
    id: 2,
    title: "Bewertungen & Meinungen",
    subtitle: "Von cringe bis goated",
    icon: "🔥",
    color: "#E91E63",
    words: [
      {
        term: "Cringe / cringy",
        meaning: "Peinlich, fremdschämen – das Schlimmste überhaupt",
        example: "Der Tanz von Papa war so cringe.",
        level: "Einsteiger",
        origin: "Englisch 'to cringe' = zusammenzucken. Jugendwort 2021",
        dosDonts: "✅ Wenn dir jemand peinlich ist / ❌ Deine eigenen Witze so nennen"
      },
      {
        term: "Sus",
        meaning: "Verdächtig, suspekt, nicht vertrauenswürdig",
        example: "Der Typ ist irgendwie sus, Digga.",
        level: "Einsteiger",
        origin: "Aus dem Spiel 'Among Us' – 'suspicious' abgekürzt",
        dosDonts: "✅ Wenn was komisch wirkt / ❌ Im Compliance-Report 😂"
      },
      {
        term: "Lost",
        meaning: "Ahnungslos, planlos, neben der Spur",
        example: "Er checkt gar nichts, der ist komplett lost.",
        level: "Einsteiger",
        origin: "Jugendwort 2020, aus dem Englischen",
        dosDonts: "✅ Wenn jemand nichts rafft / ❌ Über deinen Vorgesetzten (laut)"
      },
      {
        term: "Slay",
        meaning: "Etwas richtig gut machen, alle beeindrucken",
        example: "Dein Outfit heute? Absoluter Slay!",
        level: "Fortgeschritten",
        origin: "Aus der Drag/LGBTQ+ Community, mainstream durch TikTok",
        dosDonts: "✅ Als Kompliment / ❌ Ironisch zu jemandem der sich Mühe gibt"
      },
      {
        term: "Goated / GOAT",
        meaning: "Greatest Of All Time – der/die Beste überhaupt",
        example: "Messi ist einfach goated.",
        level: "Fortgeschritten",
        origin: "Englisches Akronym, in Deutschland durch Gaming/Sport verbreitet",
        dosDonts: "✅ Für echte Bewunderung / ❌ Inflationär verwenden"
      }
    ],
    challenge: "Bewerte diese Woche 3 Alltagssituationen mit Jugendsprache: z.B. 'Das Essen war ein Slay' oder 'Der Film war cringe'."
  },
  {
    id: 3,
    title: "Flexen & Angeben",
    subtitle: "Zeig was du hast (oder auch nicht)",
    icon: "💪",
    color: "#9C27B0",
    words: [
      {
        term: "Flexen",
        meaning: "Angeben, protzen, zeigen was man hat",
        example: "Er flext die ganze Zeit mit seinem neuen Auto.",
        level: "Einsteiger",
        origin: "Englisch 'to flex' = Muskeln anspannen/zeigen",
        dosDonts: "✅ Wenn jemand offensichtlich angibt / ❌ Zu viel selbst flexen = uncool"
      },
      {
        term: "Drip",
        meaning: "Cooler Style, gutes Outfit, modisch on point",
        example: "Boah, dein Drip heute ist heftig!",
        level: "Fortgeschritten",
        origin: "Aus der US-Hip-Hop-Kultur, tropft vor Style",
        dosDonts: "✅ Als Outfit-Kompliment / ❌ Für dein eigenes Outfit (= flexen)"
      },
      {
        term: "No Cap / Kein Cap",
        meaning: "Kein Scherz, ehrlich, ohne Lüge",
        example: "Das war der beste Döner ever, no cap!",
        level: "Fortgeschritten",
        origin: "US-Slang, 'cap' = Lüge. No cap = die Wahrheit",
        dosDonts: "✅ Um Aussagen zu bekräftigen / ❌ Wenn du eigentlich lügst 😅"
      },
      {
        term: "Vibe / Vibes",
        meaning: "Stimmung, Atmosphäre, Ausstrahlung",
        example: "Die Party hatte richtig gute Vibes.",
        level: "Einsteiger",
        origin: "Englisch, seit 2020er Jahren überall in der deutschen Jugendsprache",
        dosDonts: "✅ Für Stimmungsbeschreibungen / ❌ 'Vibe Check' bei deinem Teenager"
      },
      {
        term: "Gönnung / Gönn dir",
        meaning: "Gönnen = sich etwas Gutes tun, genießen",
        example: "Neues iPhone? Gönn dir, Brudi!",
        level: "Einsteiger",
        origin: "Deutsches Wort, durch Rapper wie Kollegah geprägt",
        dosDonts: "✅ Jemanden ermutigen / ❌ Sarkastisch verwenden"
      }
    ],
    challenge: "Wenn du diese Woche etwas Neues kaufst oder dir gönnst: Sag laut 'Gönn dir!' und beobachte ob deine Kids reagieren."
  },
  {
    id: 4,
    title: "Gefühle & Reaktionen",
    subtitle: "Von safe bis ich bin dead",
    icon: "😭",
    color: "#00BCD4",
    words: [
      {
        term: "Ich bin dead / ich sterbe",
        meaning: "Das ist so lustig, ich kann nicht mehr",
        example: "Hast du das Meme gesehen? Ich bin dead 😂",
        level: "Einsteiger",
        origin: "Übersetzung von 'I'm dead' aus dem US-Internet-Slang",
        dosDonts: "✅ Wenn etwas extrem lustig ist / ❌ In ernsthaften Situationen"
      },
      {
        term: "Safe",
        meaning: "Sicher, auf jeden Fall, 100 Prozent",
        example: "Kommst du morgen? – Safe, Brudi!",
        level: "Einsteiger",
        origin: "Englisch 'safe', als Bestätigung verwendet",
        dosDonts: "✅ Als starke Zustimmung / ❌ Ersetzt nicht 'ja' in Verträgen 😄"
      },
      {
        term: "Real talk",
        meaning: "Jetzt mal ehrlich, im Ernst",
        example: "Real talk, du musst mehr für die Schule tun.",
        level: "Einsteiger",
        origin: "Aus dem US-Hip-Hop, für ernste Gespräche",
        dosDonts: "✅ Wenn du ehrlich sein willst / ❌ Vor jeder Aussage (nervt)"
      },
      {
        term: "Bre / Bre",
        meaning: "Bruder – kurze Anrede für Kumpel",
        example: "Bre, chill mal, das wird schon.",
        level: "Fortgeschritten",
        origin: "Noch kürzere Version von 'Bruder/Brudi'",
        dosDonts: "✅ Ultra-lässig unter Freunden / ❌ Mit Leuten die du siezt"
      },
      {
        term: "Triggern",
        meaning: "Aufregen, provozieren, emotional auslösen",
        example: "Dieses Geräusch triggert mich so hart.",
        level: "Einsteiger",
        origin: "Englisch, ursprünglich psychologischer Begriff, jetzt Alltagssprache",
        dosDonts: "✅ Für Alltagsnervereien / ❌ Psychische Probleme damit verharmlosen"
      }
    ],
    challenge: "Antworte diese Woche mindestens 3x mit 'Safe!' statt 'Ja, klar' und schau was passiert."
  },
  {
    id: 5,
    title: "Fortgeschritten & Trends",
    subtitle: "Level up, du Ehrenmann",
    icon: "👑",
    color: "#FF9800",
    words: [
      {
        term: "Ehrenmann / Ehrenfrau",
        meaning: "Jemand der etwas Gutes tut, respektabel",
        example: "Du hast mir Essen mitgebracht? Ehrenmann!",
        level: "Einsteiger",
        origin: "Jugendwort 2018, deutsch-türkischer Sprachraum",
        dosDonts: "✅ Als echtes Kompliment / ❌ Ironisch = beleidigend"
      },
      {
        term: "NPC",
        meaning: "Jemand der willenlos durchs Leben geht, keine eigene Meinung",
        example: "Der läuft einfach nur rum wie ein NPC.",
        level: "Fortgeschritten",
        origin: "Gaming: Non-Playable Character, viral durch TikTok",
        dosDonts: "✅ Lustig über Alltagssituationen / ❌ Direkt zu jemandem sagen"
      },
      {
        term: "Rizz",
        meaning: "Charme, Charisma, Flirt-Talent",
        example: "Der hat aber Rizz, wie der mit ihr redet!",
        level: "Fortgeschritten",
        origin: "Kurzform von 'Charisma', popularisiert durch Kai Cenat",
        dosDonts: "✅ Als Kompliment für Charme / ❌ 'Ich hab Rizz' = instant cringe"
      },
      {
        term: "Slay Queen / King",
        meaning: "Jemand der alles rockt und mega selbstbewusst ist",
        example: "Deine Präsentation war mega, du Slay Queen!",
        level: "Fortgeschritten",
        origin: "Drag Culture / Social Media, empowernd gemeint",
        dosDonts: "✅ Empowerment / ❌ Herablassend oder sarkastisch"
      },
      {
        term: "Glow Up",
        meaning: "Positive Verwandlung, besser werden/aussehen",
        example: "Hast du den Glow Up von Tim gesehen? Krass!",
        level: "Einsteiger",
        origin: "Englisch, Gegenteil von 'glow down', Social Media Trend",
        dosDonts: "✅ Positive Veränderung feiern / ❌ Vorher-Nachher ungefragt"
      }
    ],
    challenge: "Nenne jemanden diese Woche 'Ehrenmann' oder 'Ehrenfrau' wenn er/sie etwas Nettes tut. Bonus: Sag 'sheesh' dazu."
  },
  {
    id: 6,
    title: "Internet & Memes",
    subtitle: "Wenn das WLAN zur Sprache wird",
    icon: "📱",
    color: "#4CAF50",
    words: [
      {
        term: "Based",
        meaning: "Mutig seine Meinung sagen, authentisch sein",
        example: "Er hat dem Lehrer widersprochen? Based.",
        level: "Fortgeschritten",
        origin: "US-Internetkultur, ursprünglich von Lil B geprägt",
        dosDonts: "✅ Für mutige Meinungen / ❌ Für kontroverse Aussagen"
      },
      {
        term: "Ratio",
        meaning: "Wenn ein Kommentar mehr Likes bekommt als der Original-Post",
        example: "Dein Tweet wurde hart ge-ratio'd, Digga.",
        level: "Fortgeschritten",
        origin: "Twitter/X-Kultur, Zeichen dass die Community anderer Meinung ist",
        dosDonts: "✅ Online-Kontext / ❌ Im echten Leben eher komisch"
      },
      {
        term: "W / L",
        meaning: "Win / Loss – Erfolg oder Niederlage",
        example: "Du hast den Job bekommen? Großes W, Brudi!",
        level: "Einsteiger",
        origin: "Gaming/Sport, jetzt für alles im Leben verwendet",
        dosDonts: "✅ Schnelle Bewertung / ❌ Bei ernsthaften Rückschlägen anderer"
      },
      {
        term: "Simp",
        meaning: "Jemand der alles für eine Person tut (meist romantisch)",
        example: "Er kauft ihr jeden Tag Blumen – totaler Simp.",
        level: "Fortgeschritten",
        origin: "US-Internet-Slang, kontrovers diskutiert",
        dosDonts: "✅ Unter Freunden witzig / ❌ Kann schnell abwertend sein"
      },
      {
        term: "Main Character Energy",
        meaning: "Sich wie der Hauptcharakter im eigenen Film fühlen",
        example: "Heute hab ich Main Character Energy, mir kann keiner was.",
        level: "Fortgeschritten",
        origin: "TikTok-Trend 2021, Selbstbewusstseins-Vibes",
        dosDonts: "✅ Für Selbstbewusstsein / ❌ Wenn du andere ignorierst"
      }
    ],
    challenge: "Bewerte diese Woche 3 Situationen mit 'W' oder 'L'. Z.B.: Guter Kaffee? 'W!' – Zug verpasst? 'L!'"
  }
];

const QUIZ_QUESTIONS = [
  { q: "Dein Kollege hat dir ungefragt einen Kaffee mitgebracht. Er ist ein...", options: ["NPC", "Ehrenmann", "Simp", "Lost"], correct: 1 },
  { q: "Dein Teenager tanzt peinlich vor deinen Freunden. Das ist...", options: ["Slay", "Goated", "Cringe", "Based"], correct: 2 },
  { q: "'Kommst du morgen zum Grillen?' – 'Ja, auf jeden Fall!' In Jugendsprache:", options: ["Real talk!", "No cap!", "Safe!", "Sheesh!"], correct: 2 },
  { q: "Jemand zeigt ständig sein neues Auto auf Instagram. Er...", options: ["slayed", "flext", "vibetd", "ratiot"], correct: 1 },
  { q: "Dein Sohn hat sich mega verändert und sieht richtig gut aus. Das ist ein...", options: ["Drip", "Glow Up", "Rizz", "W"], correct: 1 },
  { q: "Jemand versteht überhaupt nicht was los ist. Der ist...", options: ["sus", "based", "lost", "goated"], correct: 2 },
  { q: "Du findest etwas verdächtig. Es ist...", options: ["cringe", "safe", "sus", "slay"], correct: 2 },
  { q: "Ein Freund sagt etwas Mutiges und Ehrliches. Das war...", options: ["based", "lost", "ein L", "NPC-mäßig"], correct: 0 },
  { q: "Die Stimmung auf der Party war fantastisch. Die Party hatte gute...", options: ["Drips", "Caps", "Vibes", "Ratios"], correct: 2 },
  { q: "Du gönnst dir ein neues Gadget. Dein Kumpel sagt:", options: ["Cringe, Brudi", "Gönn dir!", "Du bist lost", "Ratio"], correct: 1 }
];

export default function JugendspracheApp() {
  const [view, setView] = useState("plan");
  const [activeWeek, setActiveWeek] = useState(null);
  const [activeCard, setActiveCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizState, setQuizState] = useState({ index: 0, score: 0, answered: null, done: false });
  const [completedWeeks, setCompletedWeeks] = useState([]);
  const [streak, setStreak] = useState(0);

  const toggleComplete = (weekId) => {
    setCompletedWeeks(prev =>
      prev.includes(weekId) ? prev.filter(id => id !== weekId) : [...prev, weekId]
    );
  };

  const handleQuizAnswer = (idx) => {
    if (quizState.answered !== null) return;
    const correct = idx === QUIZ_QUESTIONS[quizState.index].correct;
    setQuizState(prev => ({
      ...prev,
      answered: idx,
      score: correct ? prev.score + 1 : prev.score
    }));
    if (correct) setStreak(s => s + 1);
    else setStreak(0);
  };

  const nextQuestion = () => {
    if (quizState.index >= QUIZ_QUESTIONS.length - 1) {
      setQuizState(prev => ({ ...prev, done: true }));
    } else {
      setQuizState(prev => ({ ...prev, index: prev.index + 1, answered: null }));
    }
  };

  const resetQuiz = () => {
    setQuizState({ index: 0, score: 0, answered: null, done: false });
    setStreak(0);
  };

  const progress = Math.round((completedWeeks.length / WEEKS.length) * 100);

  // --- STYLES ---
  const fonts = `@import url('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap');`;

  return (
    <div style={{
      fontFamily: "'DM Sans', sans-serif",
      background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
      minHeight: "100vh",
      color: "#e8e8e8",
      padding: 0,
      margin: 0,
    }}>
      <style>{fonts}</style>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
        .card-enter { animation: fadeIn 0.3s ease-out; }
        .streak-pulse { animation: pulse 0.5s ease-out; }
        .wrong-shake { animation: shake 0.3s ease-out; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "20px 24px",
        backdropFilter: "blur(20px)",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{
                fontFamily: "'Dela Gothic One', cursive",
                fontSize: 26,
                background: "linear-gradient(90deg, #FF6B35, #E91E63, #9C27B0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: -0.5,
              }}>
                Jugendsprache 101
              </h1>
              <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
                Von Boomer zu Ehrenmann in 6 Wochen 🤙
              </p>
            </div>
            <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.06)", borderRadius: 12, padding: 4 }}>
              {[
                { id: "plan", label: "📋 Plan" },
                { id: "quiz", label: "🧠 Quiz" },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => { setView(tab.id); setActiveWeek(null); }}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 10,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 14,
                    fontWeight: 600,
                    fontFamily: "'DM Sans', sans-serif",
                    background: view === tab.id ? "rgba(255,255,255,0.12)" : "transparent",
                    color: view === tab.id ? "#fff" : "#888",
                    transition: "all 0.2s",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Progress */}
          <div style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888", marginBottom: 6 }}>
              <span>{completedWeeks.length} von {WEEKS.length} Wochen ✓</span>
              <span>{progress}%</span>
            </div>
            <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #FF6B35, #E91E63)",
                borderRadius: 3,
                transition: "width 0.5s ease",
              }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "24px 16px" }}>

        {/* === PLAN VIEW === */}
        {view === "plan" && !activeWeek && (
          <div className="card-enter">
            <p style={{ fontSize: 15, color: "#aaa", marginBottom: 20, lineHeight: 1.6 }}>
              Jede Woche ein Thema, 5 Wörter, eine Challenge. Bei 2-3 Stunden pro Woche reicht locker 
              eine Woche pro Themenblock – oder nimm dir mehr Zeit, kein Stress. 
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {WEEKS.map((week) => {
                const done = completedWeeks.includes(week.id);
                return (
                  <div
                    key={week.id}
                    style={{
                      background: done ? "rgba(76,175,80,0.08)" : "rgba(255,255,255,0.04)",
                      border: `1px solid ${done ? "rgba(76,175,80,0.2)" : "rgba(255,255,255,0.06)"}`,
                      borderRadius: 16,
                      padding: "18px 20px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                    }}
                    onClick={() => { setActiveWeek(week); setActiveCard(0); setFlipped(false); }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = done ? "rgba(76,175,80,0.08)" : "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "none"; }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 14,
                      background: `linear-gradient(135deg, ${week.color}33, ${week.color}11)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 24, flexShrink: 0,
                    }}>
                      {done ? "✅" : week.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 11, color: week.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
                          Woche {week.id}
                        </span>
                      </div>
                      <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginTop: 2 }}>{week.title}</h3>
                      <p style={{ fontSize: 13, color: "#888", marginTop: 2 }}>{week.subtitle}</p>
                    </div>
                    <div style={{ fontSize: 12, color: "#666", flexShrink: 0 }}>
                      {week.words.length} Wörter →
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* === WEEK DETAIL === */}
        {view === "plan" && activeWeek && (
          <div className="card-enter">
            <button
              onClick={() => setActiveWeek(null)}
              style={{
                background: "none", border: "none", color: "#888", cursor: "pointer",
                fontSize: 14, marginBottom: 16, fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: 6,
              }}
            >
              ← Zurück zum Plan
            </button>

            <div style={{
              background: `linear-gradient(135deg, ${activeWeek.color}15, ${activeWeek.color}05)`,
              border: `1px solid ${activeWeek.color}30`,
              borderRadius: 20, padding: "24px", marginBottom: 20,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 32 }}>{activeWeek.icon}</span>
                <div>
                  <span style={{ fontSize: 11, color: activeWeek.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
                    Woche {activeWeek.id}
                  </span>
                  <h2 style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Dela Gothic One', cursive" }}>
                    {activeWeek.title}
                  </h2>
                </div>
              </div>

              {/* Card Navigation */}
              <div style={{ display: "flex", gap: 6, marginTop: 16, marginBottom: 8 }}>
                {activeWeek.words.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveCard(i); setFlipped(false); }}
                    style={{
                      flex: 1, height: 4, borderRadius: 2, border: "none", cursor: "pointer",
                      background: i === activeCard ? activeWeek.color : "rgba(255,255,255,0.1)",
                      transition: "all 0.2s",
                    }}
                  />
                ))}
              </div>
              <div style={{ fontSize: 12, color: "#888", textAlign: "right", marginBottom: 12 }}>
                {activeCard + 1} / {activeWeek.words.length}
              </div>

              {/* Flashcard */}
              {(() => {
                const word = activeWeek.words[activeCard];
                return (
                  <div
                    className="card-enter"
                    key={`${activeWeek.id}-${activeCard}-${flipped}`}
                    onClick={() => setFlipped(!flipped)}
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      borderRadius: 16,
                      padding: "28px 24px",
                      cursor: "pointer",
                      minHeight: 200,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      border: "1px solid rgba(255,255,255,0.06)",
                      position: "relative",
                    }}
                  >
                    {!flipped ? (
                      <>
                        <div style={{
                          position: "absolute", top: 14, right: 16,
                          fontSize: 10, color: "#666", background: "rgba(255,255,255,0.05)",
                          padding: "3px 10px", borderRadius: 20,
                        }}>
                          {word.level}
                        </div>
                        <h3 style={{
                          fontSize: 28, fontWeight: 700,
                          fontFamily: "'Dela Gothic One', cursive",
                          color: activeWeek.color,
                          textAlign: "center",
                        }}>
                          {word.term}
                        </h3>
                        <p style={{ textAlign: "center", color: "#666", fontSize: 13, marginTop: 12 }}>
                          👆 Antippen für Details
                        </p>
                      </>
                    ) : (
                      <>
                        <h4 style={{ fontSize: 18, color: activeWeek.color, marginBottom: 12, fontWeight: 700 }}>
                          {word.term}
                        </h4>
                        <p style={{ fontSize: 15, color: "#ddd", lineHeight: 1.6, marginBottom: 14 }}>
                          <strong>Bedeutung:</strong> {word.meaning}
                        </p>
                        <div style={{
                          background: "rgba(255,255,255,0.04)", borderRadius: 10,
                          padding: "12px 16px", marginBottom: 14,
                          borderLeft: `3px solid ${activeWeek.color}`,
                        }}>
                          <p style={{ fontSize: 14, fontStyle: "italic", color: "#ccc" }}>
                            „{word.example}"
                          </p>
                        </div>
                        <p style={{ fontSize: 13, color: "#999", marginBottom: 6 }}>
                          📖 <strong>Herkunft:</strong> {word.origin}
                        </p>
                        <p style={{ fontSize: 13, color: "#999" }}>
                          {word.dosDonts}
                        </p>
                      </>
                    )}
                  </div>
                );
              })()}

              {/* Card Nav Buttons */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, gap: 12 }}>
                <button
                  onClick={() => { setActiveCard(Math.max(0, activeCard - 1)); setFlipped(false); }}
                  disabled={activeCard === 0}
                  style={{
                    flex: 1, padding: "12px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.04)", color: activeCard === 0 ? "#444" : "#ccc",
                    cursor: activeCard === 0 ? "default" : "pointer", fontSize: 14, fontWeight: 600,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  ← Zurück
                </button>
                <button
                  onClick={() => { setActiveCard(Math.min(activeWeek.words.length - 1, activeCard + 1)); setFlipped(false); }}
                  disabled={activeCard === activeWeek.words.length - 1}
                  style={{
                    flex: 1, padding: "12px", borderRadius: 12, border: "none",
                    background: activeCard === activeWeek.words.length - 1 ? "rgba(255,255,255,0.04)" : activeWeek.color,
                    color: activeCard === activeWeek.words.length - 1 ? "#444" : "#fff",
                    cursor: activeCard === activeWeek.words.length - 1 ? "default" : "pointer",
                    fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  Weiter →
                </button>
              </div>
            </div>

            {/* Weekly Challenge */}
            <div style={{
              background: "rgba(255,152,0,0.08)",
              border: "1px solid rgba(255,152,0,0.15)",
              borderRadius: 16, padding: "20px",
            }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#FF9800", marginBottom: 8 }}>
                🎯 Wochen-Challenge
              </h4>
              <p style={{ fontSize: 14, color: "#ccc", lineHeight: 1.6 }}>
                {activeWeek.challenge}
              </p>
            </div>

            {/* Complete Button */}
            <button
              onClick={() => toggleComplete(activeWeek.id)}
              style={{
                width: "100%", padding: "14px", borderRadius: 14, border: "none",
                background: completedWeeks.includes(activeWeek.id)
                  ? "rgba(76,175,80,0.15)" : `linear-gradient(135deg, ${activeWeek.color}, ${activeWeek.color}cc)`,
                color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
                marginTop: 16, fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}
            >
              {completedWeeks.includes(activeWeek.id) ? "✅ Abgeschlossen! (Klick zum Rückgängig)" : "Als abgeschlossen markieren"}
            </button>
          </div>
        )}

        {/* === QUIZ VIEW === */}
        {view === "quiz" && (
          <div className="card-enter">
            {!quizState.done ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <span style={{ fontSize: 13, color: "#888" }}>
                    Frage {quizState.index + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {streak >= 2 && (
                      <span className="streak-pulse" style={{
                        fontSize: 13, color: "#FF6B35", fontWeight: 700,
                      }}>
                        🔥 {streak}er Streak!
                      </span>
                    )}
                    <span style={{
                      fontSize: 13, color: "#4CAF50", fontWeight: 600,
                      background: "rgba(76,175,80,0.1)", padding: "4px 12px", borderRadius: 20,
                    }}>
                      {quizState.score} Punkte
                    </span>
                  </div>
                </div>

                {/* Progress dots */}
                <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
                  {QUIZ_QUESTIONS.map((_, i) => (
                    <div key={i} style={{
                      flex: 1, height: 4, borderRadius: 2,
                      background: i < quizState.index ? "#4CAF50"
                        : i === quizState.index ? "#FF6B35" : "rgba(255,255,255,0.06)",
                      transition: "all 0.3s",
                    }} />
                  ))}
                </div>

                <div style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 20, padding: "28px 24px",
                }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", lineHeight: 1.5, marginBottom: 24 }}>
                    {QUIZ_QUESTIONS[quizState.index].q}
                  </h3>

                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {QUIZ_QUESTIONS[quizState.index].options.map((opt, i) => {
                      const isCorrect = i === QUIZ_QUESTIONS[quizState.index].correct;
                      const isSelected = quizState.answered === i;
                      const answered = quizState.answered !== null;

                      let bg = "rgba(255,255,255,0.04)";
                      let border = "1px solid rgba(255,255,255,0.08)";
                      let clr = "#ddd";
                      let cls = "";

                      if (answered && isCorrect) {
                        bg = "rgba(76,175,80,0.15)";
                        border = "1px solid rgba(76,175,80,0.4)";
                        clr = "#4CAF50";
                      } else if (answered && isSelected && !isCorrect) {
                        bg = "rgba(244,67,54,0.12)";
                        border = "1px solid rgba(244,67,54,0.3)";
                        clr = "#f44336";
                        cls = "wrong-shake";
                      }

                      return (
                        <button
                          key={i}
                          className={cls}
                          onClick={() => handleQuizAnswer(i)}
                          style={{
                            padding: "14px 18px", borderRadius: 14,
                            border, background: bg, color: clr,
                            fontSize: 15, fontWeight: 600, textAlign: "left",
                            cursor: answered ? "default" : "pointer",
                            fontFamily: "'DM Sans', sans-serif",
                            transition: "all 0.2s",
                          }}
                        >
                          <span style={{ marginRight: 10, opacity: 0.4, fontSize: 13 }}>
                            {String.fromCharCode(65 + i)}
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {quizState.answered !== null && (
                    <button
                      onClick={nextQuestion}
                      style={{
                        width: "100%", padding: "14px", borderRadius: 14, border: "none",
                        background: "linear-gradient(135deg, #FF6B35, #E91E63)",
                        color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
                        marginTop: 20, fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {quizState.index >= QUIZ_QUESTIONS.length - 1 ? "Ergebnis anzeigen 🎉" : "Nächste Frage →"}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 20, padding: "40px 24px", textAlign: "center",
              }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>
                  {quizState.score >= 8 ? "🏆" : quizState.score >= 5 ? "💪" : "📚"}
                </div>
                <h2 style={{
                  fontSize: 28, fontWeight: 700,
                  fontFamily: "'Dela Gothic One', cursive",
                  marginBottom: 8,
                }}>
                  {quizState.score >= 8 ? "Sheesh, du bist goated!"
                    : quizState.score >= 5 ? "Nicht schlecht, Brudi!"
                    : "Noch ein bisschen lost, Digga"}
                </h2>
                <p style={{ fontSize: 40, fontWeight: 700, color: "#FF6B35", marginBottom: 8 }}>
                  {quizState.score} / {QUIZ_QUESTIONS.length}
                </p>
                <p style={{ fontSize: 15, color: "#888", marginBottom: 24 }}>
                  {quizState.score >= 8
                    ? "Du hast safe Rizz in Sachen Jugendsprache. Ehrenmann!"
                    : quizState.score >= 5
                    ? "Guter Start! Nochmal die Vokabeln durchgehen und dann nochmal probieren."
                    : "Kein Stress, Alda! Geh nochmal die Wochen durch und versuch's dann nochmal."}
                </p>
                <button
                  onClick={resetQuiz}
                  style={{
                    padding: "14px 32px", borderRadius: 14, border: "none",
                    background: "linear-gradient(135deg, #FF6B35, #E91E63)",
                    color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  Nochmal spielen 🔁
                </button>
              </div>
            )}
          </div>
        )}

        {/* Footer Tip */}
        <div style={{
          marginTop: 32, padding: "16px 20px",
          background: "rgba(255,255,255,0.02)",
          borderRadius: 12, fontSize: 13, color: "#666",
          lineHeight: 1.6, textAlign: "center",
        }}>
          💡 <strong>Tipp:</strong> Jugendsprache lebt vom Kontext. Hör deinen Kids zu, 
          schau TikToks, und trau dich die Wörter zu benutzen – auch wenn es am Anfang cringe ist. 
          Das ist der Glow Up, Digga! 
        </div>
      </div>
    </div>
  );
}
