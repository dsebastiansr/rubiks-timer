// @refresh reset
import { useEffect, useEffectEvent, useRef, useState } from "react"
import generateScramble from "@/lib/scrambler"
import { cn } from "cn";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { CheckIcon, CircleCheckIcon, PlusIcon, XIcon } from "lucide-react";
import { DnfIcon } from "./components/icons/dnf-icon";
import { PlusTwoIcon } from "./components/icons/plus-two-icon";

type Phase = "idle" | "holding" | "ready" | "running" | "stopped" | "finished";
type Penalty = 'none' | '+2' | 'dnf';
type Mode = 'free' | 'ao3' | 'ao5'

type TimeRecord = {
  time: number;
  scramble: string;
  type: Penalty;
};

const colors: Record<Phase, string> = {
  idle: "text-neutral-400",
  holding: "text-red-500",
  ready: "text-green-500",
  running: "text-foreground",
  stopped: "text-foreground",
  finished: "text-neutral-400",
};

const HOLD_MS = 300;

function App() {
  const [time, setTime] = useState(0); // ms
  const [phase, setPhase] = useState<Phase>("idle");
  const [scramble, setScramble] = useState(() => generateScramble());
  const [timesRecord, setTimesRecord] = useState<TimeRecord[]>([]);

  const startTime = useRef(0);
  const rafId = useRef<number | null>(null);
  const holdTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.repeat) return;
    if (e.code === "Space") e.preventDefault(); // evita el scroll

    if (phase === "finished" && e.code === "Space") {
      setScramble(generateScramble());
      setTime(0);
      setPhase("idle");

    } else if (phase === "idle" && e.code === "Space") {
      setPhase("holding");
      holdTimeout.current = setTimeout(() => setPhase("ready"), HOLD_MS);

    } else if (phase === "running" && e.code === 'Space') {
      const result = performance.now() - startTime.current  // tiempo final exacto
      setTime(result);
      setTimesRecord((prev) => [{time: (result / 1000), scramble, type: 'none'}, ...prev]);
      setPhase("stopped");
    }
  })

  const onKeyUp = useEffectEvent((e: KeyboardEvent) => {
    if (phase === "stopped" && e.code === "Space") {
      setPhase("finished");
      return;
    }

    if (e.code !== "Space") return;

    if (phase === "ready") {
      startTime.current = performance.now();
      setTime(0);
      setPhase("running");
    } else if (phase === "holding") {
      if (holdTimeout.current) clearTimeout(holdTimeout.current);
      holdTimeout.current = null;
      setPhase("idle");
    }
  })

  // Efecto A: teclado (se monta una sola vez)
  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      if (holdTimeout.current) clearTimeout(holdTimeout.current);
    };
  }, []);

  // Efecto B: animación mientras corre
  useEffect(() => {
    if (phase !== "running") return undefined;

    function tick() {
      if (phase !== "running") return;
      setTime(performance.now() - startTime.current);
      rafId.current = requestAnimationFrame(tick);
    }
    rafId.current = requestAnimationFrame(tick);

    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, [phase]);


  return (
    <main className="h-svh flex relative mx-auto p-4">
    <aside>
      <Card className="h-full w-100">
        <CardContent>
          <ul className="">
            {
              timesRecord.map((record, index) => (
                <li className="rounded-md transition-all p-1 pl-3 flex items-center justify-between" key={index+1}>
                  <div className="flex gap-4 items-center">
                    <span className="text-muted-foreground font-mono text-xs">{index+1}.</span>
                    <span className="text-lg font-medium">{record.time.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 ">
                    <Button variant='ghost' size='icon'>
                      <PlusTwoIcon className="size-4.5" />
                    </Button>
                    <Button variant='ghost' size='icon'>  
                      <DnfIcon className="size-4.5"/>
                    </Button>
                    <Button variant='ghost' size='icon'>
                      <XIcon className="size-4.5"/>
                    </Button>
                  </div>
                </li>
              ))
            }
          </ul>
        </CardContent>
      </Card>
    </aside>
    <div className="absolute -z-10 inset-0 flex-1 flex flex-col items-center">
      <div className="mx-auto py-6">
        <Card className="w-fit bg-card py-0.5 px-2 rounded-md font-mono text-lg">
          {scramble}
        </Card>
      </div>

      <h1
        className={cn('absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 leading-0 tabular-nums font-mono text-9xl', colors[phase])}
      >
        {(time / 1000).toFixed(2)}
      </h1>
    </div>
    </main>
  )
}

export default App