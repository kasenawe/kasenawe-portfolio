import type { Copy } from "../types/portfolio";
import avatarImg from "../assets/avatar.png";

type Props = { hero: Copy["hero"] };

export function HeroSection({ hero }: Props) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-badge">{hero.badge}</p>
        <h1 id="hero-title">{hero.title}</h1>
        <p className="hero-subtitle">{hero.subtitle}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#infrastructure">{hero.ctaInfrastructure}</a>
          <a className="btn btn-secondary" href="#projects">{hero.ctaPrimary}</a>
          <a className="btn btn-secondary" href={`${import.meta.env.BASE_URL}resume/${hero.resumeFileName}`} target="_blank" rel="noreferrer">{hero.ctaResume}</a>
          <a className="btn btn-secondary" href="#contact">{hero.ctaSecondary}</a>
        </div>
      </div>
      <div className="hero-portrait">
        <img className="hero-avatar" src={avatarImg} alt={hero.title} />
      </div>
    </section>
  );
}
