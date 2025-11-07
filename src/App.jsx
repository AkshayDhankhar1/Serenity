import { useState, useEffect } from 'react';
import { Leaf, Wind, Brain, Activity, PlayCircle, PauseCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [breathPhase, setBreathPhase] = useState('exhale');
  const [breathCount, setBreathCount] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);
  const [meditationTimer, setMeditationTimer] = useState(0);
  const [isMeditating, setIsMeditating] = useState(false);

  useEffect(() => {
    if (!isBreathing) return;
    
    const phases = [
      { name: 'inhale', duration: 4000 },
      { name: 'hold', duration: 2000 },
      { name: 'exhale', duration: 6000 },
      { name: 'rest', duration: 2000 }
    ];
    
    let currentPhaseIndex = 0;
    
    const cycleBreath = () => {
      const phase = phases[currentPhaseIndex];
      setBreathPhase(phase.name);
      
      setTimeout(() => {
        currentPhaseIndex = (currentPhaseIndex + 1) % phases.length;
        if (currentPhaseIndex === 0) setBreathCount(prev => prev + 1);
        cycleBreath();
      }, phase.duration);
    };
    
    cycleBreath();
  }, [isBreathing]);

  useEffect(() => {
    if (!isMeditating) return;
    const interval = setInterval(() => {
      setMeditationTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isMeditating]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const breathingTechniques = [
    { name: 'Box Breathing', desc: '4-4-4-4 pattern for calm', inhale: 4, hold: 4, exhale: 4 },
    { name: '4-7-8 Technique', desc: 'Helps with sleep and anxiety', inhale: 4, hold: 7, exhale: 8 },
    { name: 'Deep Breathing', desc: 'Simple and effective', inhale: 5, hold: 2, exhale: 7 }
  ];

  const teachings = [
    {
      title: 'Mindful Living',
      content: 'Mindfulness is the practice of being fully present in the moment. It means paying attention to your thoughts, feelings, and surroundings without judgment.',
      practice: 'Start with 5 minutes daily. Focus on your breath and gently return attention when your mind wanders.'
    },
    {
      title: 'Digital Detox',
      content: 'Taking regular breaks from screens helps reduce stress, improve sleep quality, and enhance real-world connections.',
      practice: 'Set boundaries: no phones 1 hour before bed, designated screen-free times, and regular nature walks.'
    },
    {
      title: 'Breath Awareness',
      content: 'Your breath is a bridge between mind and body. Conscious breathing activates the parasympathetic nervous system, promoting relaxation.',
      practice: 'Practice diaphragmatic breathing daily. Place one hand on chest, one on belly. Breathe so only belly hand moves.'
    }
  ];

  return (
    <div className="app">
      <div className="background-leaves">
        <div className="leaf leaf-1"><Leaf size={80} /></div>
        <div className="leaf leaf-2"><Leaf size={60} /></div>
        <div className="leaf leaf-3"><Leaf size={70} /></div>
        <div className="leaf leaf-4"><Leaf size={50} /></div>
      </div>

      <header className="header">
        <div className="container header-content">
          <div className="header-left">
            <div className="logo-circle">
              <Leaf size={24} />
            </div>
            <div className="logo-text">
              <h1 className="logo-title">Serenity</h1>
              <p className="logo-subtitle">Your Digital Wellness Companion</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="nav">
        <div className="container nav-content">
          {[
            { id: 'home', icon: Leaf, label: 'Home' },
            { id: 'meditation', icon: Brain, label: 'Meditation' },
            { id: 'teaching', icon: Activity, label: 'Teachings' },
            { id: 'breathe', icon: Wind, label: 'Breathe' },
            { id: 'practice', icon: PlayCircle, label: 'Practice' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`nav-button ${activeTab === tab.id ? 'nav-button-active' : ''}`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="main">
        <div className="container">
          {activeTab === 'home' && (
            <div className="content-section">
              <div className="hero-section">
                <h2 className="hero-title">Welcome to Your Sanctuary</h2>
                <p className="hero-subtitle">Find peace in the present moment. Breathe, meditate, and reconnect with yourself.</p>
              </div>

              <div className="cards-grid">
                {[
                  { title: 'Daily Meditation', desc: 'Start your mindful journey', icon: Brain },
                  { title: 'Breathing Exercises', desc: 'Calm your nervous system', icon: Wind },
                  { title: 'Wellness Teachings', desc: 'Learn ancient wisdom', icon: Activity },
                  { title: 'Guided Practice', desc: 'Interactive sessions', icon: PlayCircle }
                ].map((card, i) => (
                  <div key={i} className="feature-card">
                    <div className="card-icon">
                      <card.icon size={32} />
                    </div>
                    <h3 className="card-title">{card.title}</h3>
                    <p className="card-desc">{card.desc}</p>
                  </div>
                ))}
              </div>

              <div className="affirmation-card">
                <h3 className="affirmation-title">Today's Affirmation</h3>
                <p className="affirmation-text">"I am present. I am peaceful. I am exactly where I need to be."</p>
              </div>
            </div>
          )}

          {activeTab === 'meditation' && (
            <div className="content-section">
              <div className="section-header">
                <h2 className="section-title">Meditation Space</h2>
                <p className="section-subtitle">Find your inner peace through guided meditation</p>
              </div>

              <div className="meditation-container">
                <div className={`buddha-circle ${isMeditating ? 'meditating' : ''}`}>
                  <div className="buddha-inner">
                    <div className="buddha-emoji">🧘</div>
                  </div>
                  {isMeditating && <div className="ripple-effect"></div>}
                </div>

                <div className="timer-section">
                  <div className="timer-display">{formatTime(meditationTimer)}</div>
                  <p className="timer-text">
                    {isMeditating ? 'Breathe deeply and stay present' : 'Begin your meditation practice'}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsMeditating(!isMeditating);
                    if (isMeditating) setMeditationTimer(0);
                  }}
                  className={`control-button ${isMeditating ? 'stop-button' : 'start-button'}`}
                >
                  {isMeditating ? 'End Session' : 'Start Meditation'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'teaching' && (
            <div className="content-section">
              <div className="section-header">
                <h2 className="section-title">Wellness Teachings</h2>
                <p className="section-subtitle">Ancient wisdom for modern living</p>
              </div>

              <div className="teachings-list">
                {teachings.map((teaching, i) => (
                  <div key={i} className="teaching-card">
                    <div className="teaching-icon-wrapper">
                      <Activity size={24} />
                    </div>
                    <div className="teaching-content">
                      <h3 className="teaching-title">{teaching.title}</h3>
                      <p className="teaching-text">{teaching.content}</p>
                      <div className="practice-box">
                        <p className="practice-label">DAILY PRACTICE</p>
                        <p className="practice-text">{teaching.practice}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'breathe' && (
            <div className="content-section">
              <div className="section-header">
                <h2 className="section-title">Breathing Techniques</h2>
                <p className="section-subtitle">Master the art of conscious breathing</p>
              </div>

              <div className="techniques-grid">
                {breathingTechniques.map((technique, i) => (
                  <div key={i} className="technique-card">
                    <div className="technique-icon">
                      <Wind size={32} />
                    </div>
                    <h3 className="technique-title">{technique.name}</h3>
                    <p className="technique-desc">{technique.desc}</p>
                    <div className="technique-details">
                      <div className="detail-row">
                        <span>Inhale:</span>
                        <span className="detail-value">{technique.inhale}s</span>
                      </div>
                      <div className="detail-row">
                        <span>Hold:</span>
                        <span className="detail-value">{technique.hold}s</span>
                      </div>
                      <div className="detail-row">
                        <span>Exhale:</span>
                        <span className="detail-value">{technique.exhale}s</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="content-section">
              <div className="section-header">
                <h2 className="section-title">Breathing Practice</h2>
                <p className="section-subtitle">Follow the visual guide and breathe with intention</p>
              </div>

              <div className="practice-container">
                <div className="breath-circle-wrapper">
                  <div className={`breath-circle breath-${breathPhase}`}>
                    <div className="breath-emoji">🧘</div>
                  </div>
                  {isBreathing && <div className="breath-ping"></div>}
                </div>

                <div className="breath-instructions">
                  <div className="breath-phase">{breathPhase}</div>
                  <p className="breath-text">
                    {breathPhase === 'inhale' && 'Breathe in slowly through your nose...'}
                    {breathPhase === 'hold' && 'Hold your breath gently...'}
                    {breathPhase === 'exhale' && 'Breathe out slowly through your mouth...'}
                    {breathPhase === 'rest' && 'Rest and prepare...'}
                  </p>
                  <div className="breath-count">Cycles: {breathCount}</div>
                </div>

                <button
                  onClick={() => {
                    setIsBreathing(!isBreathing);
                    if (!isBreathing) {
                      setBreathCount(0);
                      setBreathPhase('inhale');
                    }
                  }}
                  className={`control-button practice-control ${isBreathing ? 'stop-button' : 'start-button'}`}
                >
                  {isBreathing ? (
                    <>
                      <PauseCircle size={24} />
                      <span>Stop Practice</span>
                    </>
                  ) : (
                    <>
                      <PlayCircle size={24} />
                      <span>Start Practice</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>Made with 💚 for your wellbeing • Take time to breathe today</p>
        </div>
      </footer>
    </div>
  );
}