import { LogoMark } from "@/components/ui/LogoMark";

export function Footer() {
  return (
    <footer className="border-t border-steel-dim/60 bg-ink">
      <div className="mx-auto max-w-6xl px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <LogoMark variant="mark" className="w-32 mb-3" />
          <p className="text-steel text-sm max-w-xs">
            Suppléments sportifs et naturels, coaching et suivi personnalisé à Sainte-Thérèse.
          </p>
        </div>

        <div>
          <p className="label-heading text-sm text-steel-dim">Coordonnées</p>
          <p className="data-mono text-sm mt-2">450-434-0882</p>
          <p className="text-sm text-steel mt-1">Sainte-Thérèse, QC</p>
        </div>

        <div>
          <p className="label-heading text-sm text-steel-dim">Coachs</p>
          <p className="text-sm mt-2">Frédéric Mayer</p>
          <p className="text-sm">Marie-Josée Hétu</p>
        </div>
      </div>

      <div className="border-t border-steel-dim/40">
        <p className="mx-auto max-w-6xl px-6 py-4 text-xs text-steel-dim data-mono">
          © {new Date().getFullYear()} Nutrition Suprême. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
