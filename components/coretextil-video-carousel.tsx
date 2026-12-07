"use client";

import React, { useRef, useState } from "react";
import {
  Play,
  Share2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  Film,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { copyToClipboard } from "@/lib/utils";

type RoleCategory = "todos" | "marcas" | "satelites" | "operarios";

interface CoreTextilVideoItem {
  id: string;
  ep: string;
  title: string;
  subtitle: string;
  duration: string;
  role: Exclude<RoleCategory, "todos">;
  roleLabel: string;
  videoUrl: string;
  isFeatured?: boolean;
  highlights: string[];
}

const R2_BASE = "https://pub-bc980c69d5aa42afb780449299fa3e01.r2.dev/videos";

export const CORETEXTIL_LIVE_VIDEOS: CoreTextilVideoItem[] = [
  {
    id: "simulacion_7_actos",
    ep: "DEMO MASTER",
    title: "Simulación Real en 7 Actos (5 Roles en Vivo)",
    subtitle: "Dos cortes operando en paralelo: marca, satélite, operarios, QR y liquidación",
    duration: "HD",
    role: "marcas",
    roleLabel: "Demo Completo",
    videoUrl: `${R2_BASE}/coretextil_simulacion_7_actos_definitivo_hd.mp4`,
    isFeatured: true,
    highlights: [
      "Flujo real punta a punta en producción",
      "5 roles operando 2 órdenes en simultáneo",
    ],
  },
  {
    id: "vision_engine",
    ep: "EP 01",
    title: "ADN de Prenda con IA de Visión",
    subtitle: "Sube fotos de tu prenda y genera operaciones, SAM y costos automáticamente",
    duration: "0:35",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep01_vision_engine_1080p.mp4`,
    highlights: [
      "Identifica piezas, máquinas y tiempos SAM",
      "Ficha técnica lista en minutos",
    ],
  },
  {
    id: "visor_2d_despiece",
    ep: "EP 02A",
    title: "Visor 2D de Despiece y Ensamble",
    subtitle: "Ruta visual interactiva paso a paso para armar cada prenda sin errores",
    duration: "0:59",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep02a_visor_2d_despiece_1080p.mp4`,
    highlights: [
      "Secuencia visual pieza por pieza",
      "Evita reprocesos en prendas nuevas",
    ],
  },
  {
    id: "gemelo_2d",
    ep: "EP 02B",
    title: "Gemelo Digital 2D en Tiempo Real",
    subtitle: "Mira el porcentaje de avance de cada costura apenas el operario marca",
    duration: "0:53",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep02b_gemelo_digital_2d_1080p.mp4`,
    highlights: [
      "Silueta se ilumina al completarse en planta",
      "Detecta cuellos de botella al instante",
    ],
  },
  {
    id: "costo_ficha_pdf",
    ep: "EP 03-04",
    title: "Costo por Talla y Ficha Técnica PDF",
    subtitle: "Consumo exacto de tela XS–XXL, escandallo real y exportación PDF a 1 clic",
    duration: "0:38",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep03_04_costo_ficha_pdf_1080p.mp4`,
    highlights: [
      "Factores de consumo XS a XXL editables",
      "PDF profesional listo para taller",
    ],
  },
  {
    id: "ordenes_qr",
    ep: "EP 05",
    title: "Órdenes de Corte y Atados con QR",
    subtitle: "Crea matriz de tallas/colores y genera etiquetas QR listas para planta",
    duration: "0:36",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep05_ordenes_atados_qr_1080p.mp4`,
    highlights: [
      "Atados unívocos REF-TALLA-COLOR-NN",
      "Etiquetas QR imprimibles por bulto",
    ],
  },
  {
    id: "negociacion",
    ep: "EP 06",
    title: "Negociación Marca ↔ Satélite",
    subtitle: "Acuerda tarifa por prenda y fecha antes de cortar sin malentendidos",
    duration: "0:24",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep06_negociacion_ordenes_1080p.mp4`,
    highlights: [
      "Contrapropuesta respaldada por CFI",
      "Sella tarifa antes de iniciar costura",
    ],
  },
  {
    id: "liquidacion",
    ep: "EP 07-08",
    title: "Reposición y Liquidación Segura 100%",
    subtitle: "Candado automático de ruta completa antes de cerrar el pago final",
    duration: "0:26",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep07_08_reposicion_liquidacion_1080p.mp4`,
    highlights: [
      "Bloqueo de pagos duplicados",
      "Comprobante contable a 1 clic",
    ],
  },
  {
    id: "mi_red",
    ep: "EP 09",
    title: "Ecosistema Mi Red en Tiempo Real",
    subtitle: "Conecta marcas, satélites y operarios con avance vivo costura por costura",
    duration: "0:24",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep09_mi_red_tiempo_real_1080p.mp4`,
    highlights: [
      "Avance real por taller sin llamadas",
      "Saldo por facturar visible al instante",
    ],
  },
  {
    id: "reportes",
    ep: "EP 10",
    title: "Reportes Contables 12 Meses",
    subtitle: "Analiza liquidaciones mensuales, picos de producción y top satélites",
    duration: "0:23",
    role: "marcas",
    roleLabel: "Marcas",
    videoUrl: `${R2_BASE}/coretextil_ep10_reportes_contables_1080p.mp4`,
    highlights: [
      "Consolidado de pagos y prendas",
      "Ranking de talleres más cumplidores",
    ],
  },
  {
    id: "simulador",
    ep: "EP 11-12",
    title: "Simulador de Rentabilidad y CFI",
    subtitle: "Semáforo Verde/Amarillo/Rojo antes de aceptar cualquier orden de corte",
    duration: "0:52",
    role: "satelites",
    roleLabel: "Satélites",
    videoUrl: `${R2_BASE}/coretextil_ep11_12_simulador_rentabilidad_1080p.mp4`,
    highlights: [
      "Calcula tu Costo Fijo Unitario (CFI)",
      "Detecta en rojo cortes a pérdida",
    ],
  },
  {
    id: "escaner_qr",
    ep: "EP 13-14",
    title: "Escáner QR y Ficha Inteligente",
    subtitle: "Recibe atados en segundos con la cámara y consulta ruta y tarifas",
    duration: "0:41",
    role: "satelites",
    roleLabel: "Satélites",
    videoUrl: `${R2_BASE}/coretextil_ep13_14_escaner_qr_1080p.mp4`,
    highlights: [
      "Escanea etiqueta QR desde el celular",
      "Abre ficha con tarifas al instante",
    ],
  },
  {
    id: "cuadrilla",
    ep: "EP 15",
    title: "Mi Taller, Cuadrilla y Tickets",
    subtitle: "Controla capacidad instalada, destajo diario y novedades de planta",
    duration: "0:24",
    role: "satelites",
    roleLabel: "Satélites",
    videoUrl: `${R2_BASE}/coretextil_ep15_cuadrilla_mi_taller_1080p.mp4`,
    highlights: [
      "Piezas y destajo en vivo por operario",
      "Escala tickets a la marca en 1 toque",
    ],
  },
  {
    id: "nomina",
    ep: "EP 16",
    title: "Nómina de Operarios a 1 Clic",
    subtitle: "Audita el destajo por operario y liquida el período sin sumar a mano",
    duration: "0:37",
    role: "satelites",
    roleLabel: "Satélites",
    videoUrl: `${R2_BASE}/coretextil_ep16_nomina_1_clic_1080p.mp4`,
    highlights: [
      "Consolida semana o quincena automático",
      "Comprobantes listos para PDF o WhatsApp",
    ],
  },
  {
    id: "talento",
    ep: "EP 22",
    title: "Bolsa de Empleo Textil Interna",
    subtitle: "Encuentra operarios libres por máquina y especialidad al instante",
    duration: "0:25",
    role: "satelites",
    roleLabel: "Satélites",
    videoUrl: `${R2_BASE}/coretextil_ep22_bolsa_talento_1080p.mp4`,
    highlights: [
      "Filtra por Fileteadora, Plana o Collarín",
      "Contacta por WhatsApp en 1 clic",
    ],
  },
  {
    id: "cuaderno_ia",
    ep: "CUADERNO IA",
    title: "Cuaderno de Campo IA por Voz",
    subtitle: "Chat personal por voz, memoria de bultos y catálogo propio para operarios",
    duration: "1:00",
    role: "operarios",
    roleLabel: "Operarios",
    videoUrl: `${R2_BASE}/onboarding_cuaderno_ia_coretextil_1080p.mp4`,
    highlights: [
      "Registra bultos por voz o texto",
      "Envía tu reporte exacto por WhatsApp",
    ],
  },
  {
    id: "marcacion",
    ep: "EP 17-18",
    title: "Marcación Anti-Fraude y Billetera",
    subtitle: "Registra piezas con +10/+25/+50 y mira crecer tu billetera en vivo",
    duration: "0:45",
    role: "operarios",
    roleLabel: "Operarios",
    videoUrl: `${R2_BASE}/coretextil_ep17_18_marcacion_billetera_1080p.mp4`,
    highlights: [
      "Tope automático anti-fraude por atado",
      "Historial cronológico y saldo diario",
    ],
  },
  {
    id: "pac_operario",
    ep: "EP 20",
    title: "Pac-Operario (Aprende Jugando)",
    subtitle: "Entrenamiento interactivo en 4 niveles cortos para operarios nuevos",
    duration: "0:36",
    role: "operarios",
    roleLabel: "Operarios",
    videoUrl: `${R2_BASE}/coretextil_ep20_pac_operario_1080p.mp4`,
    highlights: [
      "4 niveles de menos de 2 minutos",
      "Acelera adopción sin manuales largos",
    ],
  },
  {
    id: "tickets",
    ep: "EP 21",
    title: "Tickets de Faltantes y Reposición",
    subtitle: "Reporta tela manchada o piezas faltantes en 10 segundos sin frenar planta",
    duration: "0:39",
    role: "operarios",
    roleLabel: "Operarios",
    videoUrl: `${R2_BASE}/coretextil_ep21_tickets_faltantes_1080p.mp4`,
    highlights: [
      "Operario → Jefe de Satélite → Mesa de Corte",
      "Cero pérdidas asumidas por el taller",
    ],
  },
  {
    id: "acceso_sso",
    ep: "EP 23",
    title: "Invitaciones y Acceso 1 Clic (Google SSO)",
    subtitle: "Entra en menos de 10 segundos con Google sin recordar contraseñas",
    duration: "0:23",
    role: "operarios",
    roleLabel: "Operarios",
    videoUrl: `${R2_BASE}/coretextil_ep23_invitaciones_google_sso_1080p.mp4`,
    highlights: [
      "Acceso directo desde link de WhatsApp",
      "Sin contraseñas ni formularios largos",
    ],
  },
  {
    id: "soporte",
    ep: "EP 24",
    title: "Centro de Soporte Técnico Integrado",
    subtitle: "Reporta fallas o pide capacitaciones sin salir de la aplicación",
    duration: "0:23",
    role: "satelites",
    roleLabel: "Satélites",
    videoUrl: `${R2_BASE}/coretextil_ep24_soporte_integrado_1080p.mp4`,
    highlights: [
      "Ticket con contexto automático de tu rol",
      "Seguimiento en línea con el equipo",
    ],
  },
  {
    id: "pwa_seguridad",
    ep: "EP 25",
    title: "App PWA Instalable y Seguridad RLS",
    subtitle: "Instala CoreTextil sin Play Store y protege tus datos Multi-Tenant",
    duration: "0:22",
    role: "satelites",
    roleLabel: "Satélites",
    videoUrl: `${R2_BASE}/coretextil_ep25_pwa_seguridad_rls_1080p.mp4`,
    highlights: [
      "Instalable directo en Android o iPhone",
      "Aislamiento privado RLS para tus precios",
    ],
  },
];

export function CoreTextilVideoCarousel() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<RoleCategory>("todos");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filteredVideos =
    filter === "todos"
      ? CORETEXTIL_LIVE_VIDEOS
      : CORETEXTIL_LIVE_VIDEOS.filter((v) => v.role === filter);

  const counts = {
    todos: CORETEXTIL_LIVE_VIDEOS.length,
    marcas: CORETEXTIL_LIVE_VIDEOS.filter((v) => v.role === "marcas").length,
    satelites: CORETEXTIL_LIVE_VIDEOS.filter((v) => v.role === "satelites").length,
    operarios: CORETEXTIL_LIVE_VIDEOS.filter((v) => v.role === "operarios").length,
  };

  const scrollTrack = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const offset = dir === "left" ? -340 : 340;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const handleShareVideo = async (video: CoreTextilVideoItem) => {
    const pageUrl = `${window.location.origin}/es/coretextil#demos-en-vivo`;
    const shareText = `🧵 Mira CoreTextil IA en vivo — ${video.title}\n\nVideo directo: ${video.videoUrl}\nPitch completo: ${pageUrl}`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `CoreTextil IA — ${video.title}`,
          text: shareText,
          url: pageUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }

    const copied = await copyToClipboard(video.videoUrl);
    if (copied) {
      toast.success(`Link del video "${video.ep}" copiado al portapapeles`);
    } else {
      toast.error("No se pudo copiar el enlace del video");
    }
  };

  return (
    <section className="mb-24" id="demos-en-vivo">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <Badge className="bg-cyan-500/15 text-cyan-300 border-cyan-400/30 mb-3 font-mono">
            <Film className="h-3.5 w-3.5 mr-1.5 inline" />
            22 DEMOS REALES EN VIVO • CLOUDFLARE R2 HD
          </Badge>
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white">
            Mira CoreTextil Funcionando Módulo por Módulo
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
            Desliza horizontalmente y toca cualquier episodio para verlo en acción al instante (carga ligera bajo demanda para 4G).
          </p>
        </div>

        {/* Desktop Carousel Arrows */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => scrollTrack("left")}
            aria-label="Deslizar videos a la izquierda"
            className="rounded-full border-white/15 hover:border-emerald-400/60 bg-black/40"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => scrollTrack("right")}
            aria-label="Deslizar videos a la derecha"
            className="rounded-full border-white/15 hover:border-emerald-400/60 bg-black/40"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Role Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {(
          [
            { id: "todos", label: `Todos (${counts.todos})` },
            { id: "marcas", label: `Marcas y Corte (${counts.marcas})` },
            { id: "satelites", label: `Talleres Satélite (${counts.satelites})` },
            { id: "operarios", label: `Operarios (${counts.operarios})` },
          ] as Array<{ id: RoleCategory; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setFilter(tab.id);
              setPlayingId(null);
              scrollRef.current?.scrollTo({ left: 0, behavior: "smooth" });
            }}
            className={`px-4 py-2 rounded-full text-xs font-orbitron font-bold transition-all border ${
              filter === tab.id
                ? "bg-emerald-500 text-black border-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.35)]"
                : "bg-white/5 text-muted-foreground border-white/10 hover:text-white hover:border-white/25"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Horizontal Snap Track */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
      >
        {filteredVideos.map((video) => {
          const isPlaying = playingId === video.id;
          return (
            <Card
              key={video.id}
              className={`shrink-0 w-[285px] sm:w-[310px] snap-start overflow-hidden bg-zinc-950/90 border transition-all flex flex-col justify-between ${
                video.isFeatured
                  ? "border-emerald-400/60 shadow-[0_0_25px_rgba(16,185,129,0.2)]"
                  : isPlaying
                  ? "border-cyan-400/70"
                  : "border-white/10 hover:border-emerald-400/40"
              }`}
            >
              {/* Video / On-Demand Play Poster Area */}
              <div className="relative aspect-[9/14] w-full bg-gradient-to-br from-zinc-900 via-black to-emerald-950/40 overflow-hidden">
                {isPlaying ? (
                  <>
                    <video
                      key={video.videoUrl}
                      src={video.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    />
                    <button
                      type="button"
                      onClick={() => setPlayingId(null)}
                      aria-label="Cerrar video"
                      className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-black/75 border border-white/20 flex items-center justify-center text-white hover:bg-red-500/80 transition-colors z-10"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(video.id)}
                    className="w-full h-full p-5 flex flex-col justify-between text-left group relative"
                  >
                    {/* Subtle radial glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(16,185,129,0.18),transparent_65%)] pointer-events-none" />

                    {/* Top badges */}
                    <div className="flex items-center justify-between gap-2 relative z-10 w-full">
                      <Badge
                        variant="outline"
                        className={`text-[10px] font-mono ${
                          video.isFeatured
                            ? "border-emerald-400 text-emerald-300 bg-emerald-500/20"
                            : "border-cyan-400/40 text-cyan-300 bg-cyan-500/10"
                        }`}
                      >
                        {video.ep}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-white/80 bg-black/60 px-2 py-0.5 rounded-full border border-white/10">
                        <Clock className="h-3 w-3 text-emerald-400" />
                        {video.duration}
                      </span>
                    </div>

                    {/* Center Play Button */}
                    <div className="flex flex-col items-center justify-center my-auto relative z-10 py-6">
                      <div className="h-16 w-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-black text-emerald-300 transition-all shadow-[0_0_25px_rgba(16,185,129,0.35)]">
                        <Play className="h-7 w-7 fill-current ml-0.5" />
                      </div>
                      <span className="mt-3 text-[11px] font-orbitron uppercase tracking-widest text-emerald-300/90">
                        Reproducir en vivo
                      </span>
                    </div>

                    {/* Bottom Highlights Preview */}
                    <div className="space-y-1.5 relative z-10 w-full">
                      {video.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-1.5 text-[11px] text-white/80">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{h}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                )}
              </div>

              {/* Card Footer Info + Share Button */}
              <div className="p-4 border-t border-white/10 space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                      {video.roleLabel}
                    </span>
                  </div>
                  <h3 className="font-orbitron text-sm font-bold text-white line-clamp-2 leading-snug">
                    {video.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {video.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setPlayingId(isPlaying ? null : video.id)}
                    className="flex-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500 hover:text-black text-emerald-300 border border-emerald-400/30 font-orbitron text-[11px]"
                  >
                    <Play className="h-3.5 w-3.5 mr-1.5 fill-current" />
                    {isPlaying ? "Cerrar" : "Ver Demo"}
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    onClick={() => handleShareVideo(video)}
                    aria-label={`Compartir ${video.title}`}
                    title="Compartir este video"
                    className="h-8 w-8 rounded-full border-white/15 hover:border-cyan-400/60 hover:text-cyan-300 shrink-0"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
