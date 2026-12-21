import type { Language } from "../types/portfolio";

const infrastructure = {
  es: {
    title: "Infraestructura IT y operaciones",
    intro: "Once años en L’Oréal South Hub (Uruguay, Argentina y Chile), combinando soporte técnico, administración de sistemas, redes, continuidad operativa y coordinación regional.",
    period: "L’Oréal South Hub · 2011–2022",
    stats: [["11", "años en L’Oréal"], ["3", "países"], ["12", "técnicos coordinados (aprox.)"]],
    areas: [
      { title: "Servidores e identidad", tech: "Windows Server · Active Directory · GPO", text: "Administración de usuarios, grupos, permisos NTFS, DNS, DHCP, servicios, actualizaciones y revisión de eventos. Experiencia administrando DNS durante aproximadamente cinco años." },
      { title: "Redes corporativas", tech: "Cisco · Switches · Routers · WLC · ACS", text: "Administración de equipamiento de red, conectividad y resolución de incidentes en entornos corporativos." },
      { title: "Virtualización y almacenamiento", tech: "VMware vCenter/vSphere · Storage · NAS", text: "Administración operativa de máquinas virtuales existentes, snapshots puntuales y soporte de almacenamiento corporativo." },
      { title: "Respaldos y recuperación", tech: "Veeam Backup & Replication", text: "Configuración y monitoreo de trabajos de backup, diagnóstico de errores, restauración de archivos y seguimiento de trabajos de replicación existentes." },
      { title: "Gestión de servicios IT", tech: "ServiceNow ITSM · Problem Management · RCA · Asset Management", text: "Implementación regional de ServiceNow: configuración funcional, definición de procesos y pruebas. Liderazgo del proyecto de Problem Management para incorporar RCA; implementación y administración de Asset Management." },
      { title: "Soporte y coordinación regional", tech: "Uruguay · Argentina · Chile", text: "Soporte avanzado a usuarios, hardware y aplicaciones; coordinación de un equipo regional de aproximadamente 12 técnicos durante la etapa de liderazgo." },
    ],
    experienceTitle: "Experiencia aplicada",
    cases: [
      { title: "Administración de DNS", body: "Durante aproximadamente cinco años administré DNS en el entorno corporativo y trabajé con servicios Windows y resolución de problemas de conectividad." },
      { title: "Operación de respaldos", body: "Gestioné la consola de Veeam, revisé el estado de los trabajos, investigué errores y realicé restauraciones de archivos." },
      { title: "Implementación regional de ServiceNow", body: "Participé en la implementación de ServiceNow como nueva plataforma ITSM para Argentina, Chile y Uruguay, con configuración funcional, definición de procesos y pruebas. También participé en la implementación y administración de Asset Management." },
      { title: "Liderazgo de Problem Management y RCA", body: "Lideré el proyecto de implementación de Problem Management para incorporar el análisis de causa raíz (RCA) a los procesos de ITSM regionales." },
      { title: "Adopción de herramientas corporativas", body: "Acompañé la adopción de Office 365 y Microsoft Teams en sustitución de Office tradicional y Skype. También participé funcionalmente en OApass, una solución interna integrada para altas, bajas y modificaciones de empleados." },
    ],
    foundation: "Formación técnica en Sistemas Operativos y Redes y Electrónica Informática — Universidad ORT Uruguay.",
    cta: "Ver cómo complemento infraestructura con desarrollo",
  },
  en: {
    title: "IT Infrastructure & Operations",
    intro: "Eleven years at L’Oréal South Hub (Uruguay, Argentina and Chile), combining technical support, systems administration, networking, service continuity and regional coordination.",
    period: "L’Oréal South Hub · 2011–2022",
    stats: [["11", "years at L’Oréal"], ["3", "countries"], ["12", "technicians coordinated (approx.)"]],
    areas: [
      { title: "Servers & identity", tech: "Windows Server · Active Directory · GPO", text: "Administration of users, groups, NTFS permissions, DNS, DHCP, services and updates; event log review. Approximately five years of DNS administration experience." },
      { title: "Corporate networking", tech: "Cisco · Switches · Routers · WLC · ACS", text: "Network equipment administration, connectivity support and incident troubleshooting in corporate environments." },
      { title: "Virtualization & storage", tech: "VMware vCenter/vSphere · Storage · NAS", text: "Operational administration of existing virtual machines, occasional snapshots and corporate storage support." },
      { title: "Backup & recovery", tech: "Veeam Backup & Replication", text: "Backup job configuration and monitoring, troubleshooting, file restoration and monitoring of existing replication jobs." },
      { title: "IT service management", tech: "ServiceNow ITSM · Problem Management · RCA · Asset Management", text: "Regional ServiceNow rollout: functional configuration, process definition and testing. Led the Problem Management project to introduce RCA; contributed to Asset Management implementation and administration." },
      { title: "Support & regional coordination", tech: "Uruguay · Argentina · Chile", text: "Advanced support for users, hardware and applications; coordination of a regional team of approximately 12 technicians during my leadership period." },
    ],
    experienceTitle: "Applied experience",
    cases: [
      { title: "DNS administration", body: "For approximately five years, I administered DNS in the corporate environment and worked with Windows services and connectivity troubleshooting." },
      { title: "Backup operations", body: "I managed the Veeam console, monitored job status, investigated errors and performed file restorations." },
      { title: "Regional ServiceNow rollout", body: "I contributed to the rollout of ServiceNow as the new ITSM platform for Argentina, Chile and Uruguay, working on functional configuration, process definition and testing. I also contributed to Asset Management implementation and ongoing administration." },
      { title: "Problem Management leadership & RCA", body: "I led the Problem Management implementation project to introduce root cause analysis (RCA) into regional ITSM processes." },
      { title: "Corporate technology adoption", body: "I supported the adoption of Office 365 and Microsoft Teams, replacing traditional Office and Skype. I also contributed functionally to OApass, an internal integrated solution for employee onboarding, offboarding and changes." },
    ],
    foundation: "Technical qualifications in Operating Systems and Networks and Computer Electronics — Universidad ORT Uruguay.",
    cta: "See how I complement infrastructure with software development",
  },
} satisfies Record<Language, {
  title: string; intro: string; period: string; stats: string[][];
  areas: { title: string; tech: string; text: string }[];
  experienceTitle: string; cases: { title: string; body: string }[];
  foundation: string; cta: string;
}>;

export function InfrastructureSection({ language }: { language: Language }) {
  const copy = infrastructure[language];

  return (
    <section id="infrastructure" className="content-section infrastructure-section" aria-labelledby="infrastructure-title">
      <div className="infrastructure-intro">
        <p className="experience-period">{copy.period}</p>
        <h2 id="infrastructure-title">{copy.title}</h2>
        <p>{copy.intro}</p>
      </div>
      <dl className="experience-stats">
        {copy.stats.map(([value, label]) => (
          <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
        ))}
      </dl>
      <div className="infrastructure-grid">
        {copy.areas.map((area) => (
          <article className="infrastructure-card" key={area.title}>
            <h3>{area.title}</h3>
            <p className="infrastructure-tech">{area.tech}</p>
            <p>{area.text}</p>
          </article>
        ))}
      </div>
      <div className="infrastructure-cases">
        <h3>{copy.experienceTitle}</h3>
        {copy.cases.map((item) => (
          <details key={item.title} className="infrastructure-case">
            <summary>{item.title}</summary>
            <p>{item.body}</p>
          </details>
        ))}
      </div>
      <div className="infrastructure-footer">
        <p>{copy.foundation}</p>
        <a href="#projects">{copy.cta} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
