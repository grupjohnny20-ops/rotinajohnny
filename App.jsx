import React, { useState, useEffect } from "react";
import { Dumbbell, UtensilsCrossed, Check, RotateCcw, Pencil, X, TrendingUp, CalendarDays, Plus, Flame, Timer, ChevronDown, ChevronUp, SkipForward } from "lucide-react";

const REST_SECONDS = 60; // 1:00 fixo

// ── Dieta ────────────────────────────────────────────────────────
const MEALS = [
  { id: "m1", time: "05h", name: "Café da manhã", items: ["2 ovos", "1 pão de forma"] },
  { id: "m2", time: "08h", name: "Lanche da manhã", items: ["30g de aveia", "Frutas — 100g de banana (obrigatório)", "15g de mel", "Whey"] },
  { id: "m3", time: "12h", name: "Almoço", items: ["Arroz 300g", "Feijão 100g", "Peito de frango 150g", "Azeite", "Salada"] },
  { id: "m4", time: "15h", name: "Lanche da tarde", items: ["30g de aveia", "Frutas — 100g de banana (obrigatório)", "15g de mel", "Pão francês 100g"] },
  { id: "m5", time: "18h30", name: "Jantar", items: ["Arroz 300g", "Feijão 100g", "Peito de frango 150g", "Azeite", "Salada"] },
  { id: "m6", time: "21h30", name: "Ceia", items: ["Aveia 100g", "Banana 100g", "Whey protein"] },
];

// ── Treinos ──────────────────────────────────────────────────────
const INITIAL_WORKOUTS = {
  peito: { name: "Peito", exercises: [
    { id: "p1", name: "Supino inclinado smith", sets: 4, weight: "35kg", reps: 8 },
    { id: "p2", name: "Supino reto halter", sets: 4, weight: "34kg", reps: 7 },
    { id: "p3", name: "Crucifixo máquina", sets: 4, weight: "15kg", reps: 7 },
    { id: "p4", name: "Paralela", sets: 3, weight: "—", reps: 12 },
    { id: "p5", name: "Francês", sets: 3, weight: "27kg", reps: 7 },
  ]},
  costas: { name: "Costas", exercises: [
    { id: "c1", name: "Puxada alta", sets: 4, weight: "80", reps: 9 },
    { id: "c2", name: "Remada máquina", sets: 4, weight: "40kg", reps: 9 },
    { id: "c3", name: "Puxada triângulo", sets: 4, weight: "70kg", reps: 10 },
    { id: "c4", name: "Pulldown", sets: 4, weight: "19kg", reps: 9 },
    { id: "c5", name: "Martelo", sets: 3, weight: "18", reps: 10 },
  ]},
  pernas: { name: "Pernas", exercises: [
    { id: "pe1", name: "Agachamento hack", sets: 4, weight: "140", reps: 9 },
    { id: "pe2", name: "Leg press", sets: 4, weight: "270", reps: 10 },
    { id: "pe3", name: "Stiff (trocar por barra)", sets: 3, weight: "80", reps: 9 },
    { id: "pe4", name: "Mesa flexora", sets: 4, weight: "13", reps: 10 },
    { id: "pe5", name: "Extensora", sets: 4, weight: "19", reps: 9 },
    { id: "pe6", name: "Búlgaro", sets: 2, weight: "27,5", reps: 7 },
    { id: "pe7", name: "Passada", sets: 1, weight: "50", reps: "—" },
  ]},
  ombros: { name: "Ombros", exercises: [
    { id: "o1", name: "Desenvolvimento", sets: 3, weight: "145", reps: 10 },
    { id: "o2", name: "Elevações — barra", sets: 4, weight: "25", reps: 9 },
    { id: "o3", name: "Elevações — lateral", sets: 4, weight: "12,5", reps: 8 },
    { id: "o4", name: "Elevação lateral máquina", sets: 3, weight: "10", reps: 9 },
    { id: "o5", name: "Posterior", sets: 3, weight: "125", reps: 10 },
    { id: "o6", name: "Polia bíceps", sets: 3, weight: "110", reps: 10 },
    { id: "o7", name: "Polia tríceps", sets: 3, weight: "155", reps: 11 },
    { id: "o8", name: "Bíceps inverso — barra", sets: 3, weight: "25", reps: 8 },
  ]},
  peitocostas: { name: "Peito e Costas", exercises: [
    { id: "pc1", name: "Supino smith reto", sets: 3, weight: "35", reps: 8 },
    { id: "pc2", name: "Puxada triângulo", sets: 3, weight: "175", reps: 10 },
    { id: "pc3", name: "Supino inclinado halter", sets: 3, weight: "37,5", reps: 8 },
    { id: "pc4", name: "Remada máquina", sets: 3, weight: "55", reps: 8 },
    { id: "pc5", name: "Crucifixo (pausa e mata)", sets: 1, weight: "160", reps: 8 },
    { id: "pc6", name: "Remada baixa", sets: 3, weight: "175", reps: 9 },
  ]},
  descanso: { name: "Descanso", rest: true, exercises: [] },
};

const WEEK = [
  { key: "descanso", short: "Dom" },
  { key: "peito",    short: "Seg" },
  { key: "costas",   short: "Ter" },
  { key: "descanso", short: "Qua" },
  { key: "pernas",   short: "Qui" },
  { key: "peitocostas", short: "Sex" },
  { key: "ombros",   short: "Sáb" },
];
const WORKOUT_ORDER = ["peito", "costas", "pernas", "ombros", "peitocostas"];

// ── Persistência (localStorage — funciona em qualquer navegador) ──
const todayKey = () => new Date().toISOString().slice(0, 10);
async function loadState(key, fallback) {
  try { const v = localStorage.getItem(key); return v != null ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
async function saveState(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Bom dia";
  if (h < 18) return "Boa tarde";
  return "Boa noite";
}

export default function App() {
  const [name, setName] = useState(null);
  const [nameInput, setNameInput] = useState("");
  const [tab, setTab] = useState("dieta");
  const [day] = useState(todayKey());
  const [mealsDone, setMealsDone] = useState({});
  const [setsByDay, setSetsByDay] = useState({}); // {date: {exId: [bool,bool,...]}}
  const [workouts, setWorkouts] = useState(INITIAL_WORKOUTS);
  const [editing, setEditing] = useState(null);
  const [weights, setWeights] = useState([]);
  const [dietLog, setDietLog] = useState({});
  const [workoutLog, setWorkoutLog] = useState({});
  const [ready, setReady] = useState(false);

  const todayWorkoutKey = WEEK[new Date().getDay()].key;
  const [activeWorkout, setActiveWorkout] = useState(todayWorkoutKey);

  useEffect(() => {
    (async () => {
      setName(await loadState("name", null));
      setMealsDone(await loadState(`meals:${day}`, {}));
      setSetsByDay(await loadState("setsByDay", {}));
      const savedW = await loadState("workouts", null);
      if (savedW) setWorkouts(savedW);
      setWeights(await loadState("weights", []));
      setDietLog(await loadState("dietLog", {}));
      setWorkoutLog(await loadState("workoutLog", {}));
      setReady(true);
    })();
  }, [day]);

  useEffect(() => { if (ready) saveState("name", name); }, [name, ready]);
  useEffect(() => { if (ready) saveState(`meals:${day}`, mealsDone); }, [mealsDone, ready, day]);
  useEffect(() => { if (ready) saveState("setsByDay", setsByDay); }, [setsByDay, ready]);
  useEffect(() => { if (ready) saveState("workouts", workouts); }, [workouts, ready]);
  useEffect(() => { if (ready) saveState("weights", weights); }, [weights, ready]);
  useEffect(() => { if (ready) saveState("dietLog", dietLog); }, [dietLog, ready]);
  useEffect(() => { if (ready) saveState("workoutLog", workoutLog); }, [workoutLog, ready]);

  useEffect(() => {
    if (!ready) return;
    const c = Object.values(mealsDone).filter(Boolean).length;
    setDietLog((p) => ({ ...p, [day]: c }));
  }, [mealsDone, ready, day]);

  const sets = setsByDay[day] || {};
  const setSets = (updater) => {
    setSetsByDay((prev) => {
      const cur = prev[day] || {};
      const next = typeof updater === "function" ? updater(cur) : updater;
      return { ...prev, [day]: next };
    });
  };

  // registrar treino no log quando alguma série marcada
  useEffect(() => {
    if (!ready) return;
    const anyDone = Object.values(sets).some((arr) => Array.isArray(arr) && arr.some(Boolean));
    setWorkoutLog((p) => {
      if (anyDone && !p[day]) return { ...p, [day]: true };
      if (!anyDone && p[day]) { const n = { ...p }; delete n[day]; return n; }
      return p;
    });
  }, [setsByDay, ready, day]);

  if (!ready) return null;

  if (!name) {
    return (
      <div style={S.shell}>
        <div style={{ ...S.phone, justifyContent: "center", alignItems: "center", padding: 32, gap: 0 }}>
          <div style={S.logoCircle}><Flame size={32} color="#fff" /></div>
          <h1 style={S.onbTitle}>Bem-vindo</h1>
          <p style={S.onbSub}>Seu acompanhamento de dieta e treino. Como você se chama?</p>
          <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Seu nome" style={S.onbInput}
            onKeyDown={(e) => e.key === "Enter" && nameInput.trim() && setName(nameInput.trim())} />
          <button onClick={() => nameInput.trim() && setName(nameInput.trim())} style={S.onbBtn}>Começar</button>
        </div>
      </div>
    );
  }

  return (
    <div style={S.shell}>
      <div style={S.phone}>
        <div style={S.header}>
          <div style={S.headerTop}>
            <div>
              <div style={S.greet}>{greeting()},</div>
              <div style={S.brand}>{name} 👋</div>
            </div>
            <div style={S.dateBox}>
              <CalendarDays size={14} color="#60a5fa" />
              <span style={S.date}>{new Date(day + "T00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "short" })}</span>
            </div>
          </div>
        </div>

        <div style={S.body}>
          {tab === "dieta" && <DietView mealsDone={mealsDone} setMealsDone={setMealsDone} />}
          {tab === "treino" && (
            <WorkoutView
              workouts={workouts} activeWorkout={activeWorkout} setActiveWorkout={setActiveWorkout}
              sets={sets} setSets={setSets} editing={editing} setEditing={setEditing}
              saveEdit={(wkey, exId, field, value) => setWorkouts((prev) => ({ ...prev, [wkey]: { ...prev[wkey], exercises: prev[wkey].exercises.map((e) => e.id === exId ? { ...e, [field]: value } : e) } }))}
              todayKey={todayWorkoutKey}
            />
          )}
          {tab === "evolucao" && (
            <EvolutionView weights={weights} setWeights={setWeights} dietLog={dietLog} workoutLog={workoutLog} />
          )}
          {tab === "calendario" && <CalendarView workoutLog={workoutLog} workouts={workouts} />}
        </div>

        <div style={S.tabbar}>
          <TabBtn icon={<UtensilsCrossed size={21} />} label="Dieta" active={tab === "dieta"} onClick={() => setTab("dieta")} />
          <TabBtn icon={<Dumbbell size={21} />} label="Treino" active={tab === "treino"} onClick={() => setTab("treino")} />
          <TabBtn icon={<TrendingUp size={21} />} label="Evolução" active={tab === "evolucao"} onClick={() => setTab("evolucao")} />
          <TabBtn icon={<CalendarDays size={21} />} label="Agenda" active={tab === "calendario"} onClick={() => setTab("calendario")} />
        </div>
      </div>
    </div>
  );
}

function TabBtn({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} style={{ ...S.tabBtn, ...(active ? S.tabActive : {}) }}>
      {icon}<span style={S.tabLabel}>{label}</span>
    </button>
  );
}

// ── Dieta ────────────────────────────────────────────────────────
function DietView({ mealsDone, setMealsDone }) {
  const count = Object.values(mealsDone).filter(Boolean).length;
  const pct = Math.round((count / MEALS.length) * 100);
  const toggle = (id) => setMealsDone((p) => ({ ...p, [id]: !p[id] }));
  return (
    <>
      <ProgressCard value={count} total={MEALS.length} unit="refeições" pct={pct}
        done={count === MEALS.length ? "Dia completo! 🎯" : "Continue firme"} onReset={() => setMealsDone({})} />
      {MEALS.map((m) => {
        const done = !!mealsDone[m.id];
        return (
          <div key={m.id} style={{ ...S.card, ...(done ? S.cardDone : {}) }}>
            <CheckBtn done={done} onClick={() => toggle(m.id)} />
            <div style={{ flex: 1 }}>
              <div style={S.mealHead}>
                <span style={S.mealTime}>{m.time}</span>
                <span style={{ ...S.mealName, ...(done ? S.struck : {}) }}>{m.name}</span>
              </div>
              <ul style={S.itemList}>
                {m.items.map((it, i) => (
                  <li key={i} style={{ ...S.item, ...(it.includes("obrigatório") ? S.itemMust : {}) }}>{it}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </>
  );
}

// ── Treino ───────────────────────────────────────────────────────
function WorkoutView({ workouts, activeWorkout, setActiveWorkout, sets, setSets, editing, setEditing, saveEdit, todayKey }) {
  const wk = workouts[activeWorkout];
  const [expanded, setExpanded] = useState(null); // exId aberto
  const [rest, setRest] = useState(null); // {exId, remaining}

  // cronômetro
  useEffect(() => {
    if (!rest) return;
    if (rest.remaining <= 0) { setRest(null); return; }
    const t = setTimeout(() => setRest((r) => r ? { ...r, remaining: r.remaining - 1 } : null), 1000);
    return () => clearTimeout(t);
  }, [rest]);

  const exDone = (e) => {
    const arr = sets[e.id] || [];
    return arr.length === e.sets && arr.every(Boolean);
  };
  const count = wk.exercises.filter(exDone).length;
  const total = wk.exercises.length;
  const pct = total ? Math.round((count / total) * 100) : 0;

  const toggleSet = (e, idx) => {
    setSets((prev) => {
      const arr = [...(prev[e.id] || new Array(e.sets).fill(false))];
      // garante tamanho certo se mudou nº de séries
      while (arr.length < e.sets) arr.push(false);
      arr.length = e.sets;
      const wasDone = arr[idx];
      arr[idx] = !arr[idx];
      // dispara descanso só ao concluir (não ao desmarcar)
      if (!wasDone) setRest({ exId: e.id, remaining: REST_SECONDS });
      return { ...prev, [e.id]: arr };
    });
  };

  const resetWorkout = () => {
    setSets((prev) => {
      const n = { ...prev };
      wk.exercises.forEach((e) => delete n[e.id]);
      return n;
    });
    setExpanded(null);
    setRest(null);
  };

  return (
    <>
      <div style={S.chipRow}>
        {WORKOUT_ORDER.map((k) => (
          <button key={k} onClick={() => { setActiveWorkout(k); setExpanded(null); }} style={{ ...S.chip, ...(activeWorkout === k ? S.chipOn : {}) }}>
            {workouts[k].name}{k === todayKey ? " ·hoje" : ""}
          </button>
        ))}
      </div>

      {wk.rest ? (
        <div style={S.restCard}>
          <div style={{ fontSize: 40 }}>😴</div>
          <div style={S.restTitle}>Dia de descanso</div>
          <div style={S.restSub}>Recupere bem. O músculo cresce no descanso.</div>
        </div>
      ) : (
        <>
          <ProgressCard value={count} total={total} unit="exercícios" pct={pct}
            done={count === total ? "Treino concluído! 💪" : wk.name} onReset={resetWorkout} />

          {wk.exercises.map((e) => {
            const arr = sets[e.id] || new Array(e.sets).fill(false);
            const doneCount = arr.filter(Boolean).length;
            const done = exDone(e);
            const isOpen = expanded === e.id;
            const isEditing = editing && editing.exId === e.id;
            const resting = rest && rest.exId === e.id;
            return (
              <div key={e.id} style={{ ...S.exCard, ...(done ? S.cardDone : {}) }}>
                <button style={S.exHeader} onClick={() => setExpanded(isOpen ? null : e.id)}>
                  <div style={{ ...S.exCheckMini, ...(done ? S.checkOn : {}) }}>
                    {done && <Check size={14} strokeWidth={3} />}
                  </div>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ ...S.exName, ...(done ? S.struck : {}), marginBottom: 4 }}>{e.name}</div>
                    {isEditing ? (
                      <EditRow e={e} wkey={activeWorkout} saveEdit={saveEdit} onClose={() => setEditing(null)} />
                    ) : (
                      <div style={S.statsRow}>
                        <span style={S.stat}><b>{e.sets}</b> séries</span><span style={S.dot}>·</span>
                        <span style={S.stat}><b>{e.weight}</b></span><span style={S.dot}>·</span>
                        <span style={S.stat}><b>{e.reps}</b> reps</span>
                        <span style={S.setProgress}>{doneCount}/{e.sets}</span>
                      </div>
                    )}
                  </div>
                  {!isEditing && (
                    <div style={S.exHeadIcons}>
                      <span onClick={(ev) => { ev.stopPropagation(); setEditing({ exId: e.id }); setExpanded(e.id); }} style={S.editBtn}><Pencil size={13} /></span>
                      {isOpen ? <ChevronUp size={18} color="#94a3b8" /> : <ChevronDown size={18} color="#94a3b8" />}
                    </div>
                  )}
                </button>

                {isOpen && !isEditing && (
                  <div style={S.setsArea}>
                    {Array.from({ length: e.sets }).map((_, idx) => {
                      const sDone = arr[idx];
                      return (
                        <button key={idx} onClick={() => toggleSet(e, idx)} style={{ ...S.setRow, ...(sDone ? S.setRowDone : {}) }}>
                          <span style={S.setLabel}>Série {idx + 1}</span>
                          <span style={S.setMeta}>{e.weight} · {e.reps} reps</span>
                          <div style={{ ...S.setCheck, ...(sDone ? S.checkOn : {}) }}>{sDone && <Check size={14} strokeWidth={3} />}</div>
                        </button>
                      );
                    })}

                    {resting && (
                      <div style={S.restTimer}>
                        <div style={S.restTimerLeft}>
                          <Timer size={18} color="#2563eb" />
                          <div>
                            <div style={S.restTimerLabel}>Descanso</div>
                            <div style={S.restTimerTime}>{fmtTime(rest.remaining)}</div>
                          </div>
                        </div>
                        <div style={S.restBarTrack}>
                          <div style={{ ...S.restBarFill, width: `${(rest.remaining / REST_SECONDS) * 100}%` }} />
                        </div>
                        <button onClick={() => setRest(null)} style={S.skipBtn}><SkipForward size={14} /> Pular</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </>
  );
}

function EditRow({ e, wkey, saveEdit, onClose }) {
  const [sets, setSets] = useState(e.sets);
  const [weight, setWeight] = useState(e.weight);
  const [reps, setReps] = useState(e.reps);
  const commit = () => {
    const ns = parseInt(sets) || e.sets;
    saveEdit(wkey, e.id, "sets", ns); saveEdit(wkey, e.id, "weight", weight); saveEdit(wkey, e.id, "reps", reps); onClose();
  };
  return (
    <div style={S.editWrap} onClick={(ev) => ev.stopPropagation()}>
      <label style={S.editField}><span>Séries</span><input value={sets} onChange={(ev) => setSets(ev.target.value)} style={S.input} /></label>
      <label style={S.editField}><span>Peso</span><input value={weight} onChange={(ev) => setWeight(ev.target.value)} style={S.input} /></label>
      <label style={S.editField}><span>Reps</span><input value={reps} onChange={(ev) => setReps(ev.target.value)} style={S.input} /></label>
      <button onClick={commit} style={S.saveBtn}><Check size={15} strokeWidth={3} /></button>
      <button onClick={onClose} style={S.cancelBtn}><X size={15} strokeWidth={3} /></button>
    </div>
  );
}

// ── Evolução ─────────────────────────────────────────────────────
function EvolutionView({ weights, setWeights, dietLog, workoutLog }) {
  const [wInput, setWInput] = useState("");

  const addWeight = () => {
    const v = parseFloat(wInput.replace(",", "."));
    if (!v) return;
    const d = todayKey();
    setWeights((prev) => {
      const without = prev.filter((x) => x.date !== d);
      return [...without, { date: d, value: v }].sort((a, b) => a.date.localeCompare(b.date));
    });
    setWInput("");
  };

  const dietDays = Object.values(dietLog).filter((c) => c >= 4).length;
  const workoutDays = Object.keys(workoutLog).length;
  const streak = calcStreak(workoutLog);

  return (
    <>
      <div style={S.statGrid}>
        <StatBox icon={<UtensilsCrossed size={16} />} num={dietDays} label="dias na dieta" />
        <StatBox icon={<Dumbbell size={16} />} num={workoutDays} label="dias treinados" />
        <StatBox icon={<Flame size={16} />} num={streak} label="dias seguidos" accent />
      </div>

      <SectionTitle>Peso</SectionTitle>
      <div style={S.weightAdd}>
        <input value={wInput} onChange={(e) => setWInput(e.target.value)} placeholder="Ex: 78.5" style={S.weightInput}
          onKeyDown={(e) => e.key === "Enter" && addWeight()} />
        <span style={S.kgLabel}>kg</span>
        <button onClick={addWeight} style={S.addBtn}><Plus size={18} strokeWidth={2.5} /></button>
      </div>
      <WeightChart data={weights} />
    </>
  );
}

function WeightChart({ data }) {
  if (data.length === 0)
    return <div style={S.emptyChart}>Adicione seu peso para ver o gráfico de evolução.</div>;
  const W = 340, H = 150, pad = 28;
  const vals = data.map((d) => d.value);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 1; max += 1; }
  const range = max - min;
  const xStep = data.length > 1 ? (W - pad * 2) / (data.length - 1) : 0;
  const pts = data.map((d, i) => {
    const x = pad + i * xStep;
    const y = pad + (1 - (d.value - min) / range) * (H - pad * 2);
    return { x, y, ...d };
  });
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const area = `${path} L ${pts[pts.length - 1].x} ${H - pad} L ${pts[0].x} ${H - pad} Z`;
  const first = data[0].value, last = data[data.length - 1].value;
  const diff = (last - first).toFixed(1);
  return (
    <div style={S.chartCard}>
      <div style={S.chartHead}>
        <span style={S.chartCurrent}>{last} <span style={S.chartKg}>kg</span></span>
        {data.length > 1 && (
          <span style={{ ...S.chartDiff, color: diff <= 0 ? "#16a34a" : "#dc2626" }}>{diff > 0 ? "+" : ""}{diff} kg</span>
        )}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#wg)" />
        <path d={path} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill="#fff" stroke="#2563eb" strokeWidth="2.5" />)}
      </svg>
    </div>
  );
}

// ── Calendário ───────────────────────────────────────────────────
function CalendarView({ workoutLog, workouts }) {
  const now = new Date();
  const year = now.getFullYear(), month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const todayD = now.getDate();
  const weekOrdered = [WEEK[1], WEEK[2], WEEK[3], WEEK[4], WEEK[5], WEEK[6], WEEK[0]];
  return (
    <>
      <SectionTitle>Rotina da semana</SectionTitle>
      <div style={S.weekList}>
        {weekOrdered.map((w, i) => {
          const wkData = workouts[w.key];
          const isToday = WEEK[now.getDay()].short === w.short;
          return (
            <div key={i} style={{ ...S.weekRow, ...(isToday ? S.weekRowToday : {}) }}>
              <span style={S.weekDay}>{fullDay(w.short)}{isToday ? " · hoje" : ""}</span>
              <span style={{ ...S.weekWorkout, ...(wkData.rest ? S.weekRest : {}) }}>{wkData.rest ? "Descanso 😴" : wkData.name}</span>
            </div>
          );
        })}
      </div>
      <SectionTitle>{now.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</SectionTitle>
      <div style={S.calCard}>
        <div style={S.calGridHead}>{["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => <div key={i} style={S.calHeadCell}>{d}</div>)}</div>
        <div style={S.calGrid}>
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const trained = !!workoutLog[dateStr];
            const isToday = d === todayD;
            return (
              <div key={i} style={{ ...S.calCell, ...(isToday ? S.calToday : {}), ...(trained ? S.calTrained : {}) }}>
                {d}{trained && <span style={S.calDot} />}
              </div>
            );
          })}
        </div>
        <div style={S.calLegend}><span style={S.calDotLegend} /> Dia treinado</div>
      </div>
    </>
  );
}

// ── Compartilhados ───────────────────────────────────────────────
function ProgressCard({ value, total, unit, pct, done, onReset }) {
  return (
    <div style={S.progressCard}>
      <div style={S.progressRow}>
        <div>
          <div style={S.progressBig}>{value} <span style={S.progressSmall}>de {total} {unit}</span></div>
          <div style={S.progressSub}>{done}</div>
        </div>
        <button onClick={onReset} style={S.resetBtn}><RotateCcw size={14} /> Zerar</button>
      </div>
      <div style={S.barTrack}><div style={{ ...S.barFill, width: `${pct}%` }} /></div>
    </div>
  );
}
function CheckBtn({ done, onClick }) {
  return <button onClick={onClick} style={{ ...S.checkCircle, ...(done ? S.checkOn : {}) }}>{done && <Check size={16} strokeWidth={3} />}</button>;
}
function SectionTitle({ children }) { return <div style={S.sectionTitle}>{children}</div>; }
function StatBox({ icon, num, label, accent }) {
  return (
    <div style={{ ...S.statBox, ...(accent ? S.statAccent : {}) }}>
      <div style={{ ...S.statIcon, ...(accent ? S.statIconAccent : {}) }}>{icon}</div>
      <div style={{ ...S.statNum, ...(accent ? { color: "#fff" } : {}) }}>{num}</div>
      <div style={{ ...S.statLabel, ...(accent ? { color: "rgba(255,255,255,.8)" } : {}) }}>{label}</div>
    </div>
  );
}

function fmtTime(s) { const m = Math.floor(s / 60); const ss = s % 60; return `${m}:${String(ss).padStart(2, "0")}`; }
function fullDay(s) { return { Seg: "Segunda", Ter: "Terça", Qua: "Quarta", Qui: "Quinta", Sex: "Sexta", "Sáb": "Sábado", Dom: "Domingo" }[s]; }
function calcStreak(log) {
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < 365; i++) {
    const ds = d.toISOString().slice(0, 10);
    const dow = d.getDay();
    const isRest = WEEK[dow].key === "descanso";
    if (log[ds]) streak++;
    else if (isRest) {}
    else if (i === 0) {}
    else break;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

// ── Estilos ──────────────────────────────────────────────────────
const BLUE = "#2563eb", BLUE_SOFT = "#eff6ff";
const S = {
  shell: { display: "flex", justifyContent: "center", padding: 16, background: "#f1f5f9", minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif" },
  phone: { width: "100%", maxWidth: 420, background: "#fff", borderRadius: 28, overflow: "hidden", boxShadow: "0 20px 60px rgba(15,23,42,.12)", display: "flex", flexDirection: "column", minHeight: 760 },

  logoCircle: { width: 72, height: 72, borderRadius: 22, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, boxShadow: "0 12px 30px rgba(37,99,235,.35)" },
  onbTitle: { fontSize: 28, fontWeight: 800, color: "#0f172a", margin: "0 0 8px" },
  onbSub: { fontSize: 15, color: "#64748b", textAlign: "center", margin: "0 0 28px", lineHeight: 1.5 },
  onbInput: { width: "100%", padding: "15px 18px", border: "2px solid #e2e8f0", borderRadius: 14, fontSize: 16, outline: "none", marginBottom: 14, boxSizing: "border-box", textAlign: "center", fontWeight: 600, color: "#0f172a" },
  onbBtn: { width: "100%", padding: "15px", background: BLUE, color: "#fff", border: "none", borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: "pointer" },

  header: { padding: "22px 20px 18px", borderBottom: "1px solid #f1f5f9" },
  headerTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  greet: { fontSize: 14, color: "#94a3b8", fontWeight: 600 },
  brand: { fontSize: 23, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.02em", marginTop: 2 },
  dateBox: { display: "flex", alignItems: "center", gap: 5, background: BLUE_SOFT, padding: "6px 10px", borderRadius: 10 },
  date: { fontSize: 13, color: BLUE, fontWeight: 700 },

  body: { flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 },

  progressCard: { background: BLUE_SOFT, borderRadius: 18, padding: "16px 18px", marginBottom: 4 },
  progressRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  progressBig: { fontSize: 26, fontWeight: 800, color: BLUE, letterSpacing: "-0.02em" },
  progressSmall: { fontSize: 14, fontWeight: 600, color: "#60a5fa" },
  progressSub: { fontSize: 13, color: "#64748b", marginTop: 2, fontWeight: 500 },
  resetBtn: { display: "inline-flex", alignItems: "center", gap: 5, background: "#fff", border: "1px solid #dbeafe", color: BLUE, fontSize: 12, fontWeight: 600, padding: "7px 11px", borderRadius: 10, cursor: "pointer" },
  barTrack: { height: 8, background: "#dbeafe", borderRadius: 99, overflow: "hidden" },
  barFill: { height: "100%", background: BLUE, borderRadius: 99, transition: "width .35s ease" },

  card: { display: "flex", gap: 13, background: "#fff", border: "1px solid #eef2f7", borderRadius: 16, padding: "14px 15px", alignItems: "flex-start" },
  cardDone: { background: "#f8fafc", borderColor: "#e2e8f0" },
  checkCircle: { flexShrink: 0, width: 28, height: 28, borderRadius: 99, border: "2px solid #cbd5e1", background: "#fff", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 },
  checkOn: { background: BLUE, borderColor: BLUE, color: "#fff" },

  mealHead: { display: "flex", alignItems: "baseline", gap: 9, marginBottom: 7 },
  mealTime: { fontSize: 12, fontWeight: 800, color: BLUE, background: BLUE_SOFT, padding: "2px 8px", borderRadius: 7 },
  mealName: { fontSize: 15, fontWeight: 700, color: "#0f172a" },
  struck: { textDecoration: "line-through", color: "#94a3b8" },
  itemList: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 3 },
  item: { fontSize: 13.5, color: "#475569", lineHeight: 1.45 },
  itemMust: { color: "#d97706", fontWeight: 600 },

  chipRow: { display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 2 },
  chip: { flexShrink: 0, fontSize: 13, fontWeight: 600, padding: "8px 14px", borderRadius: 99, border: "1px solid #e2e8f0", background: "#fff", color: "#64748b", cursor: "pointer", whiteSpace: "nowrap" },
  chipOn: { background: BLUE, color: "#fff", borderColor: BLUE },

  restCard: { background: BLUE_SOFT, borderRadius: 20, padding: "40px 20px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 },
  restTitle: { fontSize: 19, fontWeight: 800, color: "#0f172a" },
  restSub: { fontSize: 14, color: "#64748b", maxWidth: 230, lineHeight: 1.5 },

  // exercício expansível
  exCard: { background: "#fff", border: "1px solid #eef2f7", borderRadius: 16, overflow: "hidden" },
  exHeader: { width: "100%", display: "flex", gap: 12, alignItems: "flex-start", padding: "14px 15px", background: "none", border: "none", cursor: "pointer" },
  exCheckMini: { flexShrink: 0, width: 26, height: 26, borderRadius: 99, border: "2px solid #cbd5e1", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 },
  exName: { fontSize: 15, fontWeight: 700, color: "#0f172a" },
  statsRow: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  stat: { fontSize: 13.5, color: "#64748b", fontWeight: 500 },
  dot: { color: "#cbd5e1" },
  setProgress: { marginLeft: 4, fontSize: 12, fontWeight: 800, color: BLUE, background: BLUE_SOFT, padding: "2px 8px", borderRadius: 7 },
  exHeadIcons: { display: "flex", alignItems: "center", gap: 6, marginTop: 2 },
  editBtn: { background: BLUE_SOFT, border: "none", color: BLUE, width: 28, height: 28, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },

  setsArea: { padding: "0 15px 14px", display: "flex", flexDirection: "column", gap: 7 },
  setRow: { display: "flex", alignItems: "center", gap: 10, padding: "11px 13px", background: "#f8fafc", border: "1.5px solid #eef2f7", borderRadius: 12, cursor: "pointer", width: "100%" },
  setRowDone: { background: BLUE_SOFT, borderColor: "#bfdbfe" },
  setLabel: { fontSize: 14, fontWeight: 700, color: "#0f172a" },
  setMeta: { fontSize: 13, color: "#94a3b8", fontWeight: 500, marginLeft: "auto", marginRight: 4 },
  setCheck: { flexShrink: 0, width: 24, height: 24, borderRadius: 99, border: "2px solid #cbd5e1", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" },

  restTimer: { background: "#0f172a", borderRadius: 14, padding: "13px 15px", display: "flex", alignItems: "center", gap: 12, marginTop: 3 },
  restTimerLeft: { display: "flex", alignItems: "center", gap: 9 },
  restTimerLabel: { fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" },
  restTimerTime: { fontSize: 22, fontWeight: 800, color: "#fff", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  restBarTrack: { flex: 1, height: 6, background: "rgba(255,255,255,.15)", borderRadius: 99, overflow: "hidden" },
  restBarFill: { height: "100%", background: "#60a5fa", borderRadius: 99, transition: "width 1s linear" },
  skipBtn: { display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,.12)", border: "none", color: "#fff", fontSize: 12, fontWeight: 700, padding: "8px 11px", borderRadius: 9, cursor: "pointer", flexShrink: 0 },

  editWrap: { display: "flex", gap: 6, alignItems: "flex-end", flexWrap: "wrap" },
  editField: { display: "flex", flexDirection: "column", gap: 3, fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.03em" },
  input: { width: 54, padding: "7px 8px", border: "1.5px solid #dbeafe", borderRadius: 9, fontSize: 14, fontWeight: 600, color: "#0f172a", outline: "none" },
  saveBtn: { background: BLUE, border: "none", color: "#fff", width: 34, height: 34, borderRadius: 9, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  cancelBtn: { background: "#f1f5f9", border: "none", color: "#64748b", width: 34, height: 34, borderRadius: 9, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },

  sectionTitle: { fontSize: 13, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 8, marginBottom: 2 },

  statGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 9 },
  statBox: { background: "#fff", border: "1px solid #eef2f7", borderRadius: 16, padding: "14px 10px", textAlign: "center" },
  statAccent: { background: BLUE, border: "none" },
  statIcon: { width: 32, height: 32, borderRadius: 10, background: BLUE_SOFT, color: BLUE, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px" },
  statIconAccent: { background: "rgba(255,255,255,.2)", color: "#fff" },
  statNum: { fontSize: 24, fontWeight: 800, color: "#0f172a", lineHeight: 1 },
  statLabel: { fontSize: 11, color: "#94a3b8", fontWeight: 600, marginTop: 4 },

  weightAdd: { display: "flex", alignItems: "center", gap: 8 },
  weightInput: { flex: 1, padding: "12px 14px", border: "2px solid #e2e8f0", borderRadius: 12, fontSize: 15, fontWeight: 600, color: "#0f172a", outline: "none", boxSizing: "border-box" },
  kgLabel: { fontSize: 14, fontWeight: 700, color: "#94a3b8" },
  addBtn: { width: 44, height: 44, borderRadius: 12, background: BLUE, border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },

  chartCard: { background: "#fff", border: "1px solid #eef2f7", borderRadius: 16, padding: "16px 14px 8px" },
  chartHead: { display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0 6px", marginBottom: 6 },
  chartCurrent: { fontSize: 26, fontWeight: 800, color: "#0f172a" },
  chartKg: { fontSize: 14, fontWeight: 600, color: "#94a3b8" },
  chartDiff: { fontSize: 14, fontWeight: 700 },
  emptyChart: { background: "#f8fafc", border: "1px dashed #cbd5e1", borderRadius: 16, padding: "28px 20px", textAlign: "center", color: "#94a3b8", fontSize: 14, lineHeight: 1.5 },

  weekList: { display: "flex", flexDirection: "column", gap: 7 },
  weekRow: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid #eef2f7", borderRadius: 13, padding: "13px 15px" },
  weekRowToday: { borderColor: BLUE, background: BLUE_SOFT },
  weekDay: { fontSize: 14, fontWeight: 700, color: "#0f172a" },
  weekWorkout: { fontSize: 13.5, fontWeight: 600, color: BLUE },
  weekRest: { color: "#94a3b8" },

  calCard: { background: "#fff", border: "1px solid #eef2f7", borderRadius: 18, padding: 14 },
  calGridHead: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 6 },
  calHeadCell: { textAlign: "center", fontSize: 11, fontWeight: 800, color: "#cbd5e1" },
  calGrid: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 },
  calCell: { aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: "#475569", borderRadius: 10, position: "relative" },
  calToday: { background: BLUE_SOFT, color: BLUE, fontWeight: 800 },
  calTrained: { color: "#0f172a" },
  calDot: { width: 5, height: 5, borderRadius: 99, background: BLUE, marginTop: 2 },
  calLegend: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#94a3b8", fontWeight: 600, marginTop: 12, paddingLeft: 4 },
  calDotLegend: { width: 7, height: 7, borderRadius: 99, background: BLUE, display: "inline-block" },

  tabbar: { display: "flex", borderTop: "1px solid #f1f5f9", background: "#fff" },
  tabBtn: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "11px 0 15px", border: "none", background: "none", color: "#94a3b8", cursor: "pointer" },
  tabActive: { color: BLUE },
  tabLabel: { fontSize: 10.5, fontWeight: 700 },
};
