import { useEffect, useState } from "react";
import { whatsappLink } from "@/data/site";
import { type BookingRequest, HEARD_FROM, buildMessage, loadHeardFrom, saveHeardFrom, requestCode } from "@/lib/booking";
import { cn } from "@/lib/utils";

// Avisa a todos los selectores de la página cuando cambia la respuesta
const EVENT = "ng-heard-from";

/** "¿Cómo nos conoció?" en un toque. Es opcional y se recuerda en el dispositivo. */
export function HeardFrom({ className, dark = false }: { className?: string; dark?: boolean }) {
  const [value, setValue] = useState(loadHeardFrom);
  useEffect(() => {
    const sync = () => setValue(loadHeardFrom());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  const pick = (v: string) => {
    const next = value === v ? "" : v;
    saveHeardFrom(next);
    setValue(next);
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <div className={className}>
      <p className={cn("mb-2 text-xs font-medium", dark ? "text-white/60" : "text-muted")}>¿Cómo nos conoció? <span className="font-normal">(opcional)</span></p>
      <div className="flex flex-wrap gap-1.5">
        {HEARD_FROM.map((x) => (
          <button
            key={x} type="button" onClick={() => pick(x)} aria-pressed={value === x}
            className={cn(
              "rounded border px-2.5 py-1 text-xs font-medium transition-colors",
              value === x
                ? "border-brand bg-brand text-white"
                : dark ? "border-white/20 text-white/80 hover:border-white" : "border-line bg-surface hover:border-ink"
            )}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Botón que abre WhatsApp directo con la solicitud ya armada. */
export function BookingButton({ request, className, children }: { request: BookingRequest; className?: string; children: React.ReactNode }) {
  const send = () => {
    const msg = buildMessage(request, loadHeardFrom(), requestCode());
    window.open(whatsappLink(msg), "_blank", "noopener");
  };
  return <button type="button" onClick={send} className={className}>{children}</button>;
}
