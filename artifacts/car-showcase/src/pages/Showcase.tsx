import { useState, useCallback, useRef, useEffect } from "react";

const CARS = [
  {
    id: 0,
    name: "Lamborghini Temerario",
    tagline: "The Future Is Violent",
    engine: "4.0L Twin-Turbo V8 + 3 Electric Motors",
    horsepower: "920 HP",
    topSpeed: "217 mph",
    acceleration: "2.7s 0–60",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1800&q=90",
    color: "#00E6FF",
    accent: "rgba(0,230,255,0.15)",
  },
  {
    id: 1,
    name: "Ferrari F8 Tributo",
    tagline: "The Art of Pure Power",
    engine: "3.9L Twin-Turbo V8",
    horsepower: "710 HP",
    topSpeed: "211 mph",
    acceleration: "2.9s 0–60",
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1800&q=90",
    color: "#FF3D3D",
    accent: "rgba(255,61,61,0.12)",
  },
  {
    id: 2,
    name: "Porsche 911 GT3",
    tagline: "Precision Without Compromise",
    engine: "4.0L Naturally Aspirated Flat-6",
    horsepower: "503 HP",
    topSpeed: "198 mph",
    acceleration: "3.2s 0–60",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1800&q=90",
    color: "#B8FF4F",
    accent: "rgba(184,255,79,0.12)",
  },
];

type AnimPhase =
  | "idle"
  | "intro"
  | "exit-left"
  | "exit-right"
  | "pre-enter-right"
  | "pre-enter-left"
  | "enter-right"
  | "enter-left";

export default function Showcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [displayIdx, setDisplayIdx] = useState(0);
  const [phase, setPhase] = useState<AnimPhase>("intro");
  const isAnimating = useRef(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase("enter-right");
        setTimeout(() => setPhase("idle"), 850);
      });
    });
  }, []);

  const navigate = useCallback(
    (direction: "prev" | "next") => {
      if (isAnimating.current) return;
      isAnimating.current = true;

      const exitPhase: AnimPhase = direction === "next" ? "exit-left" : "exit-right";
      setPhase(exitPhase);

      setTimeout(() => {
        const newIdx =
          direction === "next"
            ? (activeIdx + 1) % CARS.length
            : (activeIdx - 1 + CARS.length) % CARS.length;

        setDisplayIdx(newIdx);
        setActiveIdx(newIdx);

        const preEnter: AnimPhase = direction === "next" ? "pre-enter-right" : "pre-enter-left";
        setPhase(preEnter);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const enterPhase: AnimPhase = direction === "next" ? "enter-right" : "enter-left";
            setPhase(enterPhase);

            setTimeout(() => {
              setPhase("idle");
              isAnimating.current = false;
            }, 750);
          });
        });
      }, 500);
    },
    [activeIdx]
  );

  const jumpTo = useCallback(
    (idx: number) => {
      if (isAnimating.current || idx === activeIdx) return;
      isAnimating.current = true;

      const exitPhase: AnimPhase = idx > activeIdx ? "exit-left" : "exit-right";
      setPhase(exitPhase);

      setTimeout(() => {
        setDisplayIdx(idx);
        setActiveIdx(idx);

        const preEnter: AnimPhase = idx > activeIdx ? "pre-enter-right" : "pre-enter-left";
        setPhase(preEnter);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const enterPhase: AnimPhase = idx > activeIdx ? "enter-right" : "enter-left";
            setPhase(enterPhase);
            setTimeout(() => {
              setPhase("idle");
              isAnimating.current = false;
            }, 750);
          });
        });
      }, 500);
    },
    [activeIdx]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") navigate("next");
      if (e.key === "ArrowLeft") navigate("prev");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [navigate]);

  const car = CARS[displayIdx];
  const prevIdx = (activeIdx - 1 + CARS.length) % CARS.length;
  const nextIdx = (activeIdx + 1) % CARS.length;
  const prevCar = CARS[prevIdx];
  const nextCar = CARS[nextIdx];

  let carTransform = "translateX(0) scale(1) rotateY(0deg)";
  let carOpacity = 1;
  let carFilter = "blur(0px)";
  let carTransition =
    "transform 0.75s cubic-bezier(0.34, 1.3, 0.64, 1), opacity 0.75s ease, filter 0.75s ease";

  switch (phase) {
    case "intro":
      carTransform = "translateX(80vw) scale(0.7) rotateY(40deg)";
      carOpacity = 0;
      carFilter = "blur(20px)";
      carTransition = "none";
      break;
    case "exit-left":
      carTransform = "translateX(-130vw) scale(0.4) rotateY(-70deg)";
      carOpacity = 0;
      carFilter = "blur(28px)";
      carTransition = "transform 0.5s cubic-bezier(0.4,0,1,1), opacity 0.4s ease, filter 0.5s ease";
      break;
    case "exit-right":
      carTransform = "translateX(130vw) scale(0.4) rotateY(70deg)";
      carOpacity = 0;
      carFilter = "blur(28px)";
      carTransition = "transform 0.5s cubic-bezier(0.4,0,1,1), opacity 0.4s ease, filter 0.5s ease";
      break;
    case "pre-enter-right":
      carTransform = "translateX(80vw) scale(0.7) rotateY(40deg)";
      carOpacity = 0;
      carFilter = "blur(20px)";
      carTransition = "none";
      break;
    case "pre-enter-left":
      carTransform = "translateX(-80vw) scale(0.7) rotateY(-40deg)";
      carOpacity = 0;
      carFilter = "blur(20px)";
      carTransition = "none";
      break;
    case "enter-right":
    case "enter-left":
      carTransform = "translateX(0) scale(1) rotateY(0deg)";
      carOpacity = 1;
      carFilter = "blur(0px)";
      break;
    case "idle":
      carTransform = "translateX(0) scale(1) rotateY(0deg)";
      carOpacity = 1;
      carFilter = "blur(0px)";
      break;
  }

  const isTransitioning = phase !== "idle";

  return (
    <div className="showcase-root">
      {/* Navbar */}
      <nav className="showcase-nav">
        <div className="nav-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <polygon points="16,2 30,9 30,23 16,30 2,23 2,9" stroke="#00E6FF" strokeWidth="1.5" fill="none" />
            <polygon points="16,8 24,12 24,20 16,24 8,20 8,12" fill="#00E6FF" opacity="0.3" />
            <circle cx="16" cy="16" r="3" fill="#00E6FF" />
          </svg>
          <span className="nav-logo-text">VELOCE</span>
        </div>

        <div className="nav-links">
          <a href="#" className="nav-link">Showroom</a>
          <a href="#" className="nav-link">Sourcing</a>
        </div>

        <div className="nav-right">
          <span className="nav-lang">EN<span className="nav-sep">|</span>AR</span>
          <a href="#" className="nav-login">LOGIN</a>
        </div>
      </nav>

      {/* Floor Grid Background */}
      <div className="floor-container">
        <div className="floor-grid" />
        <div
          className="floor-glow"
          style={{
            background: `radial-gradient(ellipse 60% 30% at 50% 100%, ${car.accent}, transparent)`,
            transition: "background 0.8s ease",
          }}
        />
      </div>

      {/* Ambient glow behind active car */}
      <div
        className="car-ambient"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 55%, ${car.accent}, transparent 70%)`,
          transition: "background 0.8s ease",
        }}
      />

      {/* Tagline */}
      <div className="tagline-overlay">
        <span className="tagline-text">YOU CAN'T HIDE<br />WHO YOU ARE</span>
      </div>

      {/* Main Stage */}
      <div className="stage">
        {/* Prev Car */}
        <div className="depth-car depth-car-left" onClick={() => navigate("prev")}>
          <img src={prevCar.image} alt={prevCar.name} className="depth-car-img" />
          <div className="depth-car-label">{prevCar.name.split(" ").slice(-1)[0]}</div>
        </div>

        {/* Center Car */}
        <div className="center-car-wrapper">
          {/* Info left */}
          <div
            className="car-info-left"
            style={{ opacity: isTransitioning ? 0 : 1, transition: "opacity 0.4s ease" }}
          >
            <div className="spec-item">
              <span className="spec-label">ENGINE</span>
              <span className="spec-value">{car.engine}</span>
            </div>
            <div className="spec-divider" />
            <div className="spec-item">
              <span className="spec-label">POWER</span>
              <span className="spec-value spec-highlight" style={{ color: "#00E6FF" }}>
                {car.horsepower}
              </span>
            </div>
          </div>

          {/* Center Car Stage */}
          <div className="center-car-stage">
            <div
              className="center-car-platform"
              style={{
                borderColor: `${car.color}44`,
                boxShadow: `0 0 60px ${car.color}33, 0 0 120px ${car.color}11`,
                color: car.color,
              }}
            />
            <img
              src={car.image}
              alt={car.name}
              className="center-car-img"
              style={{
                transform: carTransform,
                opacity: carOpacity,
                filter: carFilter,
                transition: carTransition,
              }}
            />
          </div>

          {/* Info right */}
          <div
            className="car-info-right"
            style={{ opacity: isTransitioning ? 0 : 1, transition: "opacity 0.4s ease" }}
          >
            <div className="spec-item">
              <span className="spec-label">TOP SPEED</span>
              <span className="spec-value spec-highlight" style={{ color: "#00E6FF" }}>
                {car.topSpeed}
              </span>
            </div>
            <div className="spec-divider" />
            <div className="spec-item">
              <span className="spec-label">0–60 MPH</span>
              <span className="spec-value">{car.acceleration}</span>
            </div>
          </div>
        </div>

        {/* Next Car */}
        <div className="depth-car depth-car-right" onClick={() => navigate("next")}>
          <img src={nextCar.image} alt={nextCar.name} className="depth-car-img" />
          <div className="depth-car-label">{nextCar.name.split(" ").slice(-1)[0]}</div>
        </div>
      </div>

      {/* Car Name */}
      <div
        className="car-name-block"
        style={{ opacity: isTransitioning ? 0 : 1, transition: "opacity 0.35s ease" }}
      >
        <div className="car-make">{car.name.split(" ").slice(0, -1).join(" ")}</div>
        <div className="car-model">{car.name.split(" ").slice(-1)[0]}</div>
        <div className="car-tagline">{car.tagline}</div>
      </div>

      {/* CTAs */}
      <div className="cta-block">
        <button className="btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
          </svg>
          CONFIGURE NOW
        </button>
        <button className="btn-ghost">
          EXPLORE DETAILS
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Nav Arrows */}
      <button className="nav-arrow nav-arrow-left" onClick={() => navigate("prev")} aria-label="Previous">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button className="nav-arrow nav-arrow-right" onClick={() => navigate("next")} aria-label="Next">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Minimap */}
      <div className="minimap">
        {CARS.map((c, i) => (
          <button
            key={c.id}
            className={`minimap-item ${i === activeIdx ? "minimap-active" : ""}`}
            onClick={() => jumpTo(i)}
            style={{
              boxShadow:
                i === activeIdx
                  ? `0 0 12px 3px #00E6FF88, 0 0 24px 6px #00E6FF22`
                  : "none",
              borderColor: i === activeIdx ? "#00E6FF" : "rgba(255,255,255,0.2)",
            }}
          >
            <img src={c.image} alt={c.name} className="minimap-img" />
            {i === activeIdx && <div className="minimap-glow" />}
          </button>
        ))}
      </div>
    </div>
  );
}
