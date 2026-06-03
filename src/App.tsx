import { useEffect, useMemo, useState } from 'react'
import './App.css'

type ScreenId =
  | 'home'
  | 's1Transition'
  | 's2Transition'
  | 's3Transition'
  | 's3Game'
  | 's1-1'
  | 's1-2'
  | 's1-3'
  | 's1-4'
  | 's2-1'
  | 's2-2'
  | 's2-3'
  | 's2-4'

type LearnPage = {
  id: Exclude<ScreenId, 'home' | 's1Transition' | 's2Transition' | 's3Transition' | 's3Game'>
  section: 's1' | 's2'
  sectionHeader: string
  sectionTag: string
  stepLabels: [string, string, string, string]
  stepTitle: string
  stepNumber: number
  sectionTitle: string
  heading: string
  lead: string
  supporting: string
  keyTitle: string
  keyBody: string
  mediaLabel: string
  bullets: string[]
}

type NavCell = {
  type: 'floor' | 'wall' | 'gap'
  painted: boolean
}

type Asset = {
  id: number
  name: string
  x: number
  y: number
  discovered: boolean
}

const learnPages: LearnPage[] = [
  {
    id: 's1-1',
    section: 's1',
    sectionHeader: 'Section 01 · Introduction',
    sectionTag: 'Section 01 · Introduction',
    stepLabels: ['INTRODUCTION', 'HOW DOES IT WORK?', 'WHERE HAVE YOU SEEN IT?', 'FUN FACTS'],
    stepTitle: 'INTRODUCTION',
    stepNumber: 1,
    sectionTitle: 'Section 01 · Introduction',
    heading: 'What is Procedural Content Generation?',
    lead: 'Procedural Content Generation (PCG) creates worlds and systems using rules and algorithms instead of hand-building every detail.',
    supporting:
      'Instead of placing every tree one by one, creators define a system that can generate variety at scale.',
    keyTitle: 'Key Idea',
    keyBody:
      'Rules replace manual labor. One algorithm can produce thousands of meaningful variations.',
    mediaLabel: 'Intro Video / Animation',
    bullets: [
      'What PCG is and why it matters',
      'How algorithms replace manual design',
      'Where you already see PCG every day',
      'Fun facts that will blow your mind',
    ],
  },
  {
    id: 's1-2',
    section: 's1',
    sectionHeader: 'Section 01 · Introduction',
    sectionTag: 'Section 01 · How Does It Work?',
    stepLabels: ['INTRODUCTION', 'HOW DOES IT WORK?', 'WHERE HAVE YOU SEEN IT?', 'FUN FACTS'],
    stepTitle: 'HOW DOES IT WORK?',
    stepNumber: 2,
    sectionTitle: 'Section 01 · How Does It Work?',
    heading: 'How PCG Systems Work',
    lead: 'A generator follows authored rules, random seeds, and constraints to create new outputs each time it runs.',
    supporting:
      'Designers tune ranges, probabilities, and guardrails so the result feels surprising but still coherent.',
    keyTitle: 'Mechanism',
    keyBody:
      'Inputs + seed + rules = generated content. Change one variable and the world changes too.',
    mediaLabel: 'Rule Engine Visualization',
    bullets: [
      'Seeds drive repeatable randomness',
      'Rules define what can appear',
      'Constraints enforce quality',
      'Iteration improves results quickly',
    ],
  },
  {
    id: 's1-3',
    section: 's1',
    sectionHeader: 'Section 01 · Introduction',
    sectionTag: 'Section 01 · Where Have You Seen It?',
    stepLabels: ['INTRODUCTION', 'HOW DOES IT WORK?', 'WHERE HAVE YOU SEEN IT?', 'FUN FACTS'],
    stepTitle: 'WHERE HAVE YOU SEEN IT?',
    stepNumber: 3,
    sectionTitle: 'Section 01 · Where Have You Seen It?',
    heading: 'PCG in the Wild',
    lead: "You've used PCG already, even if you did not notice it at the time.",
    supporting:
      'Many games use procedural systems for terrain, encounters, level rhythm, and replayability.',
    keyTitle: 'Examples',
    keyBody:
      'Minecraft terrain seeds, roguelike dungeons, and dynamic level patterns are all classic PCG.',
    mediaLabel: 'Gameplay Examples',
    bullets: [
      'Infinite terrain generation',
      'Dynamic obstacle placement',
      'Encounter table variation',
      'Replayability through procedural layouts',
    ],
  },
  {
    id: 's1-4',
    section: 's1',
    sectionHeader: 'Section 01 · Introduction',
    sectionTag: 'Section 01 · Fun Facts',
    stepLabels: ['INTRODUCTION', 'HOW DOES IT WORK?', 'WHERE HAVE YOU SEEN IT?', 'FUN FACTS'],
    stepTitle: 'FUN FACTS',
    stepNumber: 4,
    sectionTitle: 'Section 01 · Fun Facts',
    heading: 'Numbers That Break Your Brain',
    lead: 'Procedural systems operate at scales that no human team could fully author by hand.',
    supporting:
      'A single generator can produce near-endless worlds in milliseconds once the rule set is in place.',
    keyTitle: 'The Bottom Line',
    keyBody: '"One algorithm. Infinite worlds."',
    mediaLabel: 'Fun Fact Visualization',
    bullets: [
      'No Man’s Sky: 18 quintillion planets',
      'Minecraft seeds: 18.4 quintillion worlds',
      'Sub-millisecond generation pipelines exist',
      'PCG has shaped games for decades',
    ],
  },
  {
    id: 's2-1',
    section: 's2',
    sectionHeader: 'Section 02 · PCG Meets AI',
    sectionTag: 'Section 02 · PCG Meets AI',
    stepLabels: [
      'UNDERSTANDING THE SHIFT',
      'THE 4-STAGE PIPELINE',
      'SCENE PLANNING',
      'INTO THE GAME',
    ],
    stepTitle: 'UNDERSTANDING THE SHIFT',
    stepNumber: 1,
    sectionTitle: 'Section 02 · PCG Meets AI',
    heading: 'Understanding the Shift',
    lead: 'Traditional PCG uses hand-authored rules. AI pipelines add language-driven planning and semantic reasoning.',
    supporting:
      'Instead of only hard-coded formulas, modern workflows can translate prompts into coherent world logic.',
    keyTitle: 'Traditional vs AI',
    keyBody:
      'AI does not replace PCG. It augments it by improving interpretation, structure, and contextual placement.',
    mediaLabel: 'Traditional vs AI Table',
    bullets: [
      'Rules: hard-coded formulas vs natural prompts',
      'Content: repetitive variation vs semantic structure',
      'Geometry: static templates vs decomposition-aware layouts',
      'Exploration: fixed behavior vs conditioned environments',
    ],
  },
  {
    id: 's2-2',
    section: 's2',
    sectionHeader: 'Section 02 · PCG Meets AI',
    sectionTag: 'Section 02 · The Pipeline',
    stepLabels: [
      'UNDERSTANDING THE SHIFT',
      'THE 4-STAGE PIPELINE',
      'SCENE PLANNING',
      'INTO THE GAME',
    ],
    stepTitle: 'THE 4-STAGE PIPELINE',
    stepNumber: 2,
    sectionTitle: 'Section 02 · The Pipeline',
    heading: 'The 4-Stage AI Worldbuilding Pipeline',
    lead: 'AI worldbuilding systems follow a production pipeline from planning through enhancement.',
    supporting:
      'Breaking the process into explicit stages improves controllability, iteration, and quality.',
    keyTitle: 'Pipeline',
    keyBody:
      '1) Scene Planning 2) 3D Blockout 3) Decomposition 4) Scene Enhancement.',
    mediaLabel: 'Pipeline Stage Cards',
    bullets: [
      'Scene Planning from prompt constraints',
      '3D Blockout generates navigable space',
      'Decomposition splits semantic zones',
      'Enhancement adds detail and atmosphere',
    ],
  },
  {
    id: 's2-3',
    section: 's2',
    sectionHeader: 'Section 02 · PCG Meets AI',
    sectionTag: 'Section 02 · Scene Planning',
    stepLabels: [
      'UNDERSTANDING THE SHIFT',
      'THE 4-STAGE PIPELINE',
      'SCENE PLANNING',
      'INTO THE GAME',
    ],
    stepTitle: 'SCENE PLANNING',
    stepNumber: 3,
    sectionTitle: 'Section 02 · Scene Planning',
    heading: 'From Prompt to Space',
    lead: 'Scene planning converts a text prompt into spatial requirements and adjacency logic.',
    supporting:
      'This stage defines environment type, landmarks, atmosphere, and relationships before generation begins.',
    keyTitle: 'Example Prompt',
    keyBody:
      '"A ruined medieval castle at dusk, with a flooded hall and collapsed tower."',
    mediaLabel: 'Scene Planning Diagram',
    bullets: [
      'Environment type: interior + exterior',
      'Landmarks: flooded hall, collapsed tower',
      'Atmosphere: dusk lighting and decay',
      'Adjacency: tower north of hall',
    ],
  },
  {
    id: 's2-4',
    section: 's2',
    sectionHeader: 'Section 02 · PCG Meets AI',
    sectionTag: 'Section 02 · Into the Game',
    stepLabels: [
      'UNDERSTANDING THE SHIFT',
      'THE 4-STAGE PIPELINE',
      'SCENE PLANNING',
      'INTO THE GAME',
    ],
    stepTitle: 'INTO THE GAME',
    stepNumber: 4,
    sectionTitle: 'Section 02 · Into the Game',
    heading: 'Now You Try It.',
    lead: 'You have seen how AI pipelines plan, block out, decompose, and enhance worlds.',
    supporting:
      'The next section turns this into a guided interactive challenge where you make design decisions.',
    keyTitle: "What's next — Section 03",
    keyBody:
      'An interactive game where you guide each stage of generation and compare outcomes.',
    mediaLabel: 'Interactive Game Preview',
    bullets: [
      'Choose generation strategies',
      'Balance structure and surprise',
      'Compare different world outcomes',
      'Prepare for Section 03 gameplay',
    ],
  },
]

function App() {
  const [screen, setScreen] = useState<ScreenId>('home')
  const [currentGameStage, setCurrentGameStage] = useState(0)
  const [completedGameStages, setCompletedGameStages] = useState<number[]>([])
  const [scenePrompt, setScenePrompt] = useState('')
  const [sceneJson, setSceneJson] = useState('')
  const [showWireframe, setShowWireframe] = useState(false)
  const [navGrid, setNavGrid] = useState<NavCell[][]>([])
  const [probePosition, setProbePosition] = useState({ x: 0, y: 0 })
  const [navError, setNavError] = useState('')
  const [assets, setAssets] = useState<Asset[]>([
    { id: 1, name: 'Chimney', x: 20, y: 22, discovered: false },
    { id: 2, name: 'Roof', x: 36, y: 18, discovered: false },
    { id: 3, name: 'Window Left', x: 28, y: 36, discovered: false },
    { id: 4, name: 'Window Right', x: 44, y: 36, discovered: false },
    { id: 5, name: 'Door', x: 36, y: 50, discovered: false },
    { id: 6, name: 'Wall Left', x: 16, y: 48, discovered: false },
    { id: 7, name: 'Wall Right', x: 56, y: 48, discovered: false },
    { id: 8, name: 'Foundation', x: 36, y: 62, discovered: false },
    { id: 9, name: 'Fence', x: 66, y: 56, discovered: false },
    { id: 10, name: 'Mailbox', x: 74, y: 44, discovered: false },
  ])
  const [denoisePercent, setDenoisePercent] = useState(15)
  const learnIndex = learnPages.findIndex((page) => page.id === screen)
  const currentLearnPage = useMemo(
    () => learnPages[learnIndex] ?? learnPages[0],
    [learnIndex],
  )

  useEffect(() => {
    if (screen === 's3Game' && currentGameStage === 0) {
      setCurrentGameStage(1)
    }
  }, [screen, currentGameStage])

  useEffect(() => {
    if (currentGameStage !== 2) return
    if (navGrid.length > 0) return
    const grid: NavCell[][] = Array.from({ length: 10 }, (_, y) =>
      Array.from({ length: 10 }, (_, x) => {
        if ((x === 3 && y >= 2 && y <= 5) || (x === 7 && y >= 4 && y <= 7) || (y === 5 && x >= 5 && x <= 6)) {
          return { type: 'wall', painted: false }
        }
        if ((x === 9 && y === 9) || (x === 0 && y === 9)) {
          return { type: 'gap', painted: false }
        }
        return { type: 'floor', painted: false }
      }),
    )
    grid[0][0] = { ...grid[0][0], painted: true }
    setNavGrid(grid)
  }, [currentGameStage, navGrid.length])

  const completeGameStage = (stage: number) => {
    if (!completedGameStages.includes(stage)) {
      setCompletedGameStages((prev) => [...prev, stage])
    }
    if (stage < 4) {
      setCurrentGameStage(stage + 1)
    }
  }

  const generateSceneJson = () => {
    const payload = {
      scene_type: 'medieval_village',
      prompt: scenePrompt,
      zones: ['town_square', 'residential', 'outer_wall'],
      atmosphere: { time_of_day: 'dusk', weather: 'clear' },
    }
    setSceneJson(JSON.stringify(payload, null, 2))
    setShowWireframe(true)
  }

  const moveProbe = (dx: number, dy: number) => {
    const x = probePosition.x + dx
    const y = probePosition.y + dy
    if (x < 0 || x > 9 || y < 0 || y > 9 || navGrid.length === 0) return
    const cell = navGrid[y][x]
    if (cell.type !== 'floor') {
      setNavError('Constraint Error')
      return
    }
    setProbePosition({ x, y })
    const next = navGrid.map((row) => row.map((value) => ({ ...value })))
    next[y][x].painted = true
    setNavGrid(next)
    setNavError('')
  }

  const floorCells = navGrid.flat().filter((cell) => cell.type === 'floor').length
  const paintedCells = navGrid.flat().filter((cell) => cell.type === 'floor' && cell.painted).length
  const traversablePercent = floorCells > 0 ? Math.round((paintedCells / floorCells) * 100) : 0

  const discoverAsset = (id: number) => {
    setAssets((prev) => prev.map((asset) => (asset.id === id ? { ...asset, discovered: true } : asset)))
  }

  const discoveredCount = assets.filter((asset) => asset.discovered).length

  const getNextScreen = (current: ScreenId): ScreenId => {
    const flow: ScreenId[] = [
      'home',
      's1Transition',
      's1-1',
      's1-2',
      's1-3',
      's1-4',
      's2Transition',
      's2-1',
      's2-2',
      's2-3',
      's2-4',
      's3Transition',
      's3Game',
      'home',
    ]
    const index = flow.indexOf(current)
    return flow[index + 1] ?? 'home'
  }

  const getPreviousScreen = (current: ScreenId): ScreenId => {
    const flow: ScreenId[] = [
      'home',
      's1Transition',
      's1-1',
      's1-2',
      's1-3',
      's1-4',
      's2Transition',
      's2-1',
      's2-2',
      's2-3',
      's2-4',
      's3Transition',
      's3Game',
    ]
    const index = flow.indexOf(current)
    return flow[Math.max(index - 1, 0)] ?? 'home'
  }

  const goNext = () => {
    if (screen === 'home') {
      setScreen('s1Transition')
      return
    }
    setScreen(getNextScreen(screen))
  }

  const goBack = () => {
    if (screen === 'home') return
    setScreen(getPreviousScreen(screen))
  }

  const isLearnScreen = screen.startsWith('s1-') || screen.startsWith('s2-')
  const activeStep = isLearnScreen ? currentLearnPage.stepNumber - 1 : -1
  const themeClass = screen.startsWith('s3')
    ? 'theme-s3'
    : screen.startsWith('s2')
      ? 'theme-s2'
      : 'theme-s1'

  return (
    <div className={`momi-app ${themeClass}`}>
      <header className="app-header">
        <div className="momi-logo">MOMI</div>
        <div className="section-pill">
          {screen === 'home'
            ? 'World Model Station'
            : screen === 's1Transition'
              ? 'Section 01 Intro'
              : screen === 's2Transition'
                ? 'Section 01 Complete'
                : screen === 's3Transition' || screen === 's3Game'
                  ? 'Section 03 · Game Time'
              : currentLearnPage.sectionTitle}
        </div>
      </header>

      {screen === 'home' ? (
        <main className="home-view">
          <section className="home-hero">
            <p className="eyebrow">Welcome</p>
            <h1>Welcome to the World Model Station.</h1>
            <p className="body-text">
              Explore procedural content generation, understand how it connects to AI,
              then apply what you learn through a playful challenge.
            </p>
          </section>

          <section className="home-sections-grid">
            {[
              { number: '01', title: 'Introduction', pixels: 1, color: '#6F98C8' },
              { number: '02', title: 'PCG Meets AI', pixels: 2, color: '#D86A61' },
              { number: '03', title: 'Game Time', pixels: 3, color: '#3B9FA8' },
              { number: '04', title: 'Create', pixels: 4, color: '#FFF8EF' },
            ].map((card) => (
              <article
                key={card.number}
                className="home-card"
                style={{ backgroundColor: card.color }}
              >
                <p className="home-card-top">Section {card.number}</p>
                <div className="home-card-pixels" aria-hidden="true">
                  {Array.from({ length: card.pixels }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>
                <div className="home-card-bottom">
                  <p>{card.title}</p>
                  <p>{card.number}</p>
                </div>
              </article>
            ))}
          </section>
          <div className="home-cta-wrap">
            <button type="button" className="nav-button" onClick={goNext}>
              Let&apos;s Begin
            </button>
          </div>
        </main>
      ) : screen === 's1Transition' ? (
        <main className="transition-view">
          <p className="eyebrow">Up Next</p>
          <h1>Ready for Section 1?</h1>
          <p className="body-text">
            You are about to begin Introduction. Learn the core ideas of procedural
            content generation before jumping into the game experience.
          </p>

          <article className="home-card transition-card">
            <p className="home-card-top">Section 01</p>
            <div className="home-card-pixels" aria-hidden="true">
              <span />
            </div>
            <div className="home-card-bottom">
              <p>Introduction</p>
              <p>01</p>
            </div>
          </article>
          <button type="button" className="nav-button" onClick={goNext}>
            Continue
          </button>
        </main>
      ) : screen === 's2Transition' ? (
        <main className="transition-view">
          <p className="eyebrow">Up Next</p>
          <h1>Ready for Section 02?</h1>
          <p className="body-text">
            You mastered the foundations of procedural generation. Now step into
            PCG + AI workflows and see how modern worldbuilding pipelines work.
          </p>
          <article className="home-card transition-card s2-card">
            <p className="home-card-top">Section 02</p>
            <div className="home-card-pixels" aria-hidden="true">
              <span />
              <span />
            </div>
            <div className="home-card-bottom">
              <p>PCG Meets AI</p>
              <p>02</p>
            </div>
          </article>
          <button type="button" className="nav-button" onClick={goNext}>
            Continue
          </button>
        </main>
      ) : screen === 's3Transition' ? (
        <main className="transition-view">
          <p className="eyebrow">Up Next</p>
          <h1>Ready for Section 03?</h1>
          <p className="body-text">
            Time to play. You will run through a 4-stage worldbuilding game inspired by
            the working Section 3 Figma file.
          </p>
          <article className="home-card transition-card s3-card">
            <p className="home-card-top">Section 03</p>
            <div className="home-card-pixels" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="home-card-bottom">
              <p>Game Time</p>
              <p>03</p>
            </div>
          </article>
          <button type="button" className="nav-button" onClick={goNext}>
            Launch Game
          </button>
        </main>
      ) : screen === 's3Game' ? (
        <main className="game-view">
          <section className="game-progress-grid">
            {[
              { n: 1, name: "Architect's Blueprint" },
              { n: 2, name: 'Floor is Logic' },
              { n: 3, name: 'Monolith Splitter' },
              { n: 4, name: 'Detail Lens' },
            ].map((stage) => {
              const active = currentGameStage === stage.n
              const done = completedGameStages.includes(stage.n)
              return (
                <button
                  key={stage.n}
                  type="button"
                  className={`game-stage-chip ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}`}
                  onClick={() => {
                    if (stage.n === 1 || completedGameStages.includes(stage.n - 1)) {
                      setCurrentGameStage(stage.n)
                    }
                  }}
                >
                  <span>Stage 0{stage.n}</span>
                  <strong>{stage.name}</strong>
                </button>
              )
            })}
          </section>

          <article className="offset-card">
            <p className="card-title">Section 03 · Game Time</p>
            {currentGameStage === 1 && (
              <>
                <h2>The Architect&apos;s Blueprint</h2>
                <p className="body-text">
                  Translate a natural-language scene idea into structured generation rules.
                </p>
                <label className="game-label">
                  Scene prompt
                  <textarea
                    className="game-textarea"
                    value={scenePrompt}
                    onChange={(event) => setScenePrompt(event.target.value)}
                    placeholder="Describe your world in natural language..."
                  />
                </label>
                <button
                  type="button"
                  className="nav-button"
                  onClick={generateSceneJson}
                  disabled={scenePrompt.trim().length === 0}
                >
                  Generate JSON
                </button>
                {sceneJson && <pre className="game-pre">{sceneJson}</pre>}
                {showWireframe && (
                  <div className="wireframe-box">
                    <div className="wireframe-building" />
                    <div className="wireframe-building tall" />
                    <div className="wireframe-ground" />
                  </div>
                )}
                <button
                  type="button"
                  className="nav-button"
                  onClick={() => completeGameStage(1)}
                  disabled={!showWireframe}
                >
                  Complete Stage 1
                </button>
              </>
            )}
            {currentGameStage === 2 && (
              <>
                <h2>The Floor is Logic</h2>
                <p className="body-text">
                  Validate movement constraints and map traversable surfaces before detail work.
                </p>
                <p className="body-text">Traversable: {traversablePercent}%</p>
                <div className="nav-grid">
                  {navGrid.map((row, y) =>
                    row.map((cell, x) => (
                      <button
                        key={`${x}-${y}`}
                        type="button"
                        className={`nav-cell ${cell.type} ${cell.painted ? 'painted' : ''} ${probePosition.x === x && probePosition.y === y ? 'probe' : ''}`}
                        onClick={() => {
                          const dx = x - probePosition.x
                          const dy = y - probePosition.y
                          if (Math.abs(dx) + Math.abs(dy) === 1) moveProbe(dx, dy)
                        }}
                      />
                    )),
                  )}
                </div>
                <div className="game-controls">
                  <button type="button" onClick={() => moveProbe(0, -1)}>Up</button>
                  <button type="button" onClick={() => moveProbe(-1, 0)}>Left</button>
                  <button type="button" onClick={() => moveProbe(1, 0)}>Right</button>
                  <button type="button" onClick={() => moveProbe(0, 1)}>Down</button>
                </div>
                {navError && <p className="error-text">{navError}</p>}
                <button
                  type="button"
                  className="nav-button"
                  onClick={() => completeGameStage(2)}
                  disabled={traversablePercent < 80}
                >
                  Complete Stage 2
                </button>
              </>
            )}
            {currentGameStage === 3 && (
              <>
                <h2>The Monolith Splitter</h2>
                <p className="body-text">
                  Decompose fused geometry into reusable semantic assets for gameplay variation.
                </p>
                <p className="body-text">Assets discovered: {discoveredCount}/10</p>
                <div className="monolith">
                  {assets.map((asset) => (
                    <button
                      key={asset.id}
                      type="button"
                      className={`asset-dot ${asset.discovered ? 'discovered' : ''}`}
                      style={{ left: `${asset.x}%`, top: `${asset.y}%` }}
                      onClick={() => discoverAsset(asset.id)}
                    >
                      {asset.discovered ? '' : '?'}
                    </button>
                  ))}
                </div>
                <div className="asset-list">
                  {assets.map((asset) => (
                    <span key={asset.id}>{asset.discovered ? asset.name : '???'}</span>
                  ))}
                </div>
                <button
                  type="button"
                  className="nav-button"
                  onClick={() => completeGameStage(3)}
                  disabled={discoveredCount < 10}
                >
                  Complete Stage 3
                </button>
              </>
            )}
            {currentGameStage === 4 && (
              <>
                <h2>The Detail Lens</h2>
                <p className="body-text">
                  Refine and denoise the final scene so the generated world is coherent and polished.
                </p>
                <p className="body-text">Denoised: {denoisePercent}%</p>
                <div className="denoise-scene">
                  <div className="denoise-overlay" style={{ width: `${100 - denoisePercent}%` }} />
                </div>
                <input
                  className="denoise-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={denoisePercent}
                  onChange={(event) => setDenoisePercent(Number(event.target.value))}
                />
                <button
                  type="button"
                  className="nav-button"
                  onClick={() => completeGameStage(4)}
                  disabled={denoisePercent < 95}
                >
                  Complete Stage 4
                </button>
              </>
            )}
          </article>

          {completedGameStages.length === 4 && (
            <article className="offset-card game-complete">
              <p className="card-title">Complete</p>
              <h2>Pipeline Mastered.</h2>
              <p className="body-text">
                You completed all 4 stages from the Section 3 worldbuilding game flow.
              </p>
            </article>
          )}
        </main>
      ) : (
        <>
          <section className="progress-shell" aria-label="Section progress">
            <div className="progress-card">
              <div className="progress-top">
                <p>{currentLearnPage.stepTitle}</p>
                <p>{currentLearnPage.stepNumber} / 4</p>
              </div>
              <div className="progress-bars">
                {currentLearnPage.stepLabels.map((step, index) => (
                  <div
                    key={step}
                    className={index <= activeStep ? 'progress-bar is-active' : 'progress-bar'}
                  />
                ))}
              </div>
              <div className="progress-labels">
                {currentLearnPage.stepLabels.map((step) => (
                  <span key={step}>{step}</span>
                ))}
              </div>
            </div>
          </section>

          <main className="content">
            <section className="left-column">
              <p className="eyebrow">{currentLearnPage.sectionTitle}</p>
              <h1>{currentLearnPage.heading}</h1>
              <p className="body-text">{currentLearnPage.lead}</p>
              <p className="body-text">{currentLearnPage.supporting}</p>

              <article className="offset-card key-idea">
                <p className="card-title">{currentLearnPage.keyTitle}</p>
                <p>{currentLearnPage.keyBody}</p>
              </article>

              <section className="compare-grid" aria-label="Example comparison">
                <article className="compare-card">
                  <p className="card-title">Manual</p>
                  <p>Fixed authored content with limited variation.</p>
                </article>
                <article className="compare-card">
                  <p className="card-title">Procedural</p>
                  <p>Rule-based generation creating scalable variation.</p>
                </article>
              </section>
            </section>

            <section className="right-column">
              <div className="media-placeholder" aria-label="Section media placeholder">
                <div className="pixel-cluster" aria-hidden="true">
                  {Array.from({ length: 19 }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>
                <p>{currentLearnPage.mediaLabel}</p>
              </div>

              <article className="offset-card section-outcomes">
                <p className="card-title">In This Section</p>
                <ul>
                  {currentLearnPage.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            </section>
          </main>
        </>
      )}

      <footer className="app-footer">
        {screen === 'home' ? (
          <>
            <div />
            <div className="footer-dots" aria-hidden="true">
              <span className="is-active" />
              <span />
              <span />
              <span />
            </div>
            <button type="button" className="nav-button" onClick={goNext}>
              Let&apos;s Begin
            </button>
          </>
        ) : screen === 's1Transition' || screen === 's2Transition' || screen === 's3Transition' ? (
          <>
            <button type="button" className="nav-button ghost" onClick={goBack}>
              Back
            </button>
            <div className="footer-dots" aria-hidden="true">
              <span className="is-active" />
              <span />
              <span />
              <span />
            </div>
            <button type="button" className="nav-button" onClick={goNext}>
              Continue
            </button>
          </>
        ) : screen === 's3Game' ? (
          <>
            <button type="button" className="nav-button ghost" onClick={goBack}>
              Back
            </button>
            <div className="footer-dots" aria-hidden="true">
              <span className={completedGameStages.length >= 1 ? 'is-active' : undefined} />
              <span className={completedGameStages.length >= 2 ? 'is-active' : undefined} />
              <span className={completedGameStages.length >= 3 ? 'is-active' : undefined} />
              <span className={completedGameStages.length >= 4 ? 'is-active' : undefined} />
            </div>
            <button
              type="button"
              className="nav-button"
              onClick={goNext}
              disabled={completedGameStages.length < 4}
            >
              Finish
            </button>
          </>
        ) : (
          <>
            <button type="button" className="nav-button ghost" onClick={goBack}>
              {screen === 's1-1' ? 'Home' : 'Back'}
            </button>
            <div className="footer-dots" aria-hidden="true">
              {currentLearnPage.stepLabels.map((_, index) => (
                <span
                  key={index}
                  className={index === activeStep ? 'is-active' : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              className="nav-button"
              onClick={goNext}
            >
              {screen === 's2-4' ? 'Finish' : 'Next'}
            </button>
          </>
        )}
      </footer>
    </div>
  )
}

export default App
