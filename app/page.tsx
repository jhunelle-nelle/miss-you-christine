"use client";

import { useEffect, useRef, useState } from "react";

type Spark = {
  id: number;
  dx: number;
  dy: number;
  rotate: number;
  scale: number;
  symbol: string;
  duration: number;
};

export default function Home() {
  const [showTree, setShowTree] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const timersRef = useRef<number[]>([]);

  const addTimer = (callback: () => void, delay: number) => {
    const id = window.setTimeout(callback, delay);
    timersRef.current.push(id);
  };

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const launchSparkles = () => {
    const symbols = ["✨", "💜", "♡"];
    const burst: Spark[] = Array.from({ length: 18 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 18;
      const distance = 80 + Math.random() * 110;

      return {
        id: Date.now() + i,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        rotate: Math.random() * 360 - 180,
        scale: 0.8 + Math.random() * 0.7,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        duration: 1.5 + Math.random() * 0.7,
      };
    });

    setSparks(burst);
    addTimer(() => setSparks([]), 2400);
  };

  const replay = () => {
    clearTimers();
    setShowTree(false);
    setShowMessage(false);
    setSparks([]);

    addTimer(() => setShowTree(true), 150);
    addTimer(() => {
      setShowMessage(true);
      launchSparkles();
    }, 1500);
  };

  useEffect(() => {
    addTimer(() => setShowTree(true), 400);
    addTimer(() => {
      setShowMessage(true);
      launchSparkles();
    }, 1700);

    return () => clearTimers();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#2a044a] via-[#4b1384] to-[#2d0a5d]">
      <style jsx global>{`
        @keyframes floatGlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes growUp {
          0% {
            opacity: 0;
            transform: scaleY(0);
          }
          100% {
            opacity: 1;
            transform: scaleY(1);
          }
        }

        @keyframes fadeScale {
          0% {
            opacity: 0;
            transform: scale(0.7);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.5);
          }
          70% {
            opacity: 1;
            transform: scale(1.08);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes riseCard {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shoot {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(0.45) rotate(0deg);
          }
          100% {
            opacity: 0;
            transform: translate(var(--dx), var(--dy)) scale(var(--scale))
              rotate(var(--rotate));
          }
        }

        @keyframes pulseHeart {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.06);
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.7;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }
      `}</style>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(196,120,255,0.22),transparent_35%),radial-gradient(circle_at_bottom,rgba(122,60,255,0.15),transparent_35%)]" />
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px),linear-gradient(-45deg,#ffffff_1px,transparent_1px)] bg-[size:26px_26px]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              I miss you Christine
            </h1>
            <p className="mt-3 text-sm text-violet-100/85 md:text-base">
              Click the heart for a clean neon animation ✨
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[34px] border border-white/15 bg-white/8 shadow-[0_0_60px_rgba(180,90,255,0.24)] backdrop-blur-xl">
            <div className="relative h-[560px]">
              <div
                className="absolute left-1/2 top-12 h-44 w-44 -translate-x-1/2 rounded-full bg-fuchsia-300/20 blur-3xl"
                style={{ animation: "floatGlow 5s ease-in-out infinite" }}
              />

              <div className="absolute inset-x-0 bottom-14 h-[2px] bg-violet-300/35" />

              {/* trunk */}
              <div
                className={`absolute bottom-14 left-1/2 h-[190px] w-[22px] -translate-x-1/2 rounded-t-full bg-gradient-to-t from-violet-500 via-fuchsia-400 to-violet-200 shadow-[0_0_28px_rgba(196,120,255,0.55)] origin-bottom ${showTree ? "" : "scale-y-0"
                  }`}
                style={{ animation: showTree ? "growUp 0.8s ease-out forwards" : "none" }}
              />

              {/* left lower branch */}
              <div
                className={`absolute bottom-[185px] left-1/2 h-[105px] w-[8px] origin-bottom rounded-full bg-gradient-to-t from-violet-400 to-violet-200 shadow-[0_0_18px_rgba(196,120,255,0.42)] ${showTree ? "" : "scale-y-0"
                  }`}
                style={{
                  transform: "translateX(-48px) rotate(-45deg)",
                  animation: showTree ? "growUp 0.9s ease-out forwards" : "none",
                }}
              />

              {/* right lower branch */}
              <div
                className={`absolute bottom-[185px] left-1/2 h-[105px] w-[8px] origin-bottom rounded-full bg-gradient-to-t from-violet-400 to-violet-200 shadow-[0_0_18px_rgba(196,120,255,0.42)] ${showTree ? "" : "scale-y-0"
                  }`}
                style={{
                  transform: "translateX(40px) rotate(45deg)",
                  animation: showTree ? "growUp 0.9s ease-out forwards" : "none",
                }}
              />

              {/* upper left branch */}
              <div
                className={`absolute bottom-[250px] left-1/2 h-[82px] w-[7px] origin-bottom rounded-full bg-gradient-to-t from-fuchsia-400 to-violet-200 shadow-[0_0_16px_rgba(196,120,255,0.38)] ${showTree ? "" : "scale-y-0"
                  }`}
                style={{
                  transform: "translateX(-20px) rotate(-22deg)",
                  animation: showTree ? "growUp 1s ease-out forwards" : "none",
                }}
              />

              {/* upper right branch */}
              <div
                className={`absolute bottom-[250px] left-1/2 h-[82px] w-[7px] origin-bottom rounded-full bg-gradient-to-t from-fuchsia-400 to-violet-200 shadow-[0_0_16px_rgba(196,120,255,0.38)] ${showTree ? "" : "scale-y-0"
                  }`}
                style={{
                  transform: "translateX(13px) rotate(22deg)",
                  animation: showTree ? "growUp 1s ease-out forwards" : "none",
                }}
              />

              {/* flower heads on branch tips */}
              {showTree && (
                <>
                  <span
                    className="absolute left-[calc(50%-92px)] bottom-[285px] text-3xl md:text-4xl"
                    style={{ animation: "fadeScale 0.9s ease-out forwards" }}
                  >
                    💜
                  </span>
                  <span
                    className="absolute left-[calc(50%+58px)] bottom-[285px] text-3xl md:text-4xl"
                    style={{ animation: "fadeScale 1s ease-out forwards" }}
                  >
                    💜
                  </span>
                  <span
                    className="absolute left-[calc(50%-48px)] bottom-[355px] text-3xl md:text-4xl"
                    style={{ animation: "fadeScale 1.1s ease-out forwards" }}
                  >
                    💜
                  </span>
                  <span
                    className="absolute left-[calc(50%+18px)] bottom-[355px] text-3xl md:text-4xl"
                    style={{ animation: "fadeScale 1.2s ease-out forwards" }}
                  >
                    💜
                  </span>
                  <span
                    className="absolute left-[calc(50%-12px)] bottom-[380px] text-4xl md:text-5xl"
                    style={{ animation: "fadeScale 1.25s ease-out forwards" }}
                  >
                    💜
                  </span>

                  <span
                    className="absolute left-[calc(50%-2px)] bottom-[390px] text-2xl text-yellow-200"
                    style={{ animation: "twinkle 1.7s ease-in-out infinite" }}
                  >
                    ✨
                  </span>
                </>
              )}

              {/* center heart button */}
              <div className="absolute left-1/2 top-[42%] z-20 -translate-x-1/2 -translate-y-1/2">
                <button
                  onClick={replay}
                  className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-[0_0_30px_rgba(220,140,255,0.35)] backdrop-blur-md transition duration-300 hover:scale-105 active:scale-95"
                  style={{ animation: "pulseHeart 2.2s ease-in-out infinite" }}
                >
                  <span className="absolute inset-0 rounded-full bg-fuchsia-300/15 blur-xl" />
                  <span
                    className="relative z-10 text-5xl text-white drop-shadow-[0_0_14px_rgba(220,140,255,0.7)]"
                    style={{ animation: "popIn 0.8s ease-out" }}
                  >
                    ♡
                  </span>
                </button>
              </div>

              {sparks.map((spark) => (
                <span
                  key={spark.id}
                  className="pointer-events-none absolute left-1/2 top-[42%] z-30 text-2xl"
                  style={
                    {
                      "--dx": `${spark.dx}px`,
                      "--dy": `${spark.dy}px`,
                      "--rotate": `${spark.rotate}deg`,
                      "--scale": spark.scale,
                      animation: `shoot ${spark.duration}s ease-out forwards`,
                    } as React.CSSProperties
                  }
                >
                  {spark.symbol}
                </span>
              ))}

              {showMessage && (
                <div
                  className="absolute inset-x-6 bottom-8 rounded-[28px] border border-white/10 bg-black/20 px-6 py-5 text-center shadow-[0_0_24px_rgba(0,0,0,0.15)] backdrop-blur-md"
                  style={{ animation: "riseCard 0.8s ease-out forwards" }}
                >
                  <h2 className="text-3xl font-bold text-white md:text-5xl">
                    I miss you Christine <span className="text-violet-200">♡</span>
                  </h2>
                  <p className="mt-2 text-sm text-violet-100/85 md:text-lg">
                    A simple neon tree with glowing branches and flowers.
                  </p>
                </div>
              )}
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-violet-100/70">
            Tap the heart again to replay
          </p>
        </div>
      </div>
    </main>
  );
}