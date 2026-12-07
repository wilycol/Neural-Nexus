"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Scissors,
  Sparkles,
  QrCode,
  Cpu,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  FileSpreadsheet,
  Users,
  Calculator,
  Check,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Phone,
  Factory,
  Layers,
  Zap,
  PlayCircle,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { copyToClipboard, shareToSocial } from "@/lib/utils";
import { CoreTextilVideoCarousel } from "@/components/coretextil-video-carousel";

const CORETEXTIL_APP_URL = "https://coretextil.vercel.app";
const CORETEXTIL_VIDEO_URL = "https://coretextil.vercel.app/media/CoreTextil__Conectando_LATAM.mp4";
const WHATSAPP_BASE = "https://wa.me/573229067026";

const PITCH_SLIDES = Array.from({ length: 12 }, (_, idx) => ({
  index: idx + 1,
  url: `https://coretextil.vercel.app/pitch_deck/slide_${idx + 1}.webp`,
  label: `Lámina ${idx + 1} de 12`,
}));

const BRAND_FEATURES = [
  {
    icon: Cpu,
    title: "ADN de Prenda con IA (Vision Engine V2)",
    desc: "Sube una foto o boceto y extrae en segundos ficha técnica digital, despiece de moldes, tabla de medidas, ruta por máquinas (Corte, Filete, Plana, Collarín, Presille) y PDF profesional listo para taller.",
  },
  {
    icon: QrCode,
    title: "Órdenes de Corte con Atados QR",
    desc: "Genera matriz talla × color con atados unívocos REF-TALLA-COLOR-NN y etiquetas QR imprimibles. Al escanear con el celular, ves al instante recepción y arranque en ensamble.",
  },
  {
    icon: Layers,
    title: "Red Neural «Mi Red» + Visor 2D en Vivo",
    desc: "Monitorea todos tus talleres satélites desde un solo tablero: porcentaje de avance real por operación y silueta 2D iluminada en vivo sin llamadas a ciegas.",
  },
  {
    icon: ShieldCheck,
    title: "Liquidación a 1 Clic Anti-Fraude",
    desc: "Tope estricto de piezas por atado blindado a nivel de base de datos. Nadie puede reportar de más ni cobrar prendas dos veces. Comprobante digital automático.",
  },
  {
    icon: AlertTriangle,
    title: "Mesa de Reposición de Faltantes",
    desc: "Flujo trazable entre operario, jefe de satélite y mesa de corte (reportado → aprobado → despachado → resuelto). Cero piezas perdidas de palabra.",
  },
  {
    icon: FileSpreadsheet,
    title: "Costo Total Real y Consumo por Talla",
    desc: "Calcula tela exacta por talla (XS a XXL), insumos y destajo antes de cortar. Conoce tu margen comercial bruto real y consulta reportes contables de 12 meses.",
  },
];

const SATELLITE_FEATURES = [
  {
    icon: Calculator,
    title: "Simulador CFI + Semáforo de Rentabilidad",
    desc: "Ingresa tus costos fijos (arriendo, luz, hilos, mantenimiento) y evalúa cualquier orden antes de aceptarla: Verde ≥ 20% rentable, Amarillo 10–19% ajustado, Rojo < 10% a pérdida.",
  },
  {
    icon: QrCode,
    title: "Escáner QR de Recepción en Celular",
    desc: "Apunta la cámara de cualquier Android o PWA al atado recibido. Valida unidades exactas y despliega ficha de costura, ruta de máquinas y tarifas por operación.",
  },
  {
    icon: Users,
    title: "Mi Cuadrilla y Billetera del Día",
    desc: "Marcación ultrarrápida (+10 / +25 / +50) para cada operario con historial cronológico transparente: qué atado cosió, operación y saldo ganado en tiempo real.",
  },
  {
    icon: TrendingUp,
    title: "Ficha Interactiva por Marca",
    desc: "Visualiza el porcentaje de cumplimiento en Filete, Plana, Collarín y Presille para cada marca con la que trabajas, eliminando malentendidos de entrega.",
  },
  {
    icon: AlertTriangle,
    title: "Tickets de Faltantes con Evidencia",
    desc: "¿Llegó una manga dañada o faltó un bolsillo? Apruebas el reporte con un toque y queda constancia ante la marca para que tu taller nunca asuma pérdidas ajenas.",
  },
  {
    icon: ShieldCheck,
    title: "Nómina de Destajo a 1 Clic",
    desc: "Liquidación semanal, quincenal o mensual automática e inmodificable con comprobante digital listo para entregar a tu equipo.",
  },
];

const COMPARISON_ROWS = [
  {
    before: "¿En qué va mi corte? «Ya casi» por WhatsApp",
    after: "Avance % en vivo por atado y operación en Mi Red + Visor 2D",
  },
  {
    before: "Cuadernos rayados y discusiones de conteo",
    after: "Tope automático por atado en base de datos + billetera por operario",
  },
  {
    before: "Fichas técnicas en Word o explicadas de palabra",
    after: "ADN de prenda con IA (Vision Engine V2) y PDF descargable",
  },
  {
    before: "Satélites aceptando cortes a pérdida sin saber su CFI",
    after: "Simulador de Costos Fijos y Semáforo 🟢🟡🔴 antes de coser",
  },
  {
    before: "Piezas faltantes olvidadas que paralizan entregas",
    after: "Tickets unívocos con despacho trazado entre taller y corte",
  },
  {
    before: "Liquidaciones manuales lentas y sin respaldo",
    after: "Liquidación de marca y nómina de operarios a 1 clic con comprobante",
  },
];

const BRAND_PLANS = [
  {
    name: "Piloto de Adopción",
    price: "$0",
    period: "60 días gratis",
    highlight: false,
    badge: "ARRANQUE SIN RIESGO",
    desc: "2 a 3 ciclos completos de corte con acceso total para validar resultados en tu planta.",
    features: [
      "ADN de Prenda con IA (Vision Engine V2)",
      "Órdenes de corte y etiquetas QR",
      "Conexión en vivo con tus satélites",
      "Acompañamiento de puesta en marcha",
    ],
    ctaText: "Activar Piloto Gratis",
    waMsg: "Hola Beatriz y Wily, quiero activar el Piloto Gratis de 60 días de CoreTextil para mi marca de confección.",
  },
  {
    name: "Taller Emprendedor",
    price: "$120.000",
    period: "COP / mes",
    highlight: false,
    badge: "MARCAS EN CRECIMIENTO",
    desc: "Control total de tu mesa de corte y tus primeros talleres satélites.",
    features: [
      "Hasta 3 talleres satélites conectados",
      "Atados QR e IA Vision Engine ilimitados",
      "Fichas técnicas en PDF + consumo por talla",
      "Liquidación por corte y tickets de faltantes",
    ],
    ctaText: "Elegir Emprendedor",
    waMsg: "Hola, me interesa el plan Taller Emprendedor ($120.000 COP/mes) de CoreTextil.",
  },
  {
    name: "Marca Pro",
    price: "$280.000",
    period: "COP / mes",
    highlight: true,
    badge: "MÁS ELEGIDO",
    desc: "Telemetría industrial en tiempo real para marcas con producción constante.",
    features: [
      "Hasta 10 talleres satélites conectados",
      "Visor 2D en vivo + tablero Mi Red completo",
      "Reportes contables consolidados (12 meses)",
      "Soporte preferencial por WhatsApp",
    ],
    ctaText: "Escalar con Marca Pro",
    waMsg: "Hola, quiero implementar CoreTextil Marca Pro ($280.000 COP/mes) en mi empresa textil.",
  },
  {
    name: "Planta Industrial",
    price: "$550.000",
    period: "COP / mes",
    highlight: false,
    badge: "ESCALA ILIMITADA",
    desc: "Operación multi-taller sin techos para fábricas y comercializadoras.",
    features: [
      "Talleres satélites ilimitados",
      "API v1 + integraciones empresariales",
      "Analítica de márgenes y rendimiento por lote",
      "Onboarding dedicado para todo tu equipo",
    ],
    ctaText: "Solicitar Plan Planta",
    waMsg: "Hola, necesito información del plan Planta Industrial ($550.000 COP/mes) de CoreTextil.",
  },
];

export default function CoreTextilPitchPage() {
  const [audience, setAudience] = useState<"marcas" | "satelites">("marcas");
  const [slideIdx, setSlideIdx] = useState(0);

  const activeFeatures = audience === "marcas" ? BRAND_FEATURES : SATELLITE_FEATURES;
  const currentSlide = PITCH_SLIDES[slideIdx];

  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + PITCH_SLIDES.length) % PITCH_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % PITCH_SLIDES.length);

  const handleSharePitch = async (platform: "native" | "copy" | "whatsapp" | "facebook" | "x" | "telegram") => {
    const shareUrl = `${window.location.origin}/es/coretextil`;
    const shareText =
      "🧵 CoreTextil IA — Producción Textil con IA en tiempo real (ADN de prenda con foto, atados QR, simulador de rentabilidad CFI y nómina a 1 clic). Marcas: 60 días gratis · Talleres satélite: Gratis para siempre.";

    if (platform === "native") {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        try {
          await navigator.share({
            title: "CoreTextil SaaS — Pitch Oficial Neural Nexus",
            text: shareText,
            url: shareUrl,
          });
          return;
        } catch (err) {
          if (err instanceof Error && err.name === "AbortError") return;
        }
      }
      const copied = await copyToClipboard(shareUrl);
      if (copied) toast.success("Enlace del Pitch CoreTextil copiado");
      else toast.error("No se pudo copiar el enlace");
      return;
    }

    if (platform === "copy") {
      const copied = await copyToClipboard(shareUrl);
      if (copied) toast.success("Enlace del Pitch CoreTextil copiado al portapapeles");
      else toast.error("No se pudo copiar el enlace");
      return;
    }

    const targetUrl = shareToSocial(platform, shareUrl, shareText);
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-emerald-500/20 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-neon-blue/20 blur-[140px] rounded-full animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl relative z-10">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-14">
          <Badge
            variant="outline"
            className="border-emerald-400/50 text-emerald-400 px-4 py-1.5 font-orbitron tracking-[0.2em] bg-emerald-500/10 uppercase text-[10px]"
          >
            <Scissors className="h-3.5 w-3.5 mr-2 inline" />
            CoreTextil SaaS • Producto Estrella Neural Nexus
          </Badge>

          <div className="flex flex-wrap items-center gap-2.5">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full border-cyan-400/35 text-cyan-300 hover:bg-cyan-500/10 font-orbitron text-xs gap-1.5"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Compartir
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => handleSharePitch("native")}>
                  Compartir (Apps del dispositivo)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("copy")}>
                  Copiar enlace del Pitch
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("whatsapp")}>
                  WhatsApp
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("facebook")}>
                  Facebook
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("x")}>
                  Compartir en X
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("telegram")}>
                  Telegram
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full border-white/15 hover:border-emerald-400/50 font-orbitron text-xs"
            >
              <Link href="/neural-sites">
                <Zap className="h-3.5 w-3.5 mr-1.5 text-neon-blue" />
                Ver Neural Sites
              </Link>
            </Button>
            <Button
              asChild
              size="sm"
              className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold font-orbitron text-xs"
            >
              <a href={CORETEXTIL_APP_URL} target="_blank" rel="noopener noreferrer">
                Abrir CoreTextil App
                <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
              </a>
            </Button>
          </div>
        </header>

        {/* Hero */}
        <section className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-2 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.25)]">
              <Image
                src="https://coretextil.vercel.app/logo.png"
                alt="CoreTextil SaaS"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-orbitron mb-6 tracking-tight leading-tight"
          >
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-neon-blue bg-clip-text text-transparent">
              Producción Textil con IA que se ve en vivo.
            </span>
          </motion.h1>

          <p className="text-lg md:text-2xl text-muted-foreground max-w-4xl mx-auto font-light leading-relaxed mb-10">
            El sistema operativo SaaS que conecta <strong className="text-foreground font-medium">marcas, mesas de corte, talleres satélites y operarios</strong> en tiempo real con ADN de prenda por visión artificial, atados QR y liquidación anti-fraude. Nacido en Cúcuta para Colombia y LATAM.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-bold px-8 shadow-[0_0_25px_rgba(16,185,129,0.4)]"
            >
              <a href={CORETEXTIL_APP_URL} target="_blank" rel="noopener noreferrer">
                Probar Piloto Gratis (60 Días)
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/10 px-8"
            >
              <a
                href={`${WHATSAPP_BASE}?text=${encodeURIComponent("Hola Wily y Beatriz, vi el Pitch de CoreTextil en Portal Neural Nexus y quiero agendar una demo.")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="mr-2 h-5 w-5" />
                Agendar Demo por WhatsApp
              </a>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-cyan-400/35 text-cyan-300 hover:bg-cyan-500/10 px-7 gap-2"
                >
                  <Share2 className="h-5 w-5" />
                  Compartir Pitch
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-56">
                <DropdownMenuItem onClick={() => handleSharePitch("native")}>
                  Compartir (Apps del dispositivo)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("copy")}>
                  Copiar enlace del Pitch
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("whatsapp")}>
                  WhatsApp
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("facebook")}>
                  Facebook
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("x")}>
                  Compartir en X
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSharePitch("telegram")}>
                  Telegram
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </section>

        {/* Official Pitch Video + Interactive 12-Slide Pitch Deck */}
        <section className="mb-24 space-y-12">
          <div className="text-center">
            <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-400/30 mb-3 font-mono">
              <PlayCircle className="h-3.5 w-3.5 mr-1.5 inline" />
              VIDEO PITCH & DECK OFICIAL
            </Badge>
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold">
              CoreTextil: Conectando la Industria Confeccionista en LATAM
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Video Player */}
            <Card className="overflow-hidden bg-black/60 border-emerald-500/20 shadow-2xl">
              <div className="aspect-video w-full bg-black relative">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="https://coretextil.vercel.app/pitch_deck/slide_1.webp"
                  className="w-full h-full object-contain"
                >
                  <source src={CORETEXTIL_VIDEO_URL} type="video/mp4" />
                </video>
              </div>
              <div className="p-5 flex items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <p className="font-orbitron text-sm font-bold text-white">Pitch Audiovisual Oficial</p>
                  <p className="text-xs text-muted-foreground">Visión completa de trazabilidad textil con IA</p>
                </div>
                <Badge variant="outline" className="border-emerald-400/40 text-emerald-300 font-mono text-[10px]">
                  HD • LATAM
                </Badge>
              </div>
            </Card>

            {/* Interactive 12-Slide Deck */}
            <Card className="overflow-hidden bg-black/60 border-neon-blue/20 shadow-2xl">
              <div className="aspect-video w-full bg-zinc-950 relative">
                <Image
                  src={currentSlide.url}
                  alt={`CoreTextil Pitch Deck - ${currentSlide.label}`}
                  fill
                  className="object-contain"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={prevSlide}
                  aria-label="Lámina anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={nextSlide}
                  aria-label="Siguiente lámina"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-5 flex items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <p className="font-orbitron text-sm font-bold text-white">Pitch Deck Interactivo</p>
                  <p className="text-xs text-muted-foreground">{currentSlide.label} • Navega con las flechas</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {PITCH_SLIDES.map((s, i) => (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      aria-label={`Ir a lámina ${s.index}`}
                      className={`h-2 rounded-full transition-all ${
                        i === slideIdx ? "w-5 bg-emerald-400" : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* 22 Live App Videos Horizontal Carousel (Cloudflare R2) */}
        <CoreTextilVideoCarousel />

        {/* Dual Audience Switch: Marcas vs Talleres Satélite */}
        <section className="mb-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">
              Un Ecosistema, Dos Soluciones Exactas
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Selecciona tu perfil en la cadena de confección para ver cómo CoreTextil elimina pérdidas desde el primer corte.
            </p>

            <div className="inline-flex p-1.5 rounded-full bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setAudience("marcas")}
                className={`px-6 py-2.5 rounded-full text-sm font-orbitron font-bold transition-all ${
                  audience === "marcas"
                    ? "bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                    : "text-muted-foreground hover:text-white"
                }`}
              >
                <Factory className="h-4 w-4 inline mr-2" />
                Marcas y Diseñadores
              </button>
              <button
                type="button"
                onClick={() => setAudience("satelites")}
                className={`px-6 py-2.5 rounded-full text-sm font-orbitron font-bold transition-all ${
                  audience === "satelites"
                    ? "bg-cyan-400 text-black shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                    : "text-muted-foreground hover:text-white"
                }`}
              >
                <Scissors className="h-4 w-4 inline mr-2" />
                Talleres Satélite y Operarios
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeFeatures.map((item, idx) => (
              <Card
                key={idx}
                className="p-7 bg-card/30 backdrop-blur-xl border-white/10 hover:border-emerald-400/40 transition-all group"
              >
                <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <item.icon className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-orbitron font-bold mb-2.5 text-white">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Before vs After Comparison */}
        <section className="mb-24">
          <div className="text-center mb-10">
            <Badge className="bg-neon-blue/15 text-neon-blue border-neon-blue/30 mb-3 font-mono">
              IMPACTO INMEDIATO EN PLANTA
            </Badge>
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold">
              Confección Tradicional vs. CoreTextil IA
            </h2>
          </div>

          <Card className="overflow-hidden border-white/10 bg-black/40">
            <div className="grid grid-cols-1 md:grid-cols-2 bg-white/5 border-b border-white/10 font-orbitron text-xs uppercase tracking-wider">
              <div className="p-4 text-red-400">Sin CoreTextil (Ceguera Operativa)</div>
              <div className="p-4 text-emerald-400 border-t md:border-t-0 md:border-l border-white/10">
                Con CoreTextil (Control Total en Vivo)
              </div>
            </div>
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-2 border-b border-white/5 last:border-b-0 text-sm"
              >
                <div className="p-4 text-muted-foreground">{row.before}</div>
                <div className="p-4 text-white font-medium border-t md:border-t-0 md:border-l border-white/5 bg-emerald-500/[0.03] flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{row.after}</span>
                </div>
              </div>
            ))}
          </Card>
        </section>

        {/* Pricing Section: Marcas + Satélites */}
        <section className="mb-24" id="planes-coretextil">
          <div className="text-center mb-12">
            <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-400/30 mb-3 font-mono">
              INVERSIÓN TRANSPARENTE (COP)
            </Badge>
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-3">
              Planes para Marcas y Talleres Principales
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Una sola orden mal liquidada o dos atados perdidos cuestan más que tu suscripción mensual. Empieza con 60 días gratis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {BRAND_PLANS.map((plan) => (
              <Card
                key={plan.name}
                className={`p-6 flex flex-col justify-between bg-card/30 backdrop-blur-xl transition-all ${
                  plan.highlight
                    ? "border-emerald-400/70 shadow-[0_0_30px_rgba(16,185,129,0.2)] scale-[1.01]"
                    : "border-white/10 hover:border-emerald-400/30"
                }`}
              >
                <div>
                  <Badge
                    variant="outline"
                    className={`mb-4 text-[10px] font-mono ${
                      plan.highlight
                        ? "border-emerald-400 text-emerald-300 bg-emerald-500/15"
                        : "border-white/20 text-muted-foreground"
                    }`}
                  >
                    {plan.badge}
                  </Badge>
                  <h3 className="text-xl font-orbitron font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-3">
                    <span className="text-3xl font-bold font-orbitron text-emerald-300">{plan.price}</span>
                    <span className="text-xs text-muted-foreground ml-1.5">{plan.period}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-5 leading-relaxed">{plan.desc}</p>
                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="text-xs text-white/85 flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  className={`w-full rounded-full font-orbitron text-xs ${
                    plan.highlight
                      ? "bg-emerald-500 hover:bg-emerald-400 text-black font-bold"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  <a
                    href={`${WHATSAPP_BASE}?text=${encodeURIComponent(plan.waMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {plan.ctaText}
                  </a>
                </Button>
              </Card>
            ))}
          </div>

          {/* Satellite Plans Highlight */}
          <Card className="p-8 bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-neon-blue/10 border-cyan-400/30">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-2 space-y-2">
                <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-400/30 font-mono text-[10px]">
                  <Sparkles className="h-3 w-3 mr-1 inline" />
                  PARA TALLERES SATÉLITE DE ENSAMBLE
                </Badge>
                <h3 className="text-2xl font-orbitron font-bold text-white">
                  Satélite Monomarca: $0 COP — Gratis para siempre
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Si confeccionas para una marca en CoreTextil, usas todo el sistema en tu Android sin pagar un peso (escáner QR, cuadrilla, simulador CFI, tickets y nómina). ¿Trabajas con 2 o más marcas? Activa <strong className="text-cyan-300">Satélite Pro por $50.000 COP/mes</strong> ($450.000 COP/año).
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <Button
                  asChild
                  className="rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold font-orbitron text-xs"
                >
                  <a href={CORETEXTIL_APP_URL} target="_blank" rel="noopener noreferrer">
                    Entrar Gratis como Satélite
                    <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/10 font-orbitron text-xs"
                >
                  <a
                    href={`${WHATSAPP_BASE}?text=${encodeURIComponent("Hola, tengo un taller satélite y quiero activar CoreTextil.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Hablar con Soporte
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Ecosystem Footer CTA */}
        <footer className="text-center py-14 border-t border-white/10">
          <p className="font-orbitron text-[10px] tracking-[0.25em] uppercase text-emerald-400 mb-3">
            Ecosistema Industrial Neural Nexus
          </p>
          <h2 className="text-2xl md:text-3xl font-orbitron font-bold mb-6">
            ¿Listo para ver tu confección en tiempo real?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8"
            >
              <a href={CORETEXTIL_APP_URL} target="_blank" rel="noopener noreferrer">
                Ir a CoreTextil.vercel.app
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 hover:border-neon-purple/50"
            >
              <Link href="/pitch">Ver Pitch Técnico Neural Nexus</Link>
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}
