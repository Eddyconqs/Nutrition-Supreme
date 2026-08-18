import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import { ValueCard } from "@/components/ui/ValueCard";
import { LinkButton } from "@/components/ui/Button";
import { ContactForm } from "@/components/ContactForm";

const services = [
  {
    title: "Suppléments sportifs",
    description:
      "Protéines, créatine, pré-entraînement et récupération — sélection encadrée par nos coachs.",
  },
  {
    title: "Suppléments naturels",
    description: "Vitamines, minéraux et produits naturels pour la santé au quotidien.",
  },
  {
    title: "Coaching personnalisé",
    description: "Plans d'entraînement et de nutrition adaptés à vos objectifs, ajustés au fil du suivi.",
  },
  {
    title: "Suivi de progression",
    description: "Mesures régulières — poids, % de gras global et par zone — consignées à chaque rencontre.",
  },
];

const coachs = [
  {
    name: "Frédéric Mayer",
    role: "Entraîneur & conseiller en nutrition sportive",
  },
  {
    name: "Marie-Josée Hétu",
    role: "Entraîneure & conseillère en nutrition sportive",
  },
];

export default function Home() {
  return (
    <>
      <PublicHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-40 pb-24 px-6">
          <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
            <div>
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

            <ValueCard
              title="Fiche de suivi"
              subtitle="Exemple — mesure du 12 août 2026"
              rows={[
                { label: "Poids", value: "78.4", unit: "kg", emphasis: true },
                { label: "% de gras global", value: "16.2", unit: "%" },
                { label: "Abdomen", value: "18.2", unit: "mm" },
                { label: "Cuisse", value: "15.4", unit: "mm" },
                { label: "Triceps", value: "12.1", unit: "mm" },
              ]}
              footnote="Mesures prises et consignées par votre coach à chaque rencontre."
            />
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-graphite py-24 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="label-heading text-3xl mb-12">Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-steel-dim/40">
              {services.map((service) => (
                <div key={service.title} className="bg-graphite p-6">
                  <h3 className="label-heading text-lg">{service.title}</h3>
                  <p className="text-steel text-sm mt-3">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coachs */}
        <section id="coachs" className="py-24 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="label-heading text-3xl mb-12">Vos coachs</h2>
            <div className="grid sm:grid-cols-2 gap-px bg-steel-dim/40">
              {coachs.map((coach) => (
                <div key={coach.name} className="bg-ink p-8 border border-steel-dim/40">
                  <p className="label-heading text-2xl">{coach.name}</p>
                  <p className="text-steel mt-2">{coach.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Suivi */}
        <section id="suivi" className="bg-graphite py-24 px-6">
          <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="label-heading text-3xl mb-6">Un suivi lisible comme une étiquette</h2>
              <p className="text-steel text-lg">
                Chaque mesure — poids, pourcentage de gras global et par zone — est consignée par
                votre coach à chaque rencontre, pour suivre votre progression dans le temps.
              </p>
              <LinkButton href="#contact" variant="secondary" className="mt-8">
                En savoir plus
              </LinkButton>
            </div>

            <ValueCard
              title="Historique — 3 dernières mesures"
              rows={[
                { label: "12 août 2026", value: "78.4 kg", emphasis: true },
                { label: "15 juillet 2026", value: "79.1 kg" },
                { label: "17 juin 2026", value: "80.0 kg" },
              ]}
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 px-6">
          <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-start">
            <div>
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
