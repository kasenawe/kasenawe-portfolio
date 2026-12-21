import { useState } from "react";
import type { Language } from "../types/portfolio";
import "./AiWorkflow.css";

const copy = {
  es: {
    title: "Desarrollo de software asistido por IA",
    intro: "Trabajo con especificaciones (Spec-Driven Development, SDD) y coordino agentes de IA para planificar, implementar y revisar cambios. Yo defino los criterios de aceptación y decido qué pasa a pruebas.",
    project: "PSICOAPOYO · En desarrollo",
    example: "Cómo digitalizo una evaluación clínica",
    flow: "Etapas del flujo multiagente",
    steps: [
      ["Especificación", "Defino qué campos necesita la evaluación, qué respuestas son obligatorias y qué roles pueden consultar los resultados."],
      ["Trabajo multiagente", "Distribuyo el trabajo entre agentes de planificación, implementación y revisión. Comparten la misma especificación para que pueda comparar la propuesta con los cambios en el código."],
      ["Revisión humana", "Reviso los cambios y las pruebas automatizadas. Verifico, por ejemplo, que un usuario sin el rol adecuado no pueda acceder a una evaluación."],
      ["Validación en staging", "Pruebo el formulario en un entorno de pruebas y documento los cambios. La revisión del contenido clínico queda a cargo de la profesional responsable."],
    ],
    tools: "Herramientas de trabajo",
  },
  en: {
    title: "AI-assisted software development",
    intro: "I use Spec-Driven Development (SDD) and coordinate AI agents to plan, implement and review changes. I define acceptance criteria and decide which changes move on to testing.",
    project: "PSICOAPOYO · In development",
    example: "How I digitize a clinical assessment",
    flow: "Multi-agent workflow stages",
    steps: [
      ["Specification", "I define the fields each assessment needs, which responses are required and which roles can view the results."],
      ["Multi-agent workflow", "I assign planning, implementation and review to separate agents. They share a specification so I can compare the proposed approach with the actual code changes."],
      ["Human review", "I review the changes and automated tests. For example, I check that a user without the required role cannot access an assessment."],
      ["Staging validation", "I test the form in staging and document the changes. The clinician responsible for the assessment reviews its clinical content."],
    ],
    tools: "Tools I use",
  },
};

export function AiWorkflow({ language }: { language: Language }) {
  const t = copy[language];
  const [active, setActive] = useState(0);
  return (
    <section id="ai" className="content-section ai-workflow" aria-labelledby="ai-title">
      <h2 id="ai-title">{t.title}</h2>
      <p>{t.intro}</p>
      <div className="ai-example">
        <span>{t.project}</span>
        <h3>{t.example}</h3>
        <div className="ai-flow" role="group" aria-label={t.flow}>
          {t.steps.map(([name], i) => (
            <button type="button" key={i} aria-controls="ai-detail"
              aria-pressed={active === i} onClick={() => setActive(i)}>
              {name}
            </button>
          ))}
        </div>
        <div id="ai-detail" aria-live="polite" aria-atomic="true">
          <p key={active}>{t.steps[active][1]}</p>
        </div>
      </div>
      <p className="ai-tools"><strong>{t.tools}</strong> ChatGPT · Codex · Cursor · GitHub Copilot · OpenCode · Notion</p>
    </section>
  );
}
