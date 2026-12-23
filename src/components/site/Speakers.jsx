import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SPEAKERS } from "@/lib/event-data";
import SectionHeading from "@/components/site/SectionHeading";

export default function Speakers({ preview = false }) {
  const [activeSpeaker, setActiveSpeaker] = useState(0);

  useEffect(() => {
    if (!preview || SPEAKERS.length <= 1) return undefined;

    const interval = window.setInterval(() => {
      setActiveSpeaker((current) => (current + 1) % SPEAKERS.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [preview]);

  const goToPrevious = () =>
    setActiveSpeaker((current) => (current - 1 + SPEAKERS.length) % SPEAKERS.length);
  const goToNext = () =>
    setActiveSpeaker((current) => (current + 1) % SPEAKERS.length);

  const visibleSpeakers = preview ? [SPEAKERS[activeSpeaker]] : SPEAKERS;

  return (
    <section id="palestrantes" className="scroll-mt-24 border-t border-ink/10 bg-concrete/45">
      {preview && (
        <style>{`@keyframes speakerFade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      )}
      <div className="mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 md:py-24">
        <SectionHeading
          index="03"
          eyebrow="Palestrantes"
          title="Quem sobe ao palco do CivilTec."
          description={
            visibleSpeakers.length
              ? "Conheça os profissionais confirmados para compartilhar conhecimento e experiência no CivilTec 2027."
              : preview
                ? "Conheça alguns dos profissionais que estarão no congresso. Acesse a página de palestrantes para conferir os perfis e novidades."
                : "Os nomes, perfis e temas das palestras serão divulgados em breve."
          }
          action={
            <Link
              to="/palestrantes"
              className="label-mono inline-flex items-center gap-2 self-start border-b border-ink/30 pb-1 text-ink transition hover:border-signal hover:text-ink/70 md:self-end"
            >
              Ver todos os palestrantes
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        {visibleSpeakers.length > 0 ? (
          <div className="mt-10 flex flex-col gap-6">
            {visibleSpeakers.map((speaker, index) => (
              <article
                key={speaker.id}
                className={`grid w-full max-w-[920px] overflow-hidden border border-ink/15 bg-card shadow-sm md:grid-cols-[minmax(260px,360px)_1fr] ${preview ? "motion-safe:animate-[speakerFade_700ms_cubic-bezier(0.22,1,0.36,1)]" : ""}`}
              >
                <div className="relative min-h-[300px] bg-[#e8e5df] md:min-h-[420px]">
                  <img
                    src={speaker.image || "/brand/speaker-placeholder.svg"}
                    alt={`Retrato de ${speaker.name}`}
                    className={`absolute inset-0 h-full w-full object-cover object-top ${speaker.id === "cicero-fellipe-diniz-de-santana" ? "scale-[1.12] origin-top" : ""}` }
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (!image.dataset.fallback) {
                        image.dataset.fallback = "true";
                        image.src = "/brand/speaker-placeholder.svg";
                      } else {
                        image.src = "/brand/speaker-placeholder.svg";
                      }
                    }}
                  />
                </div>
                <div className="relative flex flex-col justify-center p-7 sm:p-9 md:p-12">
                  <div className="mb-7 flex items-center gap-3">
                    <span className="h-px w-8 bg-signal" />
                    <p className="label-mono text-[10px] tracking-[0.22em] text-ink/45">
                      CIVILTEC 2027 <span className="mx-1 text-signal">/</span> PALESTRANTE {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>

                  <h3 className="font-heading text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl lg:text-[2.7rem]">
                    {speaker.name}
                  </h3>

                  <p className="mt-4 max-w-md text-lg font-medium leading-snug text-ink/75">
                    {speaker.role}
                  </p>
                  <p className="mt-2 text-sm font-medium tracking-wide text-ink/45">
                    {speaker.org}
                  </p>

                  {speaker.status && (
                    <div className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-signal/40 bg-signal/10 px-3.5 py-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/75">
                        {speaker.status}
                      </span>
                    </div>
                  )}

                  <div className="my-7 h-px w-full max-w-md bg-ink/10" />

                  {speaker.credentials && (
                    <p className="max-w-lg text-[15px] font-semibold leading-relaxed text-ink/80">
                      {speaker.credentials}
                    </p>
                  )}
                  {speaker.bio && (
                    <p className="mt-3 max-w-lg text-sm leading-[1.85] text-ink/60">
                      {speaker.bio}
                    </p>
                  )}
                </div>
              </article>
            ))}
            {preview && SPEAKERS.length > 1 && (
              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-2" aria-label="Selecionar palestrante">
                  {SPEAKERS.map((speaker, index) => (
                    <button
                      key={speaker.id}
                      type="button"
                      onClick={() => setActiveSpeaker(index)}
                      aria-label={`Mostrar ${speaker.name}`}
                      aria-current={activeSpeaker === index ? "true" : undefined}
                      className={`h-2 rounded-full transition-all ${activeSpeaker === index ? "w-8 bg-signal" : "w-2 bg-ink/20 hover:bg-ink/45"}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={goToPrevious} aria-label="Palestrante anterior" className="flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition hover:border-signal hover:bg-signal/10">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button type="button" onClick={goToNext} aria-label="Próximo palestrante" className="flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition hover:border-signal hover:bg-signal/10">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-12">
            <div className="mb-7 text-center">
              <p className="label-mono text-ink/45">CivilTec · 2027</p>
              <h3 className="mt-3 font-heading text-xl font-extrabold text-ink">Palestrantes em breve</h3>
              <p className="mt-2 text-sm text-ink/55">As fotos e informações oficiais serão adicionadas em breve.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
              {(preview ? [1, 2] : [1, 2, 3]).map((item) => (
                <article key={item} className="overflow-hidden border border-ink/15 bg-[#171715] shadow-sm">
                  <img src="/brand/speaker-placeholder.svg" alt="Silhueta ilustrativa de um futuro palestrante" className="aspect-[4/4.5] w-full object-cover" />
                  <div className="bg-[#171715] p-4 text-center">
                    <p className="label-mono text-signal">Palestrante {String(item).padStart(2, "0")}</p>
                    <p className="mt-2 text-sm font-semibold text-white">Em breve</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
