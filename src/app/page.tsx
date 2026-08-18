import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import { ValueCard } from "@/components/ui/ValueCard";
import { ScanValueCard } from "@/components/ui/ScanValueCard";
import { Sparkline } from "@/components/ui/Sparkline";
import { LinkButton } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/LogoMark";
import { ContactForm } from "@/components/ContactForm";

const services = [
  {
    code: "LOT SUP–01",
    title: "Suppléments sportifs",
    description:
      "Protéines, créatine, pré-entraînement et récupération — sélection encadrée par nos coachs.",
  },
  {
    code: "LOT SUP–02",
    title: "Suppléments naturels",
    description: "Vitamines, minéraux et produits naturels pour la santé au quotidien.",
  },
  {
    code: "LOT SUP–03",
    title: "Coaching personnalisé",
    description: "Plans d'entraînement et de nutrition adaptés à vos objectifs, ajustés au fil du suivi.",
  },
  {
    code: "LOT SUP–04",
    title: "Suivi de progression",
    description: "Mesures régulières — poids, % de gras global et par zone — consignées à chaque rencontre.",
  },
];

const coachs = [
  {
    name: "Frédéric Mayer",
    rows: [
      { label: "Rôle", value: "Entraîneur & coach nutrition" },
      { label: "Spécialités", value: "Musculation, perte de gras" },
      { label: "Rendez-vous", value: "En boutique" },
    ],
  },
  {
    name: "Marie-Josée Hétu",
    rows: [
      { label: "Rôle", value: "Entraîneure & coach nutrition" },
      { label: "Spécialités", value: "Nutrition sportive, suivi" },
      { label: "Rendez-vous", value: "En boutique" },
    ],
  },
];

const weightHistory = [
  { date: "17 juin 2026", value: 80.0 },
  { date: "15 juillet 2026", value: 79.1 },
  { date: "12 août 2026", value: 78.4 },
];

export default function Home() {
  return (
    <>
      <PublicHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-40 pb-24 px-6">
          <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
            <div className="min-w-0">
              <LogoMark variant="full" shine priority className="w-40 md:w-48 mb-8" />
              <p className="label-heading text-steel text-sm mb-4">Sainte-Thérèse, QC</p>
              <h1 className="label-heading text-5xl md:text-6xl leading-[0.95]">
                La performance
                <br />
                se mesure.
              </h1>
              <p className="text-steel mt-6 max-w-md text-lg">
                Boutique de suppléments sportifs et naturels, coaching et suivi personnalisé avec
                Frédéric Mayer et Marie-Josée Hétu.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <LinkButton href="#contact" variant="primary">
                  Prendre rendez-vous
                </LinkButton>
                <LinkButton href="tel:4504340882" variant="secondary">
                  450-434-0882
                </LinkButton>
              </div>
            </div>

            <ScanValueCard
              title="Fiche de suivi"
              subtitle="Exemple — mesure du 12 août 2026"
              rows={[
                { label: "Poids", target: 78.4, unit: "kg", emphasis: true },
                { label: "% de gras global", target: 16.2, unit: "%" },
                { label: "Abdomen", target: 18.2, unit: "mm" },
                { label: "Cuisse", target: 15.4, unit: "mm" },
                { label: "Triceps", target: 12.1, unit: "mm" },
              ]}
              footnote="Mesures prises et consignées par votre coach à chaque rencontre."
            />
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 px-6">
          <div className="mx-auto max-w-4xl">
            <h2 className="label-heading text-3xl mb-12">Services</h2>

            <div className="border-2 border-bone bg-graphite">
              <div className="border-b-4 border-bone px-6 pt-4 pb-3">
                <h3 className="label-heading text-xl">Ce que vous obtenez</h3>
                <p className="data-mono text-xs text-steel mt-1">Boutique + coaching, sous un même toit</p>
              </div>

              <div>
                {services.map((service, i) => (
                  <div
                    key={service.code}
                    className={`px-6 py-6 ${i !== services.length - 1 ? "border-b border-steel-dim/60" : ""}`}
                  >
                    <p className="data-mono text-xs text-steel mb-2">{service.code}</p>
                    <h4 className="label-heading text-lg">{service.title}</h4>
                    <p className="text-steel text-sm mt-2 max-w-md">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Coachs */}
        <section id="coachs" className="bg-graphite py-24 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="label-heading text-3xl mb-12">Vos coachs</h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {coachs.map((coach) => (
                <ValueCard key={coach.name} title={coach.name} rows={coach.rows} />
              ))}
            </div>
          </div>
        </section>

        {/* Suivi */}
        <section id="suivi" className="py-24 px-6">
          <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
            <div className="min-w-0">
              <h2 className="label-heading text-3xl mb-6">Un suivi lisible comme une étiquette</h2>
              <p className="text-steel text-lg">
                Chaque mesure — poids, pourcentage de gras global et par zone — est consignée par
                votre coach à chaque rencontre, pour suivre votre progression dans le temps.
              </p>
              <LinkButton href="#contact" variant="secondary" className="mt-8">
                Nous écrire
              </LinkButton>
            </div>

            <ValueCard
              title="Historique — 3 dernières mesures"
              subtitle={
                <span className="inline-flex items-center gap-3">
                  <Sparkline values={weightHistory.map((m) => m.value)} className="text-ink" />
                  <span className="sr-only">
                    Tendance : poids passé de {weightHistory[0].value.toFixed(1)} kg à{" "}
                    {weightHistory[weightHistory.length - 1].value.toFixed(1)} kg sur les 3 dernières mesures.
                  </span>
                </span>
              }
              rows={weightHistory
                .slice()
                .reverse()
                .map((m, i) => ({
                  label: m.date,
                  value: `${m.value.toFixed(1)} kg`,
                  emphasis: i === 0,
                }))}
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-graphite py-24 px-6">
          <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-start">
            <div className="min-w-0">
              <h2 className="label-heading text-3xl mb-6">Prendre rendez-vous</h2>
              <p className="text-steel text-lg">
                Appelez la boutique ou écrivez-nous — un membre de l&apos;équipe vous répondra pour
                fixer votre prochain rendez-vous avec Frédéric ou Marie-Josée.
              </p>
              <p className="data-mono text-2xl mt-8">450-434-0882</p>
              <p className="text-steel mt-2">Sainte-Thérèse, QC</p>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
