import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { CLARITY_CHOICE_KEY, CLARITY_SETTINGS_EVENT, isClarityProduction, isTrackingRestricted, readClarityChoice, saveClarityChoice, setClarityEnabled, installClarityRouteGuards, isClarityPublicPath } from "@/lib/clarity";
import "./AnalyticsPreferences.css";

export default function AnalyticsPreferences() {
  const [path] = useLocation();
  const eligible = isClarityPublicPath(path);
  const [visible, setVisible] = useState(false);
  const [restricted, setRestricted] = useState(false);
  const [production, setProduction] = useState(false);
  const firstButton = useRef<HTMLButtonElement>(null);
  const focusOnOpen = useRef(false);
  useLayoutEffect(() => { installClarityRouteGuards(); setClarityEnabled(eligible && readClarityChoice() === "allow"); if (!eligible) setVisible(false); }, [path, eligible]);
  useEffect(() => {
    const blocked = isTrackingRestricted();
    const live = isClarityProduction();
    setRestricted(blocked); setProduction(live);

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (eligible && live && !blocked && !readClarityChoice()) timer = setTimeout(() => setVisible(true), 5000);
    const show = () => { clearTimeout(timer); focusOnOpen.current = true; setVisible(true); };
    const sync = (event: StorageEvent) => { if (event.key === CLARITY_CHOICE_KEY) setClarityEnabled(event.newValue === "allow"); };
    window.addEventListener(CLARITY_SETTINGS_EVENT, show);
    window.addEventListener("storage", sync);
    return () => { clearTimeout(timer); window.removeEventListener(CLARITY_SETTINGS_EVENT, show); window.removeEventListener("storage", sync); };
  }, [eligible]);
  useEffect(() => { if (visible && focusOnOpen.current) { firstButton.current?.focus(); focusOnOpen.current = false; } }, [visible]);
  const choose = (choice: "allow" | "deny") => {
    saveClarityChoice(choice); setVisible(false);
    document.querySelector<HTMLButtonElement>("[data-analytics-settings]")?.focus({ preventScroll: true });
  };
  if (!eligible) return null;
  return (
    <>
      <div className="ca-analytics-settings-bar"><button type="button" data-analytics-settings aria-controls="analytics-preferences" onClick={() => window.dispatchEvent(new Event(CLARITY_SETTINGS_EVENT))}>Preferencias de analítica</button></div>
      <aside id="analytics-preferences" className="ed-analytics-banner" data-analytics-panel hidden={!visible} aria-label="Analítica opcional">
        <p className="ed-analytics-heading">¿Nos ayudas a mejorar este sitio?</p>
        <p>Con tu permiso, Microsoft Clarity mide clics, desplazamientos y navegación mediante mapas de calor y grabaciones de sesiones. Los formularios y bloques de diagnóstico están enmascarados. <Link href="/privacidad" onClick={() => setVisible(false)}>Detalles de privacidad</Link>.</p>
        {restricted && <p>Tu navegador solicita no realizar seguimiento; Clarity permanecerá desactivado.</p>}
        <div className="ed-analytics-actions">
          <button type="button" ref={!restricted && production ? firstButton : undefined} disabled={restricted || !production} onClick={() => choose("allow")}>Permitir analítica</button>
          <button type="button" ref={restricted || !production ? firstButton : undefined} onClick={() => choose("deny")}>Continuar sin analítica</button>
        </div>
      </aside>
    </>
  );
}
