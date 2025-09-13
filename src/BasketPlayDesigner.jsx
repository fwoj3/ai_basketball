import React, { useMemo, useState } from 'react';

// ✅ Single-file React component (Tailwind only) that builds a polished prompt for Claude Code
// Language: Polish (PL)
// Purpose: Generować taktyki koszykarskie (ATAK/OBRONA) z jasno opisanymi rolami 1–5
// Output: Gotowy prompt (System + User) do skopiowania do Claude Code

export default function BasketPlayDesigner() {
  // --- Base state
  const [mode, setMode] = useState('ATAK');
  const [playName, setPlayName] = useState('Horns Flex 5-out');
  const [team, setTeam] = useState('AI Hoops');
  const [opponent, setOpponent] = useState('Standard man-to-man');
  const [level, setLevel] = useState('U18 / amatorska');
  const [constraints, setConstraints] = useState(
    'Maks. 15 sekund na akcję; preferuj rzuty z rogów; minimalizuj straty.'
  );
  const [deliverables, setDeliverables] = useState([
    'Opis ramowy akcji w 6–10 krokach (z numerami graczy 1–5).',
    'Rola i zasada decyzyjna dla każdego gracza (co robi, na co patrzy).',
    'Warianty vs switch/hedge/ICE/2-3 zone/box-and-1.',
    'Warunki wejścia, sygnał, spacing, timing (sekundy).',
    'Diagram ASCII pół boiska (2–3 klatki).',
    'Checklist treningowy + progresje i gry ograniczone (SST/GAG).',
    'Kryteria sukcesu (KPI) + typowe błędy i korekty coachingowe.',
  ]);
  const [format, setFormat] = useState(
    'Markdown z blokami kodu na diagramy ASCII'
  );

  // Player profiles
  const [players, setPlayers] = useState([
    {
      no: 1,
      name: 'PG',
      strengths: 'szybki PnR, floater, wizja gry',
      weaknesses: 'nieregularny trójka',
    },
    {
      no: 2,
      name: 'SG',
      strengths: 'catch&shoot, handoff',
      weaknesses: 'obrona post',
    },
    {
      no: 3,
      name: 'SF',
      strengths: 'cuty z rogu, closeout attack',
      weaknesses: 'decyzje w PnR',
    },
    {
      no: 4,
      name: 'PF',
      strengths: 'pop, short-roll passing',
      weaknesses: 'powrót do obrony',
    },
    {
      no: 5,
      name: 'C',
      strengths: 'rim run, zasłony, DHO',
      weaknesses: 'rzut z półdystansu',
    },
  ]);

  const instructionsSystem = useMemo(
    () =>
      `Jesteś asystentem trenerskim koszykówki (FIBA), który generuje taktyki w języku polskim.\n` +
      `Zawsze używaj numerów pozycji: 1 – rozgrywający, 2 – rzucający, 3 – niski skrzydłowy, 4 – silny skrzydłowy, 5 – center.\n` +
      `Stosuj zasady: spacing, tempo, kąt zasłon, przewaga/czytanie gry, bezpieczeństwo piłki.\n` +
      `Bądź konkretny: krok po kroku, decyzje if/then, time stamps (sekundy), punkty coachingowe.\n` +
      `Gdy proszę o diagramy, rysuj pół boiska ASCII (kosz u góry). Używaj liter: O = nasi, X = obrona, — | / \\ do ruchu, ► do piłki.\n` +
      `Jeśli proszę o warianty kontra różne systemy obrony, podaj adaptacje i triggery.\n` +
      `Odpowiadaj zwięźle, ale treściwie. Format domyślny: Markdown.`,
    []
  );

  const userPrompt = useMemo(() => {
    const deliverablesText = deliverables
      .map((d, i) => `${i + 1}. ${d}`)
      .join('\n');
    const roster = players
      .map(
        (p) =>
          `#${p.no} ${p.name} — atuty: ${p.strengths}; ograniczenia: ${p.weaknesses}`
      )
      .join('\n');

    return (
      `CEL: Zaprojektuj akcję (${mode}) o nazwie "${playName}" dla zespołu ${team} przeciw ${opponent}.\n\n` +
      `POZIOM/REALIA: ${level}.\n` +
      `ZAŁOŻENIA/OGRANICZENIA: ${constraints}.\n\n` +
      `SKŁAD I ROLE (używaj wyłącznie numerów 1–5):\n${roster}\n\n` +
      `WYMAGANE REZULTATY (lista kontrolna):\n${deliverablesText}\n\n` +
      `FORMAT WYJŚCIA: ${format}. Zakończ sekcją \"Następny krok treningowy\" (jedna prosta gra ograniczona + KPI).`
    );
  }, [
    mode,
    playName,
    team,
    opponent,
    level,
    constraints,
    players,
    deliverables,
    format,
  ]);

  const fullPrompt = useMemo(
    () =>
      `### SYSTEM (wklej do Claude Code JAKO system prompt)\n` +
      '' +
      instructionsSystem +
      `\n\n---\n\n### USER (wklej do Claude Code jako wiadomość użytkownika)\n` +
      userPrompt,
    [instructionsSystem, userPrompt]
  );

  const [output, setOutput] = useState('');

  function regenerate() {
    setOutput(fullPrompt);
  }

  function copy(text) {
    navigator.clipboard.writeText(text);
  }

  function updatePlayer(idx, field, value) {
    setPlayers((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, [field]: value } : p))
    );
  }

  function addDeliverable() {
    setDeliverables((prev) => [...prev, '(nowy punkt)']);
  }

  function removeDeliverable(i) {
    setDeliverables((prev) => prev.filter((_, idx) => idx !== i));
  }

  return (
    <div className='min-h-screen bg-slate-50 text-slate-900 p-6'>
      <div className='max-w-6xl mx-auto'>
        <header className='mb-6'>
          <h1 className='text-3xl font-bold tracking-tight'>
            Basketball Tactics Prompt Builder (PL)
          </h1>
          <p className='text-slate-600'>
            Generuj gotowy prompt do <strong>Claude Code</strong> – system +
            user – dla taktyk koszykówki z rolami 1–5.
          </p>
        </header>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Left column: config */}
          <section className='lg:col-span-2 space-y-6'>
            {/* Mode & meta */}
            <div className='bg-white rounded-2xl shadow p-4'>
              <div className='flex flex-wrap items-center gap-3'>
                <label className='text-sm font-semibold'>Tryb</label>
                <div className='flex gap-2'>
                  <button
                    className={`px-3 py-1 text-sm rounded-xl border ${
                      mode === 'ATAK'
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-900'
                    }`}
                    onClick={() => setMode('ATAK')}
                  >
                    ATAK
                  </button>
                  <button
                    className={`px-3 py-1 text-sm rounded-xl border ${
                      mode === 'OBRONA'
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-900'
                    }`}
                    onClick={() => setMode('OBRONA')}
                  >
                    OBRONA
                  </button>
                </div>
                <label className='text-sm font-semibold ml-2'>
                  Nazwa akcji
                </label>
                <input
                  className='px-3 py-2 border rounded-xl text-sm w-60'
                  value={playName}
                  onChange={(e) => setPlayName(e.target.value)}
                />
              </div>
              <div className='mt-3 grid grid-cols-1 md:grid-cols-3 gap-3'>
                <div>
                  <label className='text-xs font-semibold'>Zespół</label>
                  <input
                    className='w-full px-3 py-2 border rounded-xl text-sm'
                    value={team}
                    onChange={(e) => setTeam(e.target.value)}
                  />
                </div>
                <div>
                  <label className='text-xs font-semibold'>
                    Przeciwnik / schemat obrony
                  </label>
                  <input
                    className='w-full px-3 py-2 border rounded-xl text-sm'
                    value={opponent}
                    onChange={(e) => setOpponent(e.target.value)}
                  />
                </div>
                <div>
                  <label className='text-xs font-semibold'>Poziom</label>
                  <input
                    className='w-full px-3 py-2 border rounded-xl text-sm'
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                  />
                </div>
              </div>
              <div className='mt-3'>
                <label className='text-xs font-semibold'>
                  Założenia / ograniczenia
                </label>
                <textarea
                  className='w-full px-3 py-2 border rounded-xl text-sm'
                  rows={2}
                  value={constraints}
                  onChange={(e) => setConstraints(e.target.value)}
                />
              </div>
            </div>

            {/* Players */}
            <div className='bg-white rounded-2xl shadow p-4'>
              <h2 className='text-lg font-semibold mb-2'>
                Zawodnicy i role (używaj numerów 1–5)
              </h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                {players.map((p, idx) => (
                  <div key={p.no} className='border rounded-xl p-3'>
                    <div className='flex items-center gap-2 mb-2'>
                      <span className='text-xs uppercase tracking-wide text-slate-500'>
                        #{p.no}
                      </span>
                      <input
                        className='flex-1 px-2 py-1 border rounded-lg text-sm'
                        value={p.name}
                        onChange={(e) =>
                          updatePlayer(idx, 'name', e.target.value)
                        }
                      />
                    </div>
                    <label className='text-xs font-semibold'>Atuty</label>
                    <input
                      className='w-full px-2 py-1 border rounded-lg text-sm mb-2'
                      value={p.strengths}
                      onChange={(e) =>
                        updatePlayer(idx, 'strengths', e.target.value)
                      }
                    />
                    <label className='text-xs font-semibold'>
                      Ograniczenia
                    </label>
                    <input
                      className='w-full px-2 py-1 border rounded-lg text-sm'
                      value={p.weaknesses}
                      onChange={(e) =>
                        updatePlayer(idx, 'weaknesses', e.target.value)
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div className='bg-white rounded-2xl shadow p-4'>
              <div className='flex items-center justify-between mb-2'>
                <h2 className='text-lg font-semibold'>Co ma wygenerować AI</h2>
                <button
                  onClick={addDeliverable}
                  className='px-3 py-1 text-sm rounded-xl border hover:bg-slate-50'
                >
                  + Dodaj punkt
                </button>
              </div>
              <ul className='space-y-2'>
                {deliverables.map((d, i) => (
                  <li key={i} className='flex items-center gap-2'>
                    <input
                      className='flex-1 px-3 py-2 border rounded-xl text-sm'
                      value={d}
                      onChange={(e) =>
                        setDeliverables(
                          deliverables.map((x, idx) =>
                            idx === i ? e.target.value : x
                          )
                        )
                      }
                    />
                    <button
                      onClick={() => removeDeliverable(i)}
                      className='px-2 py-1 text-xs rounded-lg border'
                    >
                      Usuń
                    </button>
                  </li>
                ))}
              </ul>
              <div className='mt-3'>
                <label className='text-xs font-semibold'>
                  Preferowany format wyjścia
                </label>
                <input
                  className='w-full px-3 py-2 border rounded-xl text-sm'
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Right column: Preview / actions */}
          <aside className='space-y-6'>
            <div className='bg-white rounded-2xl shadow p-4'>
              <h3 className='font-semibold mb-2'>SYSTEM – treść</h3>
              <textarea
                className='w-full h-48 px-3 py-2 border rounded-xl text-xs'
                value={instructionsSystem}
                readOnly
              />
              <div className='mt-2 flex gap-2'>
                <button
                  onClick={() => copy(instructionsSystem)}
                  className='px-3 py-1 text-sm rounded-xl border'
                >
                  Kopiuj SYSTEM
                </button>
              </div>
            </div>

            <div className='bg-white rounded-2xl shadow p-4'>
              <h3 className='font-semibold mb-2'>USER – treść</h3>
              <textarea
                className='w-full h-60 px-3 py-2 border rounded-xl text-xs'
                value={userPrompt}
                readOnly
              />
              <div className='mt-2 flex gap-2'>
                <button
                  onClick={() => copy(userPrompt)}
                  className='px-3 py-1 text-sm rounded-xl border'
                >
                  Kopiuj USER
                </button>
              </div>
            </div>

            <div className='bg-white rounded-2xl shadow p-4'>
              <h3 className='font-semibold mb-2'>
                Prompt – komplet (SYSTEM + USER)
              </h3>
              <textarea
                className='w-full h-60 px-3 py-2 border rounded-xl text-xs'
                value={output || fullPrompt}
                readOnly
              />
              <div className='mt-2 flex gap-2'>
                <button
                  onClick={regenerate}
                  className='px-3 py-1 text-sm rounded-xl border'
                >
                  Odśwież
                </button>
                <button
                  onClick={() => copy(output || fullPrompt)}
                  className='px-3 py-1 text-sm rounded-xl border'
                >
                  Kopiuj całość
                </button>
              </div>
            </div>

            <div className='bg-white rounded-2xl shadow p-4'>
              <h3 className='font-semibold mb-2'>Szybki przewodnik</h3>
              <ol className='list-decimal ml-5 text-sm space-y-1 text-slate-700'>
                <li>Uzupełnij dane, atuty/ograniczenia graczy 1–5.</li>
                <li>
                  Wybierz tryb <strong>ATAK</strong> lub <strong>OBRONA</strong>
                  .
                </li>
                <li>
                  Kliknij <em>Odśwież</em>, a potem <em>Kopiuj całość</em>.
                </li>
                <li>
                  Wklej do <strong>Claude Code</strong>: część SYSTEM jako
                  ustawienia, USER jako zapytanie.
                </li>
              </ol>
            </div>
          </aside>
        </div>

        <footer className='mt-8 text-center text-xs text-slate-500'>
          AI_taktyki_basketball · Generator promptów dla Claude Code · PL
        </footer>
      </div>
    </div>
  );
}
