import type { InjectionMachine } from "@/data/catalog";
import { formatMachineSpecification } from "@/lib/machineSpecifications";
import s from "./MachineSpecifications.module.css";

export default function MachineSpecifications({ machine, compact = false }: { machine: InjectionMachine; compact?: boolean }) {
  return (
    <dl className={s.specifications} data-compact={compact} aria-label={"Caractéristiques métriques de " + machine.name}>
      {machine.specifications.map((specification) => (
        <div key={specification.key}>
          <dt>{specification.label}</dt>
          <dd>{formatMachineSpecification(specification.value)} <span>{specification.unit}</span></dd>
        </div>
      ))}
    </dl>
  );
}
