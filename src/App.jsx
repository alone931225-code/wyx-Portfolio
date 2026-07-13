import { useEffect, useMemo, useState } from "react";

const portfolioImages = Array.from(
  { length: 53 },
  (_, index) => `/assets/portfolio/${String(index + 1).padStart(2, "0")}.png`,
);

const motionImages = ["01.gif", "02.gif", "03.gif", "04.gif"].map(
  (name) => `/assets/motion/${name}`,
);

function useRoute() {
  const readRoute = () => window.location.hash.replace(/^#\/?/, "") || "home";
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [route]);

  return route;
}

function Header({ dark = false }) {
  return (
    <header className={`site-header ${dark ? "site-header--dark" : ""}`}>
      <a className="wordmark" href="#/" aria-label="返回首页">
        <span>WYX</span>
        <small>UI DESIGNER</small>
      </a>
      <nav aria-label="主导航">
        <a href="#works">作品</a>
      </nav>
    </header>
  );
}

function ProjectCard({ index, title, category, year, href, image, motion = false }) {
  return (
    <article className="project-card">
      <a className="project-card__link" href={href} aria-label={`查看${title}`}>
        <div className={`project-card__media ${motion ? "project-card__media--motion" : ""}`}>
          <img src={image} alt="" loading="eager" />
          <span className="project-card__number" aria-hidden="true">0{index}</span>
        </div>
        <div className="project-card__meta">
          <div>
            <p>{category}</p>
            <h3>{title}</h3>
          </div>
          <p className="project-card__year">{year}</p>
        </div>
      </a>
    </article>
  );
}

function Home() {
  return (
    <div className="home-page">
      <Header />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">PORTFOLIO · 2026</p>
          <h1 id="hero-title">
            <span>让复杂的产品</span>
            <span>变得清晰、自然。</span>
          </h1>
          <div className="hero__footer">
            <p>王亚星，UI 设计师</p>
            <p>专注产品体验、视觉系统与动效表达</p>
          </div>
        </section>

        <section className="works" id="works" aria-labelledby="works-title">
          <div className="section-heading">
            <h2 id="works-title">精选作品</h2>
            <p>02 PROJECTS</p>
          </div>
          <div className="project-grid">
            <ProjectCard
              index={1}
              title="2026 UI 设计作品集"
              category="APP · PC · VISUAL"
              year="2026"
              href="#/portfolio"
              image="/assets/portfolio/01.png"
            />
            <ProjectCard
              index={2}
              title="工作中的部分动效"
              category="UI MOTION · INTERACTION"
              year="2026"
              href="#/motion"
              image="/assets/motion/封面.gif"
              motion
            />
          </div>
        </section>
      </main>
      <footer className="home-footer">
        <p>UI DESIGN · PRODUCT EXPERIENCE · MOTION</p>
        <p>© 2026 WANG YAXING</p>
      </footer>
    </div>
  );
}

function ProjectImage({ src, alt, eager = false, motion = false }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className={`project-frame ${loaded ? "is-loaded" : ""} ${motion ? "project-frame--motion" : ""}`}>
      <img
        src={src}
        alt={alt}
        loading={eager || motion ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </figure>
  );
}

function DetailPage({ type }) {
  const isMotion = type === "motion";
  const images = useMemo(() => (isMotion ? motionImages : portfolioImages), [isMotion]);
  const title = isMotion ? "工作中的部分动效" : "2026 UI 设计作品集";
  const subtitle = isMotion ? "UI MOTION · 04 SEQUENCES" : "APP · PC · VISUAL · 53 PAGES";

  return (
    <div className="detail-page">
      <header className="detail-header">
        <a className="detail-header__back" href="#/">返回首页</a>
        <div className="detail-header__title">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <p className="detail-header__count">{String(images.length).padStart(2, "0")}</p>
      </header>

      <main className={`project-stream ${isMotion ? "project-stream--motion" : ""}`}>
        {images.map((src, index) => (
          <ProjectImage
            key={src}
            src={src}
            alt={`${title} ${index + 1}`}
            eager={index < 3}
            motion={isMotion}
          />
        ))}
      </main>

      <footer className="detail-footer">
        <p>感谢浏览</p>
        <a href="#/">返回作品首页</a>
      </footer>
    </div>
  );
}

export function App() {
  const route = useRoute();

  if (route === "portfolio") return <DetailPage type="portfolio" />;
  if (route === "motion") return <DetailPage type="motion" />;
  return <Home />;
}
