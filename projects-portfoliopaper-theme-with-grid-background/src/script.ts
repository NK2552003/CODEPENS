const { useState, useEffect, useRef } = React;

// Icon Components
const ChevronDown = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
  >
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
  >
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const ChevronLeft = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
  >
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const ChevronRight = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const Github = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const Star = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const Tag = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
    <line x1="7" y1="7" x2="7.01" y2="7"></line>
  </svg>
);

const Calendar = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

function ProjectsPage() {
  const [expandedSection, setExpandedSection] = useState(null);

  const containerRef = useRef(null);
  const sectionsRef = useRef([]);
  const cardsContainerRef = useRef([]);

  const devtoArticles = [
    {
      id: 1,
      title: "Building Modern Web Applications with React and TypeScript",
      description:
        "A comprehensive guide to building scalable web applications using React and TypeScript. Learn best practices, design patterns, and modern development workflows.",
      url: "https://dev.to/nk2552003/building-modern-web-apps",
      tags: ["react", "typescript", "webdev"]
    },
    {
      id: 2,
      title: "Mastering CSS Grid and Flexbox Layouts",
      description:
        "Deep dive into CSS Grid and Flexbox. Create responsive layouts with ease and understand when to use each layout system.",
      url: "https://dev.to/nk2552003/css-grid-flexbox",
      tags: ["css", "frontend", "design"]
    },
    {
      id: 3,
      title: "JavaScript Performance Optimization Techniques",
      description:
        "Explore advanced techniques to optimize JavaScript performance. Learn about lazy loading, code splitting, and efficient DOM manipulation.",
      url: "https://dev.to/nk2552003/js-performance",
      tags: ["javascript", "performance", "optimization"]
    },
    {
      id: 4,
      title: "Getting Started with GSAP Animations",
      description:
        "Create stunning web animations using GSAP. From basic tweens to complex timeline animations, this guide covers it all.",
      url: "https://dev.to/nk2552003/gsap-animations",
      tags: ["gsap", "animation", "javascript"]
    },
    {
      id: 5,
      title: "Building Accessible Web Components",
      description:
        "Learn how to create accessible web components that work for everyone. Understand ARIA attributes and semantic HTML.",
      url: "https://dev.to/nk2552003/accessible-components",
      tags: ["accessibility", "webdev", "html"]
    },
    {
      id: 6,
      title: "Modern API Design Patterns",
      description:
        "Explore RESTful and GraphQL API design patterns. Best practices for creating maintainable and scalable APIs.",
      url: "https://dev.to/nk2552003/api-design",
      tags: ["api", "backend", "architecture"]
    }
  ];

  const githubSeed = [
    {
      id: 1,
      name: "portfolio",
      description: "Personal portfolio built with Next.js and Tailwind CSS",
      html_url: "https://github.com/nk2552003/portfolio",
      stargazers_count: 42,
      language: "TypeScript",
      topics: ["frontpage", "nextjs"],
      created_at: "2024-06-10T12:00:00Z"
    },
    {
      id: 2,
      name: "jelly-text",
      description: "Animated jelly text effects for fun headings",
      html_url: "https://github.com/nk2552003/jelly-text",
      stargazers_count: 18,
      language: "JavaScript",
      topics: ["featured"],
      created_at: "2023-11-03T09:30:00Z"
    },
    {
      id: 3,
      name: "ui-kit",
      description: "Collection of reusable UI components and patterns",
      html_url: "https://github.com/nk2552003/ui-kit",
      stargazers_count: 7,
      language: "CSS",
      topics: ["components"],
      created_at: "2022-08-22T08:15:00Z"
    }
  ];

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-text > *", {
      y: 18,
      opacity: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: "power2.out"
    });
  }, []);

  useEffect(() => {
    if (expandedSection === null) return;
    const container = cardsContainerRef.current[expandedSection];
    if (!container) return;

    const cards = Array.from(container.querySelectorAll(".project-card"));
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { y: 20, opacity: 0, scale: 0.99 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.08,
        duration: 0.45,
        ease: "power2.out"
      }
    );
  }, [expandedSection]);

  const toggleSection = (index) => {
    setExpandedSection(expandedSection === index ? null : index);
  };

  const scroll = (direction, index) => {
    const container = cardsContainerRef.current[index];
    if (container) {
      const wrapper = container.querySelector(".cards-wrapper");
      if (wrapper) {
        wrapper.scrollLeft += direction === "left" ? -400 : 400;
      }
    }
  };

  const sections = [
    {
      title: "The Code Chronicles",
      subtitle: "GitHub Repositories",
      description:
        "Where ideas transform into open-source reality, one commit at a time.",
      url: "https://github.com/nk2552003"
    },
    {
      title: "The Creative Playground",
      subtitle: "CodePen Experiments",
      description:
        "Interactive canvases where CSS dances and JavaScript brings magic to life.",
      url: "https://codepen.io/rlaqxvbr-the-bashful"
    },
    {
      title: "The Component Gallery",
      subtitle: "Uiverse Creations",
      description:
        "Curated UI components crafted with passion and shared with the world.",
      url: "https://uiverse.io/profile/NK2552003"
    },
    {
      title: "The Knowledge Archive",
      subtitle: "Dev.to Articles",
      description:
        "Stories of code, insights from battles fought, and wisdom gained through debugging.",
      url: "https://dev.to/nk2552003"
    }
  ];

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden min-h-screen grid-bg paper-lines"
    >
      {/* Background doodles */}
      <svg
        className="absolute top-10 right-10 w-32 h-32 pointer-events-none opacity-20"
        viewBox="0 0 100 100"
      >
        <circle cx="50" cy="50" r="30" className="doodle" />
        <path d="M30 50 Q40 30, 50 50 T70 50" className="doodle" />
      </svg>

      <svg
        className="absolute bottom-20 left-10 w-40 h-40 pointer-events-none opacity-20"
        viewBox="0 0 100 100"
      >
        <rect x="20" y="20" width="60" height="60" className="doodle" />
        <line x1="20" y1="50" x2="80" y2="50" className="doodle" />
        <line x1="50" y1="20" x2="50" y2="80" className="doodle" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="hero-text mb-16">
          <span className="sketch-btn inline-block px-6 py-2 text-sm font-bold uppercase tracking-wider">
            ✏️ Projects
          </span>
          <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-tight text-gray-900 handwritten">
            Crafting Digital Experiences
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg text-gray-700 font-medium">
            A journey through code, creativity, and endless possibilities.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section, index) => (
            <div
              key={index}
              ref={(el) => {
                sectionsRef.current[index] = el;
              }}
            >
              <div
                className="paper-card p-6 md:p-8 transition-all duration-300 cursor-pointer hover:translate-x-1 hover:translate-y-1"
                onClick={() => toggleSection(index)}
                style={{
                  transform: `rotate(${index % 2 === 0 ? -0.5 : 0.5}deg)`
                }}
              >
                <div className="tape-top"></div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">📌</span>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 handwritten">
                        {section.title}
                      </h3>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-gray-900 mb-3 pencil-underline inline-block handwritten">
                      {section.subtitle}
                    </h2>
                    <p className="text-sm text-gray-600 max-w-2xl leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                  <button
                    className="sketch-btn p-3 rounded flex-shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSection(index);
                    }}
                  >
                    {expandedSection === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-700" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-700" />
                    )}
                  </button>
                </div>
              </div>

              {expandedSection === index && (
                <div className="mt-6 mb-6 px-2">
                  <div className="flex gap-2 mb-4 justify-end">
                    <button
                      onClick={() => scroll("left", index)}
                      className="sketch-btn p-2 rounded-full"
                    >
                      <ChevronLeft className="h-5 w-5 text-gray-700" />
                    </button>
                    <button
                      onClick={() => scroll("right", index)}
                      className="sketch-btn p-2 rounded-full"
                    >
                      <ChevronRight className="h-5 w-5 text-gray-700" />
                    </button>
                  </div>

                  <div
                    ref={(el) => {
                      cardsContainerRef.current[index] = el;
                    }}
                  >
                    <div className="cards-wrapper">
                      {index === 0 &&
                        githubSeed.map((repo) => (
                          <div
                            key={repo.id}
                            className="project-card paper-card p-6 hover:translate-x-1 hover:translate-y-1 transition-all flex flex-col"
                            style={{
                              transform: `rotate(${Math.random() * 2 - 1}deg)`
                            }}
                          >
                            <div
                              className="tape-top"
                              style={{ right: "30px" }}
                            ></div>
                            <h3 className="font-black text-xl mb-2 truncate text-gray-900 handwritten">
                              {repo.name}
                            </h3>
                            <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                              {repo.description || "No description available"}
                            </p>

                            {repo.topics && repo.topics.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-4">
                                {repo.topics.slice(0, 4).map((t) => (
                                  <span
                                    key={t}
                                    className="tag-sticker text-xs px-3 py-1 font-bold inline-flex items-center gap-1"
                                  >
                                    <Tag className="h-3 w-3" /> {t}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="mt-auto">
                              <div className="flex items-center justify-between mb-3 text-gray-700 font-medium">
                                <span className="text-sm inline-flex items-center gap-2">
                                  <Tag className="h-4 w-4" />{" "}
                                  {repo.language || "N/A"}
                                </span>
                                <span className="text-sm inline-flex items-center gap-2">
                                  <Star className="h-4 w-4" />{" "}
                                  {repo.stargazers_count}
                                </span>
                              </div>

                              <div className="text-xs text-gray-500 flex items-center gap-2 mb-4">
                                <Calendar className="h-4 w-4" />{" "}
                                {new Date(repo.created_at).toLocaleDateString()}
                              </div>

                              <button
                                onClick={() =>
                                  window.open(repo.html_url, "_blank")
                                }
                                className="sketch-btn w-full py-3 px-4 font-bold text-sm uppercase tracking-wide"
                              >
                                View on GitHub →
                              </button>
                            </div>
                          </div>
                        ))}

                      {index === 1 &&
                        Array.from({ length: 6 }).map((_, i) => (
                          <div
                            key={i}
                            className="project-card paper-card p-6"
                            style={{
                              transform: `rotate(${Math.random() * 2 - 1}deg)`
                            }}
                          >
                            <div
                              className="tape-top"
                              style={{ right: "25px" }}
                            ></div>
                            <div className="aspect-video bg-gradient-to-br from-yellow-100 to-orange-100 rounded-md mb-4 border-2 border-gray-800 flex items-center justify-center">
                              <span className="text-4xl">🎨</span>
                            </div>
                            <h3 className="font-black text-lg mb-2 text-gray-900 handwritten">
                              CodePen Project {i + 1}
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">
                              Interactive CSS and JavaScript experiment
                            </p>
                            <button className="sketch-btn w-full py-3 px-4 font-bold text-sm uppercase tracking-wide">
                              View on CodePen →
                            </button>
                          </div>
                        ))}

                      {index === 2 &&
                        Array.from({ length: 6 }).map((_, i) => (
                          <div
                            key={i}
                            className="project-card paper-card p-6"
                            style={{
                              transform: `rotate(${Math.random() * 2 - 1}deg)`
                            }}
                          >
                            <div
                              className="tape-top"
                              style={{ right: "35px" }}
                            ></div>
                            <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-md mb-4 border-2 border-gray-800 flex items-center justify-center">
                              <span className="text-5xl">🧩</span>
                            </div>
                            <h3 className="font-black text-lg mb-2 text-gray-900 handwritten">
                              UI Component {i + 1}
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">
                              Beautifully crafted UI element
                            </p>
                            <button className="sketch-btn w-full py-3 px-4 font-bold text-sm uppercase tracking-wide">
                              View on Uiverse →
                            </button>
                          </div>
                        ))}

                      {index === 3 &&
                        devtoArticles.map((article) => (
                          <div
                            key={article.id}
                            className="project-card paper-card p-6 hover:translate-x-1 hover:translate-y-1 transition-all"
                            style={{
                              transform: `rotate(${Math.random() * 2 - 1}deg)`
                            }}
                          >
                            <div
                              className="tape-top"
                              style={{ right: "40px" }}
                            ></div>
                            <span className="text-3xl mb-3 block">📝</span>
                            <h3 className="font-black text-lg mb-2 line-clamp-2 text-gray-900 handwritten">
                              {article.title}
                            </h3>
                            <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                              {article.description}
                            </p>
                            {article.tags && article.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-4">
                                {article.tags.slice(0, 3).map((tag) => (
                                  <span
                                    key={tag}
                                    className="tag-sticker text-xs px-3 py-1 font-bold"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            )}
                            <button
                              onClick={() => window.open(article.url, "_blank")}
                              className="sketch-btn w-full py-3 px-4 font-bold text-sm uppercase tracking-wide"
                            >
                              Read Article →
                            </button>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

ReactDOM.render(<ProjectsPage />, document.getElementById("root"));
