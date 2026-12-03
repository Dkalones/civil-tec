import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SPEAKERS } from "@/lib/event-data";
import SectionHeading from "@/components/site/SectionHeading";

export default function Speakers({ preview = false }) {
  const visibleSpeakers = preview ? SPEAKERS.slice(0, 3) : SPEAKERS;

  return (
    <section id="palestrantes" className="scroll-mt-24 border-t border-ink/10 bg-concrete/45">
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
                className="grid w-full max-w-[920px] overflow-hidden border border-ink/15 bg-card shadow-sm md:grid-cols-[minmax(260px,360px)_1fr]"
              >
                <div className="relative min-h-[300px] bg-[#e8e5df] md:min-h-[420px]">
                  <img
                    src={speaker.image || "/brand/speaker-placeholder.svg"}
                    alt={`Retrato de ${speaker.name}`}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (!image.dataset.fallback) {
                        image.dataset.fallback = "true";
                        image.src = "/assets/palestrantes/marcelo%20fran%C3%A7a.jpeg";
                      } else {
                        image.src = "/brand/speaker-placeholder.svg";
                      }
                    }}
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10">
                  <p className="label-mono text-ink/45">CivilTec 2027 · Palestrante {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">{speaker.name}</h3>
                  <p className="mt-3 text-base text-ink/65">{speaker.role}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/55">{speaker.org}</p>
                  {speaker.status && (
                    <p className="mt-6 inline-flex w-fit border-l-2 border-signal pl-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/70">
                      {speaker.status}
                    </p>
                  )}
                  {speaker.credentials && <p className="mt-5 text-sm leading-relaxed text-ink/70">{speaker.credentials}</p>}
                  {speaker.bio && <p className="mt-3 text-sm leading-relaxed text-ink/65">{speaker.bio}</p>}
                </div>
              </article>
            ))}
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
