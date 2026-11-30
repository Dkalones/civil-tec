import { lazy, Suspense } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { MapPin, ArrowUpRight, MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import { EVENT, VENUE_TIPS } from "@/lib/event-data";
import SectionHeading from "@/components/site/SectionHeading";

const MapPanel = lazy(() => import("@/components/site/MapPanel"));

export default function Venue({ preview = false }) {
  return (
    <section id="local" className="border-t border-ink/10 bg-concrete/45">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 md:py-24">
        <SectionHeading
          index="07"
          eyebrow="Local do evento"
          title="Nosso ponto de encontro."
          description="O CivilTec acontece no Campus VIII da Universidade Estadual da Paraíba, em Araruna. Um espaço de ensino, pesquisa e troca de conhecimento."
        />

        {preview ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="relative overflow-hidden border border-ink/15 bg-concrete lg:col-span-7">
              <Image
                src={EVENT.images.venue}
                alt="Vista do Campus VIII da UEPB, em Araruna, com o bloco acadêmico e a área externa do campus"
                className="aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-[5/4]"
                fittingType="fill"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-7">
                <p className="label-mono text-white/75">Campus VIII · CCTS / UEPB</p>
                <p className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl">Araruna, Paraíba</p>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-ink/15 bg-card p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="label-mono text-ink/45">03 — 06 maio 2027</span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                  Conheça o campus que vai receber o congresso.
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-ink/65">
                  O Centro de Ciências, Tecnologia e Saúde da UEPB será o cenário dos encontros,
                  palestras e atividades do CivilTec. Estamos preparando a estrutura para receber
                  estudantes, profissionais e pesquisadores.
                </p>
                <p className="mt-5 flex items-start gap-2 text-[13px] leading-relaxed text-ink/65">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c79a12]" aria-hidden="true" />
                  {EVENT.address}
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  to="/local"
                  className="notch inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-5 py-3 font-heading text-[11px] font-bold uppercase tracking-[.13em] text-white transition hover:bg-ink/80"
                >
                  Conheça o local
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={EVENT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink/25 px-5 py-3 font-heading text-[11px] font-bold uppercase tracking-[.13em] text-ink transition hover:border-ink hover:bg-ink/5"
                >
                  Abrir no Maps
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden border border-ink/20 bg-concrete">
                <Image
                  src={EVENT.images.venue}
                  alt="Vista do Campus VIII da UEPB, em Araruna, com o bloco acadêmico e a área externa do campus"
                  className="aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-[5/4]"
                  fittingType="fill"
                />
                <span className="label-mono absolute left-3 top-3 bg-ink px-3 py-2 text-white/85">
                  Campus VIII · UEPB
                </span>
              </div>
              <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="flex items-start gap-2 text-[14px] text-ink/70">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  {EVENT.address}
                </p>
                <a href={EVENT.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 font-heading text-[11.5px] font-bold uppercase tracking-[0.12em] text-ink transition hover:text-ink/60">
                  Abrir no Maps <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="border border-ink/15 bg-card p-5 sm:p-6">
                <p className="label-mono text-ink/45">Localização</p>
                <h3 className="mt-3 font-heading text-xl font-bold text-ink">CCTS — UEPB, Campus VIII</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/65">
                  O Centro de Ciências, Tecnologia e Saúde está localizado em Araruna, no interior da Paraíba.
                  O campus será a sede das atividades presenciais do congresso.
                </p>
                <div className="mt-5 h-[260px] overflow-hidden border border-ink/15 sm:h-[320px]">
                  <ClientOnly fallback={<div className="h-full w-full bg-concrete" />}>
                    <Suspense fallback={<div className="h-full w-full bg-concrete" />}>
                      <MapPanel />
                    </Suspense>
                  </ClientOnly>
                </div>
              </div>

              <div className="border border-ink/15 bg-card p-5 sm:p-6">
                <p className="label-mono text-ink/45">Como chegar</p>
                <ul className="mt-4 space-y-4">
                  {VENUE_TIPS.map((tip) => (
                    <li key={tip.title}>
                      <p className="font-heading text-[13.5px] font-bold text-ink">{tip.title}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-ink/60">{tip.text}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-ink/15 bg-card p-5 sm:p-6">
                <p className="label-mono text-ink/45">Hospedagem e dúvidas</p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/70">
                  Informações complementares sobre hospedagem e orientações aos congressistas serão divulgadas pela organização.
                </p>
                <a href={EVENT.whatsappUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-heading text-[11.5px] font-bold uppercase tracking-[0.12em] text-ink transition hover:bg-ink hover:text-white">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Falar com a organização
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
