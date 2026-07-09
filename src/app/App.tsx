import { useState } from "react";
import {
  ChevronLeft, ChevronRight, MapPin, Clock, Calendar, Battery,
  Wind, CheckCircle, Search, Droplets, Sprout, Package, Home,
  List, User, MessageSquare, Bell, Star, Phone,
  CreditCard, Wallet, ArrowRight, Thermometer, Layers, Navigation,
  Pause, Zap, TrendingUp, Check,
} from "lucide-react";

// ── TYPES ─────────────────────────────────────────────────────────────────────
type ServiceType = "irrigation" | "fumigation" | "search" | "cargo";
type AuthMode = "login" | "register";
type UserRole = "farmer" | "pilot";
type Screen =
  | "onboarding" | "auth" | "home" | "service" | "quote"
  | "payment" | "tracking" | "history" | "report" | "messages" | "profile";

// ── CONSTANTS ─────────────────────────────────────────────────────────────────
const SERVICE_META: Record<ServiceType, { label: string; icon: React.ReactNode }> = {
  irrigation: { label: "Riego de Plantas",        icon: <Droplets size={20} /> },
  fumigation:  { label: "Fumigación / Pesticidas", icon: <Sprout size={20} />  },
  search:      { label: "Búsqueda de Animales",   icon: <Search size={20} />  },
  cargo:       { label: "Transporte de Cosechas", icon: <Package size={20} /> },
};

const ONBOARDING_SLIDES = [
  { title: "Servicio A",  desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore." },
  { title: "Servicio B",  desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo." },
  { title: "Servicio C",  desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
];

// ── ATOMS ─────────────────────────────────────────────────────────────────────

/** Caja wireframe con X diagonal — reemplaza toda imagen o mapa */
function WBox({ h, label, className = "" }: { h: number; label?: string; className?: string }) {
  return (
    <div className={`relative border border-[#AAAAAA] bg-[#DEDEDE] overflow-hidden ${className}`} style={{ height: h }}>
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#AAAAAA" strokeWidth="1.2" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="#AAAAAA" strokeWidth="1.2" />
      </svg>
      {label && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[10px] text-[#777777] bg-[#DEDEDE]/80 px-2 py-0.5 text-center leading-tight">{label}</span>
        </div>
      )}
    </div>
  );
}

/** Caja cuadrada con X para íconos de servicio */
function IconBox({ size = 40 }: { size?: number }) {
  return (
    <div className="relative border border-[#AAAAAA] bg-[#DEDEDE] flex-shrink-0" style={{ width: size, height: size }}>
      <svg className="absolute inset-0 w-full h-full"><line x1="0" y1="0" x2="100%" y2="100%" stroke="#AAAAAA" strokeWidth="1" /><line x1="100%" y1="0" x2="0" y2="100%" stroke="#AAAAAA" strokeWidth="1" /></svg>
    </div>
  );
}

function StatusBar({ light = false }: { light?: boolean }) {
  const c = light ? "text-white/60" : "text-[#777777]";
  const b = light ? "bg-white" : "bg-[#111111]";
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1 flex-shrink-0">
      <span className={`font-mono text-[11px] ${c}`}>9:41</span>
      <div className="flex items-center gap-1.5">
        <div className="flex gap-0.5 items-end h-3">
          {[2,3,4,5].map((h, i) => <div key={i} className={`w-1 ${b} rounded-sm`} style={{ height: h * 2.4 }} />)}
        </div>
        <div className={`w-4 h-2.5 border ${light?"border-white/60":"border-[#111111]"} rounded-[2px] relative`}>
          <div className={`absolute inset-[1.5px] right-1 ${b} rounded-[1px]`} />
          <div className={`absolute right-[-3px] top-[3px] w-[2px] h-[4px] ${b} rounded-r-[1px]`} />
        </div>
      </div>
    </div>
  );
}

function BottomNav({ active, onNav }: { active: Screen; onNav: (s: Screen) => void }) {
  const tabs: { id: Screen; icon: React.ReactNode; label: string }[] = [
    { id: "home",     icon: <Home size={19} />,          label: "Inicio"     },
    { id: "history",  icon: <List size={19} />,          label: "Servicios"  },
    { id: "tracking", icon: <Navigation size={19} />,    label: "Seguimiento"},
    { id: "messages", icon: <MessageSquare size={19} />, label: "Mensajes"   },
    { id: "profile",  icon: <User size={19} />,          label: "Perfil"     },
  ];
  return (
    <div className="border-t border-[#CCCCCC] bg-white flex items-center justify-around px-1 py-1.5 flex-shrink-0">
      {tabs.map((t) => (
        <button key={t.id} onClick={() => onNav(t.id)}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 transition-colors ${active===t.id?"text-[#111111]":"text-[#AAAAAA]"}`}>
          {t.icon}
          <span className="font-mono text-[8px] uppercase tracking-wide">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[9px] uppercase tracking-widest text-[#AAAAAA] mb-2">{children}</p>;
}

function InputRow({ label, value, placeholder }: { label: string; value?: string; placeholder?: string }) {
  return (
    <div className="border border-[#CCCCCC] bg-white flex flex-col px-3 py-2">
      <span className="font-mono text-[9px] text-[#AAAAAA] uppercase tracking-wider mb-0.5">{label}</span>
      <span className={`font-mono text-[12px] ${value?"text-[#111111]":"text-[#BBBBBB]"}`}>
        {value || placeholder || "—"}
      </span>
    </div>
  );
}

function Tag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-wider ${dark?"bg-[#111111] text-white":"border border-[#CCCCCC] text-[#777777]"}`}>
      {children}
    </span>
  );
}

// ── SCREEN: ONBOARDING ────────────────────────────────────────────────────────
function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const [slide, setSlide] = useState(0);
  const s = ONBOARDING_SLIDES[slide];
  return (
    <div className="flex flex-col h-full bg-[#111111] text-white">
      <StatusBar light />
      <div className="flex-1 flex flex-col items-center justify-center px-7 gap-6">
        {/* Card with X box */}
        <div className="w-full border border-white/20 bg-white/5 p-5 flex flex-col items-center gap-4">
          <WBox h={100} label="Imagen ilustrativa" className="w-full" />
          <div className="text-center">
            <h2 className="font-semibold text-base mb-1">{s.title}</h2>
            <p className="font-mono text-[11px] text-white/50 leading-relaxed">{s.desc}</p>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2">
          {ONBOARDING_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)}
              className={`h-1.5 rounded-full transition-all ${i===slide?"w-6 bg-white":"w-2 bg-white/30"}`} />
          ))}
        </div>

        <div className="flex items-center gap-3 w-full">
          {slide > 0 && (
            <button onClick={() => setSlide(slide-1)}
              className="flex-1 border border-white/30 py-2.5 font-mono text-[11px] uppercase tracking-wider hover:bg-white/10">
              ← Anterior
            </button>
          )}
          <button onClick={() => slide<2 ? setSlide(slide+1) : onDone()}
            className="flex-1 bg-white text-[#111111] py-2.5 font-mono text-[11px] uppercase tracking-wider hover:opacity-90">
            {slide<2 ? "Siguiente →" : "Comenzar →"}
          </button>
        </div>
      </div>

      <div className="px-6 pb-8 text-center">
        <button onClick={onDone} className="font-mono text-[10px] text-white/30 underline">
          Omitir introducción
        </button>
      </div>
    </div>
  );
}

// ── SCREEN: AUTH ──────────────────────────────────────────────────────────────
function AuthScreen({ onDone }: { onDone: () => void }) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [role, setRole] = useState<UserRole>("farmer");

  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-5 pt-4 pb-2">
        {/* Logo placeholder */}
        <div className="flex items-center gap-2 mb-5">
          <WBox h={28} label="" className="w-8" />
          <span className="font-mono text-sm font-medium tracking-widest uppercase">Technodactylus</span>
        </div>

        {/* Tab toggle */}
        <div className="flex border border-[#CCCCCC] mb-5">
          {(["login","register"] as AuthMode[]).map((m) => (
            <button key={m} onClick={() => setMode(m)}
              className={`flex-1 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${mode===m?"bg-[#111111] text-white":"text-[#AAAAAA]"}`}>
              {m==="login"?"Iniciar Sesión":"Registrarse"}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 mb-4">
          {mode==="register" && <InputRow label="Nombre completo" placeholder="Nombre Apellido" />}
          <InputRow label="Correo electrónico" placeholder="correo@ejemplo.hn" />
          <InputRow label="Contraseña" placeholder="••••••••" />
          {mode==="register" && <InputRow label="Confirmar contraseña" placeholder="••••••••" />}
        </div>

        {mode==="register" && (
          <div className="mb-5">
            <SectionLabel>Tipo de perfil</SectionLabel>
            <div className="flex gap-2">
              {([
                { id:"farmer", label:"Agricultor / Cliente",  sub:"Necesito servicios de dron" },
                { id:"pilot",  label:"Piloto de Drones",      sub:"Ofrezco servicios de vuelo" },
              ] as { id:UserRole; label:string; sub:string }[]).map((r) => (
                <button key={r.id} onClick={() => setRole(r.id)}
                  className={`flex-1 border p-3 flex flex-col items-center gap-2 text-center transition-colors ${role===r.id?"border-[#111111] bg-[#E5E5E5]":"border-[#CCCCCC] bg-white"}`}>
                  <IconBox size={28} />
                  <span className={`font-semibold text-[11px] leading-tight ${role===r.id?"text-[#111111]":"text-[#AAAAAA]"}`}>{r.label}</span>
                  <span className="font-mono text-[9px] text-[#AAAAAA] leading-tight">{r.sub}</span>
                </button>
              ))}
            </div>
            <p className="font-mono text-[9px] text-[#AAAAAA] mt-2 text-center">
              Este prototipo sigue el flujo del perfil Agricultor
            </p>
          </div>
        )}

        <button onClick={onDone}
          className="w-full bg-[#111111] text-white py-3 font-mono text-[11px] tracking-widest uppercase mb-3 hover:opacity-80">
          {mode==="login"?"Ingresar →":"Crear Cuenta →"}
        </button>

        {mode==="login" && (
          <p className="font-mono text-[10px] text-center text-[#AAAAAA]">
            <span className="underline cursor-pointer">¿Olvidaste tu contraseña?</span>
          </p>
        )}
      </div>
    </div>
  );
}

// ── SCREEN: HOME ──────────────────────────────────────────────────────────────
function HomeScreen({ onService, onNav }: { onService:(s:ServiceType)=>void; onNav:(s:Screen)=>void }) {
  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-4 pt-2 pb-1 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-[#AAAAAA]">Bienvenido</p>
          <h2 className="text-base font-semibold text-[#111111] leading-tight">Usuario</h2>
        </div>
        <button className="relative w-8 h-8 border border-[#CCCCCC] bg-white flex items-center justify-center">
          <Bell size={16} className="text-[#777777]" />
          <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#333333]" />
        </button>
      </div>

      {/* Active service */}
      <div className="mx-4 my-2 border border-[#999999] bg-[#E5E5E5] p-3 flex-shrink-0">
        <div className="flex items-center justify-between mb-1">
          <p className="font-mono text-[9px] uppercase tracking-widest text-[#555555]">Servicio Activo</p>
          <Tag dark>En Vuelo</Tag>
        </div>
        <p className="font-semibold text-sm text-[#111111]">Etiqueta de servicio activo</p>
        <p className="font-mono text-[10px] text-[#777777] mt-0.5">Lorem ipsum dolor sit amet consectetur.</p>
        <div className="flex gap-3 mt-1">
          <span className="font-mono text-[10px] text-[#777777] flex items-center gap-1"><Clock size={9}/> 48 min restantes</span>
          <span className="font-mono text-[10px] text-[#777777] flex items-center gap-1"><Battery size={9}/> 72%</span>
        </div>
        <div className="mt-2 h-1.5 bg-[#CCCCCC]">
          <div className="h-full bg-[#333333]" style={{ width:"62%" }} />
        </div>
        <button onClick={() => onNav("tracking")}
          className="mt-2 w-full border border-[#999999] text-[#333333] font-mono text-[10px] py-1.5 uppercase tracking-wider hover:bg-[#CCCCCC]">
          Ver seguimiento →
        </button>
      </div>

      {/* Service modules */}
      <div className="px-4 mb-3 flex-shrink-0">
        <SectionLabel>Seleccionar Servicio</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          {(Object.entries(SERVICE_META) as [ServiceType, typeof SERVICE_META[ServiceType]][]).map(([key, m]) => (
            <button key={key} onClick={() => onService(key)}
              className="border border-[#CCCCCC] bg-white p-3 text-left flex flex-col gap-2 hover:bg-[#E5E5E5] transition-colors">
              <IconBox size={36} />
              <div>
                <p className="font-semibold text-[12px] text-[#111111] leading-tight">{m.label}</p>
                <p className="font-mono text-[8px] text-[#AAAAAA] mt-0.5">Configurar →</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 mb-4 border border-[#CCCCCC] bg-white p-3 flex-shrink-0">
        <SectionLabel>Resumen del Período</SectionLabel>
        <div className="grid grid-cols-3 divide-x divide-[#EEEEEE]">
          {[
            { v:"12", l:"Misiones"  },
            { v:"847",l:"Hectáreas" },
            { v:"L. 18.4k",l:"Gasto total" },
          ].map((s) => (
            <div key={s.l} className="flex flex-col items-center py-1">
              <span className="font-mono text-base font-medium text-[#111111] leading-none">{s.v}</span>
              <span className="font-mono text-[8px] text-[#AAAAAA] mt-0.5">{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── SCREEN: SERVICE FLOW ──────────────────────────────────────────────────────
function ServiceScreen({ type, onDone, onBack }: { type:ServiceType; onDone:()=>void; onBack:()=>void }) {
  const [step, setStep] = useState(0);
  const [drone, setDrone] = useState<string|null>(null);
  const meta = SERVICE_META[type];
  const isCargo = type==="cargo";

  const drones = isCargo
    ? [{ name:"Dron Carga A", cap:"50 kg/vuelo",   battery:"2h 40m", rate:"L. 420/día" },
       { name:"Dron Carga B", cap:"70 kg/vuelo",   battery:"3h 00m", rate:"L. 480/día" },
       { name:"Dron Carga C", cap:"45 kg/vuelo",   battery:"2h 50m", rate:"L. 390/día" }]
    : type==="search"
    ? [{ name:"Dron Búsqueda A", cap:"Cámara térmica", battery:"6h 20m", rate:"L. 280/día" },
       { name:"Dron Búsqueda B", cap:"Térmica alta res", battery:"5h 10m", rate:"L. 240/día" }]
    : [{ name:"Dron Riego A", cap:"20 L/carga", battery:"3h 30m", rate:"L. 320/día" },
       { name:"Dron Riego B", cap:"22 L/carga", battery:"4h 00m", rate:"L. 290/día" },
       { name:"Dron Riego C", cap:"15 L/carga", battery:"4h 15m", rate:"L. 265/día" }];

  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      {/* Header */}
      <div className="px-4 pt-1 pb-3 border-b border-[#CCCCCC] flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <button onClick={onBack} className="w-7 h-7 border border-[#CCCCCC] bg-white flex items-center justify-center">
            <ChevronLeft size={14} className="text-[#777777]" />
          </button>
          <div className="flex items-center gap-1.5 text-[#333333]">
            {meta.icon}
            <h2 className="text-sm font-semibold text-[#111111]">{meta.label}</h2>
          </div>
        </div>
        {/* Steps */}
        <div className="flex gap-1 items-center">
          {["Área","Detalles","Dron"].map((l, i) => (
            <div key={l} className="flex items-center gap-1">
              <div className={`font-mono text-[9px] px-1.5 py-0.5 flex items-center justify-center ${i===step?"bg-[#111111] text-white":i<step?"bg-[#777777] text-white":"border border-[#CCCCCC] text-[#AAAAAA]"}`}>
                {i<step ? <Check size={8}/> : `${i+1}`}
              </div>
              <span className={`font-mono text-[9px] ${i===step?"text-[#111111]":"text-[#AAAAAA]"}`}>{l}</span>
              {i<2 && <div className="w-4 h-px bg-[#CCCCCC]"/>}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        {/* STEP 0: Map */}
        {step===0 && (
          <div className="flex flex-col gap-3">
            <SectionLabel>{isCargo?"Paso 1 — Puntos de Origen y Destino":"Paso 1 — Delimitar Área de Trabajo"}</SectionLabel>
            <WBox h={160} label="Mapa interactivo" className="w-full" />
            {!isCargo && (
              <div className="grid grid-cols-2 gap-2">
                <div className="border border-[#CCCCCC] bg-white p-2">
                  <p className="font-mono text-[9px] text-[#AAAAAA]">Área delimitada</p>
                  <p className="font-mono text-sm font-medium text-[#111111] mt-0.5">4.8 ha</p>
                </div>
                <div className="border border-[#CCCCCC] bg-white p-2">
                  <p className="font-mono text-[9px] text-[#AAAAAA]">Perímetro</p>
                  <p className="font-mono text-sm font-medium text-[#111111] mt-0.5">1,240 m</p>
                </div>
              </div>
            )}
            {isCargo && (
              <div className="flex flex-col gap-2">
                <InputRow label="Punto A — Origen" placeholder="Zona de recolección" />
                <InputRow label="Punto B — Destino" placeholder="Bodega / camión" />
                <div className="border border-[#CCCCCC] bg-white p-2">
                  <p className="font-mono text-[9px] text-[#AAAAAA]">Distancia de ruta</p>
                  <p className="font-mono text-sm font-medium text-[#111111] mt-0.5">620 m lineales</p>
                </div>
              </div>
            )}
            <div className="border border-dashed border-[#BBBBBB] bg-white p-2">
              <p className="font-mono text-[9px] text-[#AAAAAA] leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Toca el mapa para delimitar el área.
              </p>
            </div>
          </div>
        )}

        {/* STEP 1: Details */}
        {step===1 && (
          <div className="flex flex-col gap-3">
            <SectionLabel>Paso 2 — Detalles del Servicio</SectionLabel>

            {(type==="irrigation"||type==="fumigation") && (
              <>
                <InputRow label="Tipo de cultivo" placeholder="Etiqueta de cultivo" />
                <InputRow label={type==="irrigation"?"Líquido a aplicar":"Producto a aplicar"} placeholder="Especificar producto" />
                <InputRow label="Dosis requerida" placeholder="Cantidad por hectárea" />
                <div className="flex gap-2">
                  <div className="flex-1 border border-[#CCCCCC] bg-white p-2">
                    <p className="font-mono text-[9px] text-[#AAAAAA]">Total estimado</p>
                    <p className="font-mono text-sm font-medium text-[#111111] mt-0.5">384 L</p>
                  </div>
                  <div className="flex-1 border border-[#CCCCCC] bg-white p-2">
                    <p className="font-mono text-[9px] text-[#AAAAAA]">Duración est.</p>
                    <p className="font-mono text-sm font-medium text-[#111111] mt-0.5">1h 40m</p>
                  </div>
                </div>
              </>
            )}

            {type==="search" && (
              <>
                <div>
                  <SectionLabel>Tipo de animal</SectionLabel>
                  <div className="flex gap-2">
                    {["Ganado bovino","Mascota","Ovinos"].map((a) => (
                      <button key={a} className="flex-1 border border-[#CCCCCC] bg-white py-2 font-mono text-[9px] text-[#AAAAAA] hover:bg-[#E5E5E5] text-center leading-tight px-1">
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="border border-[#CCCCCC] bg-white p-3 flex items-start gap-2">
                  <div className="w-8 h-8 border border-[#CCCCCC] flex-shrink-0 flex items-center justify-center mt-0.5">
                    <Thermometer size={14} className="text-[#777777]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[12px] text-[#111111]">Cámara Térmica</p>
                    <p className="font-mono text-[10px] text-[#777777] mt-0.5 leading-relaxed">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Detecta firmas térmicas.
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="w-8 h-4 bg-[#CCCCCC] rounded-full relative flex-shrink-0">
                        <div className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-[#333333]" />
                      </div>
                      <span className="font-mono text-[9px] text-[#555555]">Activada</span>
                    </div>
                  </div>
                </div>
                <InputRow label="Última ubicación conocida" placeholder="Describir zona" />
              </>
            )}

            {type==="cargo" && (
              <>
                <div>
                  <SectionLabel>Peso estimado por caja</SectionLabel>
                  <div className="flex gap-2">
                    {["10 kg","15 kg","20 kg","25 kg"].map((w) => (
                      <button key={w} className="flex-1 border border-[#CCCCCC] bg-white py-2 font-mono text-[10px] text-[#777777] hover:bg-[#E5E5E5]">
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
                <InputRow label="Cantidad de cajas" placeholder="Número de cajas" />
                <InputRow label="Tipo de cosecha" placeholder="Etiqueta de producto" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-[#CCCCCC] bg-white p-2">
                    <p className="font-mono text-[9px] text-[#AAAAAA]">Carga total</p>
                    <p className="font-mono text-sm font-medium text-[#111111] mt-0.5">360 kg</p>
                  </div>
                  <div className="border border-[#CCCCCC] bg-white p-2">
                    <p className="font-mono text-[9px] text-[#AAAAAA]">Viajes est.</p>
                    <p className="font-mono text-sm font-medium text-[#111111] mt-0.5">7–8 viajes</p>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* STEP 2: Drone */}
        {step===2 && (
          <div className="flex flex-col gap-2">
            <SectionLabel>Paso 3 — Seleccionar Dron</SectionLabel>
            {drones.map((d) => (
              <button key={d.name} onClick={() => setDrone(d.name)}
                className={`border p-3 text-left flex gap-3 transition-colors ${drone===d.name?"border-[#333333] bg-[#E5E5E5]":"border-[#CCCCCC] bg-white hover:bg-[#F5F5F5]"}`}>
                <WBox h={56} label="" className="w-14 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="font-semibold text-[12px] text-[#111111]">{d.name}</p>
                    <span className="font-mono text-[9px] text-[#777777]">★ 4.7</span>
                  </div>
                  <p className="font-mono text-[10px] text-[#777777]">{d.cap}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-mono text-[9px] text-[#AAAAAA] flex items-center gap-0.5"><Battery size={8}/>{d.battery}</span>
                    <span className="font-mono text-[11px] font-medium text-[#333333]">{d.rate}</span>
                  </div>
                </div>
                {drone===d.name && <Check size={14} className="text-[#111111] flex-shrink-0 mt-1"/>}
              </button>
            ))}

            {drone && (
              <div className="border border-dashed border-[#999999] bg-white p-3 mt-1">
                <p className="font-mono text-[9px] text-[#777777] uppercase tracking-wider mb-1">Resumen de selección</p>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] text-[#AAAAAA]">Servicio: <span className="text-[#111111]">{meta.label}</span></span>
                  <span className="font-mono text-[10px] text-[#AAAAAA]">Área: <span className="text-[#111111]">{isCargo?"620 m · 24 cajas":"4.8 ha"}</span></span>
                  <span className="font-mono text-[10px] text-[#AAAAAA]">Dron: <span className="text-[#111111]">{drone}</span></span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[#CCCCCC] bg-white flex gap-2 flex-shrink-0">
        {step>0 && (
          <button onClick={() => setStep(step-1)}
            className="border border-[#CCCCCC] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider hover:bg-[#E5E5E5]">
            ← Atrás
          </button>
        )}
        <button
          onClick={() => step<2?setStep(step+1):onDone()}
          disabled={step===2&&!drone}
          className={`flex-1 py-2.5 font-mono text-[11px] uppercase tracking-wider transition-opacity ${step===2&&!drone?"bg-[#DEDEDE] text-[#AAAAAA] cursor-not-allowed":"bg-[#111111] text-white hover:opacity-80"}`}>
          {step<2?"Continuar →":"Ver Cotización →"}
        </button>
      </div>
    </div>
  );
}

// ── SCREEN: QUOTE ─────────────────────────────────────────────────────────────
function QuoteScreen({ type, onConfirm, onBack }: { type:ServiceType; onConfirm:()=>void; onBack:()=>void }) {
  const meta = SERVICE_META[type];
  const isCargo = type==="cargo";

  const lineItems = isCargo
    ? [{ label:"Tarifa por viaje (×7)", value:"L. 280" },
       { label:"Tiempo de vuelo",       value:"L. 180" },
       { label:"Seguro de carga",       value:"L. 90"  }]
    : type==="search"
    ? [{ label:"Tarifa base",           value:"L. 240" },
       { label:"Área de búsqueda",      value:"L. 96"  },
       { label:"Tiempo estimado",       value:"L. 60"  }]
    : [{ label:"Tarifa por hectárea",   value:"L. 192" },
       { label:"Producto aplicado",     value:"L. 48"  },
       { label:"Operación del piloto",  value:"L. 80"  }];

  const total = lineItems.reduce((a,l) => a+parseInt(l.value.replace("L. ","")), 0);

  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-4 pt-1 pb-3 border-b border-[#CCCCCC] flex-shrink-0">
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="w-7 h-7 border border-[#CCCCCC] bg-white flex items-center justify-center">
            <ChevronLeft size={14} className="text-[#777777]"/>
          </button>
          <h2 className="text-base font-semibold text-[#111111]">Cotización</h2>
        </div>
      </div>

      <div className="px-4 py-3 flex flex-col gap-3 flex-1">
        <div>
          <SectionLabel>Resumen del Pedido</SectionLabel>
          <div className="border border-[#CCCCCC] bg-white divide-y divide-[#EEEEEE]">
            {[
              { l:"Servicio",        v:meta.label },
              { l:isCargo?"Carga":"Área", v:isCargo?"24 cajas · 360 kg":"4.8 ha · Parcela Norte" },
              { l:"Dron asignado",   v:"Etiqueta del dron" },
              { l:"Tiempo estimado", v:isCargo?"1h 15m":type==="search"?"45 min":"1h 40m" },
              { l:"Fecha programada",v:"DD/MM/AAAA · HH:MM" },
            ].map((r) => (
              <div key={r.l} className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-[#AAAAAA]">{r.l}</span>
                <span className="font-mono text-[11px] font-medium text-[#111111]">{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Desglose de Costos</SectionLabel>
          <div className="border border-[#CCCCCC] bg-white divide-y divide-[#EEEEEE]">
            {lineItems.map((l) => (
              <div key={l.label} className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-[#AAAAAA]">{l.label}</span>
                <span className="font-mono text-[11px] text-[#111111]">{l.value}</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-3 py-2.5 bg-[#E5E5E5]">
              <span className="font-mono text-[11px] font-medium text-[#111111]">Total</span>
              <span className="font-mono text-base font-medium text-[#111111]">L. {total}</span>
            </div>
          </div>
        </div>

        <div>
          <SectionLabel>Programar Fecha y Hora</SectionLabel>
          <div className="flex gap-2">
            <button className="flex-1 border border-[#CCCCCC] bg-white p-2.5 flex items-center gap-2">
              <Calendar size={13} className="text-[#AAAAAA]"/>
              <span className="font-mono text-[11px] text-[#777777]">DD/MM/AAAA</span>
            </button>
            <button className="flex-1 border border-[#CCCCCC] bg-white p-2.5 flex items-center gap-2">
              <Clock size={13} className="text-[#AAAAAA]"/>
              <span className="font-mono text-[11px] text-[#777777]">HH:MM AM</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 border-t border-[#CCCCCC] bg-white flex-shrink-0">
        <button onClick={onConfirm}
          className="w-full bg-[#111111] text-white py-3 font-mono text-[11px] tracking-widest uppercase hover:opacity-80">
          Seleccionar Método de Pago →
        </button>
      </div>
    </div>
  );
}

// ── SCREEN: PAYMENT ───────────────────────────────────────────────────────────
function PaymentScreen({ onConfirm, onBack }: { onConfirm:()=>void; onBack:()=>void }) {
  const [method, setMethod] = useState<"card"|"transfer"|"wallet">("card");

  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-4 pt-1 pb-3 border-b border-[#CCCCCC] flex-shrink-0">
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="w-7 h-7 border border-[#CCCCCC] bg-white flex items-center justify-center">
            <ChevronLeft size={14} className="text-[#777777]"/>
          </button>
          <h2 className="text-base font-semibold text-[#111111]">Método de Pago</h2>
        </div>
      </div>

      <div className="px-4 py-3 flex flex-col gap-3 flex-1">
        <SectionLabel>Selecciona cómo pagar</SectionLabel>
        <div className="flex flex-col gap-2">
          {([
            { id:"card",     icon:<CreditCard size={18}/>, label:"Tarjeta de crédito / débito", sub:"Visa, Mastercard, AMEX" },
            { id:"transfer", icon:<ArrowRight size={18}/>, label:"Transferencia bancaria",       sub:"Pago inmediato sin comisión" },
            { id:"wallet",   icon:<Wallet size={18}/>,     label:"Billetera Technodactylus",     sub:"Saldo disponible: L. 2,400" },
          ] as { id:"card"|"transfer"|"wallet"; icon:React.ReactNode; label:string; sub:string }[]).map((m) => (
            <button key={m.id} onClick={() => setMethod(m.id)}
              className={`border p-3 flex items-center gap-3 text-left transition-colors ${method===m.id?"border-[#333333] bg-[#E5E5E5]":"border-[#CCCCCC] bg-white hover:bg-[#F5F5F5]"}`}>
              <div className="text-[#777777]">{m.icon}</div>
              <div className="flex-1">
                <p className="font-semibold text-[12px] text-[#111111]">{m.label}</p>
                <p className="font-mono text-[10px] text-[#AAAAAA]">{m.sub}</p>
              </div>
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${method===m.id?"border-[#333333]":"border-[#CCCCCC]"}`}>
                {method===m.id && <div className="w-2 h-2 rounded-full bg-[#333333]"/>}
              </div>
            </button>
          ))}
        </div>

        {method==="card" && (
          <div className="flex flex-col gap-2 mt-1">
            <SectionLabel>Datos de tarjeta</SectionLabel>
            <InputRow label="Número de tarjeta" placeholder="•••• •••• •••• ••••" />
            <div className="grid grid-cols-2 gap-2">
              <InputRow label="Vencimiento" placeholder="MM / AA" />
              <InputRow label="CVV" placeholder="•••" />
            </div>
            <InputRow label="Nombre en tarjeta" placeholder="Nombre completo" />
          </div>
        )}

        {method==="transfer" && (
          <div className="border border-[#CCCCCC] bg-[#E5E5E5] p-3 mt-1">
            <SectionLabel>Datos bancarios</SectionLabel>
            <div className="flex flex-col gap-1">
              {[
                { l:"Cuenta",    v:"0000-0000-0000-0000" },
                { l:"Banco",     v:"Banco Nacional" },
                { l:"Referencia",v:"TDC-2025-0042" },
              ].map((r) => (
                <div key={r.l} className="flex justify-between">
                  <span className="font-mono text-[10px] text-[#AAAAAA]">{r.l}</span>
                  <span className="font-mono text-[10px] text-[#111111]">{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="border border-[#CCCCCC] bg-white flex items-center justify-between p-3 mt-auto">
          <span className="font-mono text-[11px] text-[#AAAAAA]">Total a pagar</span>
          <span className="font-mono text-lg font-medium text-[#111111]">L. 550</span>
        </div>
      </div>

      <div className="px-4 py-3 border-t border-[#CCCCCC] bg-white flex-shrink-0">
        <button onClick={onConfirm}
          className="w-full bg-[#111111] text-white py-3 font-mono text-[11px] tracking-widest uppercase hover:opacity-80">
          Confirmar y Programar Vuelo →
        </button>
      </div>
    </div>
  );
}

// ── SCREEN: TRACKING ──────────────────────────────────────────────────────────
function TrackingScreen() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-4 pt-1 pb-2 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-[#AAAAAA]">Seguimiento en Vivo</p>
          <h2 className="text-sm font-semibold text-[#111111] leading-tight">Etiqueta del servicio activo</h2>
        </div>
        <Tag dark={!paused}>{paused?"Pausado":"En Vuelo"}</Tag>
      </div>

      {/* Map */}
      <div className="mx-4 mb-3 flex-shrink-0">
        <WBox h={160} label="Vista de mapa — ruta activa del dron" className="w-full" />
        <div className="flex gap-3 mt-1 px-1">
          <span className="font-mono text-[9px] text-[#AAAAAA] flex items-center gap-0.5">
            <div className="w-4 h-0.5 bg-[#333333] inline-block mr-1" />Ruta recorrida
          </span>
          <span className="font-mono text-[9px] text-[#AAAAAA] flex items-center gap-0.5">
            <div className="w-4 h-px border-t border-dashed border-[#999999] inline-block mr-1" />Ruta pendiente
          </span>
        </div>
      </div>

      {/* Indicators */}
      <div className="px-4 mb-3 flex-shrink-0">
        <SectionLabel>Indicadores en Tiempo Real</SectionLabel>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label:"Área cubierta", value:"62%", bar:62 },
            { label:"Batería",       value:"72%", bar:72 },
            { label:"Tanque",        value:"38%", bar:38 },
          ].map((ind) => (
            <div key={ind.label} className="border border-[#CCCCCC] bg-white p-2">
              <p className="font-mono text-[9px] text-[#AAAAAA] leading-tight mb-1">{ind.label}</p>
              <p className="font-mono text-base font-medium text-[#111111] leading-none mb-1.5">{ind.value}</p>
              <div className="h-1.5 bg-[#E5E5E5]">
                <div className="h-full bg-[#333333]" style={{ width:`${ind.bar}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flight data */}
      <div className="mx-4 mb-3 border border-[#CCCCCC] bg-white p-3 flex-shrink-0">
        <SectionLabel>Datos de Vuelo</SectionLabel>
        <div className="grid grid-cols-2 gap-y-2 gap-x-4">
          {[
            { l:"Altitud",          v:"12 m"   },
            { l:"Velocidad",        v:"8 m/s"  },
            { l:"Tiempo transcurrido",v:"52 min"},
            { l:"Tiempo restante",  v:"48 min" },
            { l:"Área cubierta",    v:"14.2 ha"},
            { l:"Líquido aplicado", v:"237 L"  },
          ].map((d) => (
            <div key={d.l}>
              <p className="font-mono text-[9px] text-[#AAAAAA]">{d.l}</p>
              <p className="font-mono text-[12px] font-medium text-[#111111]">{d.v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency buttons */}
      <div className="px-4 mb-4 flex gap-2 flex-shrink-0">
        <button onClick={() => setPaused(!paused)}
          className="flex-1 border border-[#333333] py-2.5 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-wider hover:bg-[#E5E5E5]">
          {paused ? <><Zap size={13}/> Reanudar</> : <><Pause size={13}/> Pausar Servicio</>}
        </button>
        <button className="flex-1 border border-[#777777] text-[#777777] py-2.5 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-wider hover:bg-[#E5E5E5]">
          <Phone size={13}/> Soporte
        </button>
      </div>
    </div>
  );
}

// ── SCREEN: HISTORY ───────────────────────────────────────────────────────────
function HistoryScreen({ onReport }: { onReport:()=>void }) {
  const services = [
    { id:"A", type:"irrigation", label:"Servicio de Riego #001",      date:"12/07/2025", status:"completed", area:"4.8 ha"  },
    { id:"B", type:"fumigation", label:"Fumigación Sector 2",          date:"14/07/2025", status:"scheduled", area:"6.2 ha"  },
    { id:"C", type:"cargo",      label:"Transporte de Cosecha #003",   date:"10/07/2025", status:"completed", area:"24 cajas"},
    { id:"D", type:"search",     label:"Búsqueda de Ganado #004",      date:"08/07/2025", status:"completed", area:"12 ha"  },
    { id:"E", type:"irrigation", label:"Riego Bloque Sur #005",        date:"05/07/2025", status:"completed", area:"3.1 ha" },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-4 pt-1 pb-3 border-b border-[#CCCCCC] flex-shrink-0">
        <h2 className="text-base font-semibold text-[#111111]">Mis Servicios</h2>
        <p className="font-mono text-[9px] text-[#AAAAAA] mt-0.5">Historial y programados</p>
      </div>

      <div className="flex flex-col divide-y divide-[#EEEEEE]">
        {services.map((s) => (
          <button key={s.id} onClick={() => s.status==="completed"?onReport():undefined}
            className="flex items-start gap-3 px-4 py-3 text-left hover:bg-[#E5E5E5]/60 transition-colors">
            <IconBox size={36} />
            <div className="flex-1 min-w-0 mt-0.5">
              <div className="flex items-center justify-between mb-0.5">
                <p className="font-semibold text-[12px] text-[#111111] truncate">{s.label}</p>
                <Tag dark={s.status==="scheduled"}>{s.status==="completed"?"Completado":"Programado"}</Tag>
              </div>
              <div className="flex items-center gap-3 mt-0.5">
                <span className="font-mono text-[10px] text-[#AAAAAA] flex items-center gap-0.5"><Calendar size={9}/>{s.date}</span>
                <span className="font-mono text-[10px] text-[#AAAAAA]">{s.area}</span>
              </div>
              {s.status==="completed" && (
                <p className="font-mono text-[9px] text-[#555555] mt-0.5 underline">Ver reporte analítico →</p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── SCREEN: REPORT ────────────────────────────────────────────────────────────
function ReportScreen({ onBack }: { onBack:()=>void }) {
  const [tab, setTab] = useState<"heatmap"|"thermal"|"cargo">("heatmap");

  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-4 pt-1 pb-3 border-b border-[#CCCCCC] flex-shrink-0">
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="w-7 h-7 border border-[#CCCCCC] bg-white flex items-center justify-center">
            <ChevronLeft size={14} className="text-[#777777]"/>
          </button>
          <div>
            <h2 className="text-sm font-semibold text-[#111111]">Reporte Analítico</h2>
            <p className="font-mono text-[9px] text-[#AAAAAA]">Servicio de Riego #001 · 12/07/2025</p>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="px-4 py-3 flex-shrink-0">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label:"Cobertura total",   value:"98.4%",  icon:<Layers size={13}/>    },
            { label:"Líquido aplicado",  value:"374 L",  icon:<Droplets size={13}/>  },
            { label:"Duración real",     value:"1h 48m", icon:<Clock size={13}/>     },
            { label:"Ahorro vs manual",  value:"↓ 37%",  icon:<TrendingUp size={13}/>},
          ].map((k) => (
            <div key={k.label} className="border border-[#CCCCCC] bg-white p-2.5 flex items-start gap-2">
              <div className="text-[#AAAAAA] mt-0.5">{k.icon}</div>
              <div>
                <p className="font-mono text-[9px] text-[#AAAAAA]">{k.label}</p>
                <p className="font-mono text-base font-medium text-[#111111]">{k.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-2 flex-shrink-0">
        <div className="flex border border-[#CCCCCC]">
          {([
            { id:"heatmap", label:"Mapa de Calor" },
            { id:"thermal", label:"Firmas Térmicas" },
            { id:"cargo",   label:"Carga" },
          ] as { id:typeof tab; label:string }[]).map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 py-1.5 font-mono text-[9px] uppercase tracking-wider transition-colors ${tab===t.id?"bg-[#111111] text-white":"text-[#AAAAAA] hover:bg-[#E5E5E5]"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab==="heatmap" && (
        <div className="px-4 flex flex-col gap-3">
          <WBox h={150} label="Mapa de calor — densidad de aplicación por zona" className="w-full" />
          <div className="flex items-center gap-2 px-1">
            <div className="flex gap-0.5">
              {["#BBBBBB","#999999","#666666","#333333"].map((c) => (
                <div key={c} className="w-6 h-3" style={{ background:c }}/>
              ))}
            </div>
            <span className="font-mono text-[9px] text-[#AAAAAA]">Baja → Alta densidad</span>
          </div>
          <div className="border border-[#CCCCCC] bg-white p-3">
            <SectionLabel>Resumen por Zona</SectionLabel>
            {[
              { zona:"Noreste", cobertura:"99%", v:"82 L"  },
              { zona:"Centro",  cobertura:"97%", v:"148 L" },
              { zona:"Sureste", cobertura:"100%",v:"144 L" },
            ].map((z) => (
              <div key={z.zona} className="flex items-center justify-between py-1 border-b border-[#EEEEEE] last:border-0">
                <span className="font-mono text-[10px] text-[#AAAAAA]">Zona {z.zona}</span>
                <span className="font-mono text-[10px] text-[#111111]">{z.cobertura} · {z.v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab==="thermal" && (
        <div className="px-4 flex flex-col gap-3">
          <WBox h={150} label="Vista térmica — puntos de detección de calor animal" className="w-full" />
          <div className="border border-[#CCCCCC] bg-white divide-y divide-[#EEEEEE]">
            {[
              { id:"T-01", temp:"38.4°C", coords:"00°00'00''N 00°00'00''W", animal:"Bovino"        },
              { id:"T-02", temp:"39.1°C", coords:"00°00'00''N 00°00'00''W", animal:"Bovino (×2)"   },
              { id:"T-03", temp:"37.9°C", coords:"00°00'00''N 00°00'00''W", animal:"Indeterminado" },
            ].map((t) => (
              <div key={t.id} className="px-3 py-2 flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-[#666666] mt-1.5 flex-shrink-0"/>
                <div>
                  <p className="font-semibold text-[11px] text-[#111111]">{t.id} — {t.animal}</p>
                  <div className="flex gap-3 mt-0.5">
                    <span className="font-mono text-[9px] text-[#AAAAAA] flex items-center gap-0.5"><Thermometer size={9}/>{t.temp}</span>
                    <span className="font-mono text-[9px] text-[#AAAAAA] flex items-center gap-0.5"><MapPin size={9}/>{t.coords}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab==="cargo" && (
        <div className="px-4 flex flex-col gap-3">
          <div className="border border-[#CCCCCC] bg-white divide-y divide-[#EEEEEE]">
            {[
              { l:"Cajas transportadas", v:"24 cajas" },
              { l:"Peso total",          v:"360 kg"   },
              { l:"Viajes realizados",   v:"8 vuelos" },
              { l:"Tiempo total",        v:"1h 12m"   },
              { l:"Merma detectada",     v:"0 cajas"  },
            ].map((r) => (
              <div key={r.l} className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-[#AAAAAA]">{r.l}</span>
                <span className="font-mono text-[11px] font-medium text-[#111111]">{r.v}</span>
              </div>
            ))}
          </div>
          <div className="border border-[#CCCCCC] bg-white p-3">
            <SectionLabel>Cajas por viaje</SectionLabel>
            <div className="flex items-end gap-1.5 h-14">
              {[3,3,4,3,3,4,4,3].map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                  <div className="w-full bg-[#777777]" style={{ height:v*13 }}/>
                  <span className="font-mono text-[7px] text-[#AAAAAA]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="h-4 flex-shrink-0"/>
    </div>
  );
}

// ── SCREEN: MESSAGES ──────────────────────────────────────────────────────────
function MessagesScreen() {
  return (
    <div className="flex flex-col h-full bg-[#F2F2F2]">
      <StatusBar />
      <div className="px-4 pt-1 pb-3 border-b border-[#CCCCCC]">
        <h2 className="text-base font-semibold text-[#111111]">Mensajes</h2>
        <p className="font-mono text-[9px] text-[#AAAAAA]">Soporte y comunicación</p>
      </div>
      <div className="flex flex-col divide-y divide-[#EEEEEE]">
        {[
          { name:"Soporte Technodactylus", msg:"Lorem ipsum dolor sit amet.",  time:"09:41", unread:1 },
          { name:"Piloto de Drones",       msg:"Lorem ipsum consectetur.",     time:"Ayer",  unread:0 },
          { name:"Facturación",            msg:"Lorem ipsum adipiscing elit.", time:"10 Jul",unread:0 },
        ].map((c) => (
          <button key={c.name} className="flex items-start gap-3 px-4 py-3 text-left hover:bg-[#E5E5E5]/50">
            <WBox h={36} label="" className="w-9 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className="font-semibold text-[12px] text-[#111111]">{c.name}</p>
                <span className="font-mono text-[9px] text-[#AAAAAA]">{c.time}</span>
              </div>
              <p className="font-mono text-[10px] text-[#AAAAAA] truncate">{c.msg}</p>
            </div>
            {c.unread>0 && (
              <div className="w-4 h-4 rounded-full bg-[#333333] flex items-center justify-center flex-shrink-0 mt-1">
                <span className="font-mono text-[8px] text-white">{c.unread}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── SCREEN: PROFILE ───────────────────────────────────────────────────────────
function ProfileScreen() {
  return (
    <div className="flex flex-col h-full bg-[#F2F2F2] overflow-y-auto">
      <StatusBar />
      <div className="px-4 pt-2 pb-4 border-b border-[#CCCCCC] flex flex-col items-center text-center">
        <WBox h={64} label="Foto" className="w-16 mb-2" />
        <p className="font-semibold text-base text-[#111111]">Usuario</p>
        <p className="font-mono text-[10px] text-[#AAAAAA]">usuario@ejemplo.hn</p>
        <Tag>Agricultor · Verificado</Tag>
      </div>
      <div className="flex flex-col divide-y divide-[#EEEEEE]">
        {[
          { label:"Finca",                    value:"Juticalpa, Olancho" },
          { label:"Área total registrada",    value:"42 ha"              },
          { label:"Servicios contratados",    value:"12"                 },
          { label:"Miembro desde",            value:"Enero 2025"         },
          { label:"Calificación",             value:"★ 4.9"              },
        ].map((r) => (
          <div key={r.label} className="flex items-center justify-between px-4 py-3">
            <span className="font-mono text-[11px] text-[#AAAAAA]">{r.label}</span>
            <span className="font-mono text-[11px] font-medium text-[#111111]">{r.value}</span>
          </div>
        ))}
        <button className="flex items-center justify-between px-4 py-3 text-[#555555] hover:bg-[#E5E5E5]">
          <span className="font-mono text-[11px]">Cerrar sesión</span>
          <ChevronRight size={14}/>
        </button>
      </div>
    </div>
  );
}

// ── CONFIRMATION ──────────────────────────────────────────────────────────────
function ConfirmationOverlay({ onDone }: { onDone:()=>void }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-6 gap-5 bg-[#F2F2F2]">
      <div className="w-16 h-16 border-2 border-[#333333] flex items-center justify-center">
        <CheckCircle size={30} className="text-[#333333]"/>
      </div>
      <div className="text-center">
        <h2 className="text-lg font-semibold text-[#111111]">¡Vuelo Confirmado!</h2>
        <p className="font-mono text-[10px] text-[#AAAAAA] mt-1 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Servicio programado.
        </p>
      </div>
      <div className="w-full border border-[#CCCCCC] bg-white divide-y divide-[#EEEEEE]">
        {[
          { l:"Folio",           v:"#TDC-2025-0042"        },
          { l:"Dron asignado",   v:"Etiqueta del dron"     },
          { l:"Inicio",          v:"DD/MM/AAAA · HH:MM"    },
          { l:"Piloto asignado", v:"Piloto de Drones"      },
          { l:"Total pagado",    v:"L. 550"                },
        ].map((r) => (
          <div key={r.l} className="flex items-center justify-between px-3 py-2">
            <span className="font-mono text-[10px] text-[#AAAAAA]">{r.l}</span>
            <span className="font-mono text-[11px] font-medium text-[#111111]">{r.v}</span>
          </div>
        ))}
      </div>

      {/* QR placeholder */}
      <div className="border border-dashed border-[#CCCCCC] p-3 w-full text-center">
        <p className="font-mono text-[9px] text-[#AAAAAA] uppercase tracking-wider mb-2">Código QR de Activación</p>
        <WBox h={80} label="Código QR" className="w-24 mx-auto"/>
        <p className="font-mono text-[8px] text-[#AAAAAA] mt-2">TDC-2025-0042</p>
      </div>

      <button onClick={onDone}
        className="w-full border border-[#111111] text-[#111111] py-3 font-mono text-[11px] tracking-widest uppercase hover:bg-[#111111] hover:text-white transition-colors">
        ← Volver al Inicio
      </button>
    </div>
  );
}

// ── PHONE SHELL ───────────────────────────────────────────────────────────────
const SCREEN_LIST: [Screen, string][] = [
  ["onboarding","1 · Onboarding"         ],
  ["auth",      "2 · Login / Registro"   ],
  ["home",      "3 · Dashboard"          ],
  ["service",   "4 · Config. Servicio"   ],
  ["quote",     "5 · Cotización"         ],
  ["payment",   "6 · Pago"              ],
  ["tracking",  "7 · Seguimiento"        ],
  ["history",   "8 · Historial"          ],
  ["report",    "9 · Reporte Analítico"  ],
  ["messages",  "10 · Mensajes"          ],
  ["profile",   "11 · Perfil"            ],
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [serviceType, setServiceType] = useState<ServiceType>("irrigation");
  const [confirmed, setConfirmed] = useState(false);

  const showNav: Screen[] = ["home","history","tracking","messages","profile"];

  const handleService = (t: ServiceType) => { setServiceType(t); setScreen("service"); setConfirmed(false); };
  const goTo = (s: Screen) => { setScreen(s); setConfirmed(false); };

  const getContent = () => {
    if (screen==="onboarding") return <OnboardingScreen onDone={() => goTo("auth")} />;
    if (screen==="auth")       return <AuthScreen onDone={() => goTo("home")} />;
    if (screen==="home")       return <HomeScreen onService={handleService} onNav={goTo} />;
    if (screen==="service")    return <ServiceScreen type={serviceType} onDone={() => goTo("quote")} onBack={() => goTo("home")} />;
    if (screen==="quote")      return <QuoteScreen type={serviceType} onConfirm={() => goTo("payment")} onBack={() => goTo("service")} />;
    if (screen==="payment")    return confirmed
      ? <ConfirmationOverlay onDone={() => { setConfirmed(false); goTo("home"); }}/>
      : <PaymentScreen onConfirm={() => setConfirmed(true)} onBack={() => goTo("quote")}/>;
    if (screen==="tracking")   return <TrackingScreen />;
    if (screen==="history")    return <HistoryScreen onReport={() => goTo("report")} />;
    if (screen==="report")     return <ReportScreen onBack={() => goTo("history")} />;
    if (screen==="messages")   return <MessagesScreen />;
    if (screen==="profile")    return <ProfileScreen />;
    return null;
  };

  return (
    <div className="min-h-screen bg-[#CCCCCC] flex items-start justify-center gap-6 p-6" style={{ fontFamily:"'Inter','DM Mono',sans-serif" }}>

      {/* Sidebar */}
      <div className="hidden lg:flex flex-col gap-1.5 w-52 pt-8 flex-shrink-0">
        <p className="font-mono text-[9px] uppercase tracking-widest text-[#777777] mb-1">Pantallas</p>
        {SCREEN_LIST.map(([s, label]) => (
          <button key={s} onClick={() => goTo(s)}
            className={`text-left font-mono text-[10px] px-3 py-2 border transition-colors leading-tight ${screen===s?"border-[#111111] bg-[#111111] text-white":"border-[#BBBBBB] bg-white text-[#111111] hover:bg-[#E5E5E5]"}`}>
            {label}
          </button>
        ))}
        <div className="mt-3 border border-dashed border-[#AAAAAA] p-2.5 bg-white">
          <p className="font-mono text-[8px] uppercase tracking-wider text-[#AAAAAA] mb-1">Prototipo Lo-Fi</p>
          <p className="font-mono text-[8px] text-[#AAAAAA] leading-relaxed">
            Technodactylus · Flujo Agricultor · v1.0 · Julio 2025
          </p>
        </div>
      </div>

      {/* Phone */}
      <div className="relative flex-shrink-0" style={{
        width:375, height:812,
        border:"2.5px solid #111111",
        borderRadius:46,
        overflow:"hidden",
        boxShadow:"0 0 0 7px #333333, 0 28px 72px rgba(0,0,0,0.35)",
        background:"#F2F2F2",
      }}>
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 bg-[#111111]"
          style={{ width:130, height:36, borderRadius:"0 0 22px 22px" }} />

        <div className="absolute inset-0 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-hidden flex flex-col">
            {getContent()}
          </div>
          {showNav.includes(screen) && !confirmed && (
            <BottomNav active={screen} onNav={goTo} />
          )}
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-[#333333]/30 rounded-full z-20" />
      </div>

      {/* Mobile pill */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 flex gap-1 bg-[#111111] text-white px-3 py-2 rounded-full shadow-xl overflow-x-auto max-w-[90vw]">
        {SCREEN_LIST.map(([s,], i) => (
          <button key={s} onClick={() => goTo(s)}
            className={`w-6 h-6 rounded-full font-mono text-[10px] flex-shrink-0 transition-colors ${screen===s?"bg-white text-[#111111]":"text-white/50 hover:text-white"}`}>
            {i+1}
          </button>
        ))}
      </div>
    </div>
  );
}
