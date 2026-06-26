import './App.css';

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaMapMarkerAlt,
  FaJava,
  FaAws,
  FaDocker,
  FaDatabase,
  FaServer,
  FaShieldAlt,
  FaProjectDiagram,
  FaBriefcase,
  FaCloud,
  FaRocket,
  FaCode,
  FaTools,
  FaCertificate,
  FaRobot
} from 'react-icons/fa';

import {
  SiSpringboot,
  SiApachekafka,
  SiGraphql,
  SiKubernetes,
  SiJenkins,
  SiReact,
  SiNodedotjs,
  SiSwagger,
  SiMongodb,
  SiPostman,
  SiApachemaven,
  SiPython
} from 'react-icons/si';

function App() {
  return (
    <div className="portfolio">
      <header className="hero-section">
        <nav className="navbar">
 <a className="nav-logo" href="#home">
  <img src={`${import.meta.env.BASE_URL}profilepic.jpg`} alt="Chandana Mahapatra" className="nav-photo" />
  <span>Java Engineer</span>
</a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div id="home" className="hero-container">
          <div className="hero-content">
            <h2>Chandana Mahapatra</h2>
            <p className="location-pill">
              <FaMapMarkerAlt /> Sydney, Australia
            </p>
            <h3>Senior Software Engineer | Senior Backend Engineer | Full Stack Developer</h3>
            <p className="hero-tech">
              Java • Spring Boot • AWS • GraphQL • Microservices • Event-Driven Architecture
            </p>

            <p className="hero-summary">
              Senior Software Engineer with 10+ years of experience designing and delivering
              secure, scalable and cloud-native backend systems across banking, financial
              services, customer migration, fraud prevention and enterprise transformation programs.
            </p>
          </div>
        </div>
      </header>
      <main>
        <section className="stats-section">
          <div className="container stats-grid">
            <div className="stat-card">
              <h3>10+</h3>
              <p>Years Engineering Experience</p>
            </div>

            <div className="stat-card">
              <h3>25+</h3>
              <p>Projects Delivered</p>
            </div>

            <div className="stat-card">
              <h3>3</h3>
              <p>AWS Certifications</p>
            </div>

            <div className="stat-card">
              <h3>24/7</h3>
              <p>Production Support Mindset</p>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <div className="section-heading">
              <p>About Me</p>
              <h3>Building reliable backend platforms for regulated environments</h3>
            </div>

            <div className="about-card">
              <div className="about-icon">
                <FaServer />
              </div>

              <div>
                <p>
                  I am a Senior Software Engineer specialising in Java backend engineering,
                  Spring Boot microservices, REST APIs, GraphQL APIs, Kafka-based event-driven
                  systems and AWS cloud solutions.
                </p>

                <p>
                  My experience includes banking technology, customer migration, fraud prevention,
                  enterprise automation, API development, event processing, batch workflows, SFTP
                  integrations, cloud services, observability, incident support and Agile delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-light">
          <div className="container">
            <div className="section-heading">
              <p>Technical Skills</p>
            </div>

            <div className="skills-icon-grid">
              <div className="skill-icon-card">
                <FaJava />
                <h3>Java</h3>
                <p>Java 21+</p>
              </div>

              <div className="skill-icon-card">
                <SiSpringboot />
                <h3>Spring Boot</h3>
                <p>REST, Security, JPA</p>
              </div>

              <div className="skill-icon-card">
                <SiApachekafka />
                <h3>Kafka</h3>
                <p>Event-driven systems</p>
              </div>

              <div className="skill-icon-card">
                <FaAws />
                <h3>AWS</h3>
                <p>Lambda, Step Functions</p>
              </div>

              <div className="skill-icon-card">
                <SiGraphql />
                <h3>GraphQL</h3>
                <p>API query layer</p>
              </div>

              <div className="skill-icon-card">
                <SiSwagger />
                <h3>OpenAPI / Swagger</h3>
                <p>API documentation</p>
              </div>

              <div className="skill-icon-card">
                <FaDocker />
                <h3>Docker</h3>
                <p>Containerization</p>
              </div>

              <div className="skill-icon-card">
                <SiKubernetes />
                <h3>Kubernetes</h3>
                <p>Cloud deployment</p>
              </div>

              <div className="skill-icon-card">
                <SiJenkins />
                <h3>Jenkins</h3>
                <p>CI/CD pipelines</p>
              </div>

              <div className="skill-icon-card">
                <SiReact />
                <h3>React</h3>
                <p>Frontend integration</p>
              </div>

              <div className="skill-icon-card">
                <SiNodedotjs />
                <h3>Node.js</h3>
                <p>API and tooling</p>
              </div>

              <div className="skill-icon-card">
                <FaRobot />
                <h3>AI Engineering</h3>
                <p>LLM and agentic AI</p>
              </div>

              <div className="skill-icon-card">
                <SiMongodb />
                <h3>MongoDB</h3>
                <p>NoSQL database</p>
              </div>

              <div className="skill-icon-card">
                <FaDatabase />
                <h3>SQL</h3>
                <p>Queries and optimisation</p>
              </div>

              <div className="skill-icon-card">
                <FaDatabase />
                <h3>Stored Procedures</h3>
                <p>Database logic</p>
              </div>

              <div className="skill-icon-card">
                <SiPostman />
                <h3>Postman</h3>
                <p>API testing</p>
              </div>

              <div className="skill-icon-card">
                <FaTools />
                <h3>SoapUI</h3>
                <p>SOAP and API testing</p>
              </div>

              <div className="skill-icon-card">
                <SiApachemaven />
                <h3>Maven</h3>
                <p>Build automation</p>
              </div>

              <div className="skill-icon-card">
                <SiPython />
                <h3>Python</h3>
                <p>Scripting and automation</p>
              </div>
            </div>

            <div className="skills-category-grid">
              <div className="category-card">
                <h3><FaCode /> Backend Engineering</h3>
                <p>Java, Spring Boot, Spring MVC, Spring Security, Spring Data JPA, Hibernate, REST APIs, GraphQL APIs, Swagger/OpenAPI</p>
              </div>

              <div className="category-card">
                <h3><FaProjectDiagram /> Integration</h3>
                <p>Microservices, Event-Driven Architecture, Apache Kafka, RabbitMQ, IBM Control-M, SFTP, Batch Processing</p>
              </div>

              <div className="category-card">
                <h3><FaCloud /> Cloud & DevOps</h3>
                <p>AWS, Docker, Kubernetes, Terraform, Jenkins, GitHub Actions, Maven, Gradle, Helm Charts, AWS Lambda, Step Functions</p>
              </div>

              <div className="category-card">
                <h3><FaDatabase /> Data & Observability</h3>
                <p>SQL, Stored Procedures, PostgreSQL, SQL Server, Oracle, MongoDB, DynamoDB, Redis, Cassandra, Splunk, Datadog, Grafana</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <div className="section-heading">
              <p> Professional Experience</p>
            </div>

            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-icon">
                  <FaBriefcase />
                </div>

                <div className="timeline-content">
                  <div className="experience-header">
                    <div>
                      <h3>Senior API Engineer</h3>
                      <h4>Westpac Banking Corporation</h4>
                    </div>
                    <div className="experience-meta">
                      <span>Unite Program - Customer Migration</span>
                      <span>Fraud & Scam Detection</span>
                    </div>
                  </div>

                  <div className="tech-stack">
                    <span>Java</span>
                    <span>Spring Boot</span>
                    <span>Kafka</span>
                    <span>AWS</span>
                    <span>GraphQL</span>
                    <span>Microservices</span>
                  </div>

                  <ul className="experience-list">
                    <li>Developed secure REST and GraphQL APIs for banking technology platforms.</li>
                    <li>Built Kafka-based event-driven services for near real-time processing.</li>
                    <li>Delivered backend services using Java, Spring Boot, AWS and microservices architecture.</li>
                    <li>Supported fraud and scam prevention initiatives with focus on security and reliability.</li>
                    <li>Improved observability and production support using monitoring and logging tools.</li>
                  </ul>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-icon">
                  <FaBriefcase />
                </div>

                <div className="timeline-content">
                  <div className="experience-header">
                    <div>
                      <h3>Senior Software Engineer</h3>
                      <h4>Accenture</h4>
                    </div>
                    <div className="experience-meta">
                      <span>Automatic Ticket Resolver - myWizard</span>
                    </div>
                  </div>

                  <div className="tech-stack">
                    <span>Java</span>
                    <span>Spring Boot</span>
                    <span>REST APIs</span>
                    <span>Swagger / OpenAPI</span>
                    <span>React</span>
                    <span>MongoDB</span>
                    <span>DynamoDB</span>
                    <span>Kubernetes</span>
                    <span>Docker</span>
                    <span>AWS Lambda</span>
                    <span>AWS Step Functions</span>
                    <span>Helm Charts</span>
                  </div>

                  <ul className="experience-list">
                    <li>Built and deployed cloud-native microservices using Java and Spring Boot across enterprise platforms.</li>
                    <li>Designed CI/CD pipelines improving deployment automation, release reliability and operational efficiency.</li>
                    <li>Containerised applications using Docker and Kubernetes to support scalable backend services.</li>
                    <li>Collaborated with distributed teams to deliver scalable backend platforms and enterprise integrations.</li>
                    <li>Contributed to monitoring, debugging, production support and backend performance improvements across distributed systems.</li>
                    <li>Developed scalable backend services supporting enterprise workflow automation and asynchronous processing.</li>
                    <li>Built REST APIs and backend integrations with enterprise platforms including ServiceNow and JIRA.</li>
                    <li>Enhanced operational monitoring, logging and observability across microservices environments.</li>
                  </ul>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-icon">
                  <FaBriefcase />
                </div>

                <div className="timeline-content">
                  <div className="experience-header">
                    <div>
                      <h3>Senior Software Engineer</h3>
                      <h4>Infosys</h4>
                    </div>
                    <div className="experience-meta">
                      <span>Enterprise Delivery</span>
                    </div>
                  </div>

                  <div className="tech-stack">
                    <span>Java</span>
                    <span>SpringBoot</span>
                    <span>REST APIs</span>
                    <span>SQL</span>
                    <span>Hibernate</span>
                    <spam>EJB</spam>
                    <span>Jenkins</span>
                  
                  </div>

                  <ul className="experience-list">
                    <li>Designed and developed backend services, REST APIs and enterprise applications.</li>
                    <li>Worked on database optimisation, service integration and application enhancements.</li>
                    <li>Participated in Agile delivery, technical design discussions, defect resolution and production support.</li>
                    <li>Supported CI/CD improvements, release activities and application stability initiatives.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section section-light">
          <div className="container">
            <div className="section-heading">
              <p>Featured Projects</p>
            </div>

            <div className="project-grid">
              <div className="project-card featured-project">
                <div className="project-icon">
                  <FaShieldAlt />
                </div>

                <h3>Fraud Detection Platform</h3>
                <p>
                  Real-time transaction monitoring and fraud scoring platform designed using
                  Java, Spring Boot, Kafka, Redis, PostgreSQL, GraphQL and Docker.
                </p>
                <div className="project-tags">
                  <span>Java</span>
                  <span>Kafka</span>
                  <span>GraphQL</span>
                  <span>Redis</span>
                </div>
              </div>

              <div className="project-card">
                <div className="project-icon">
                  <FaRocket />
                </div>
                <h3>Customer Migration Platform</h3>
                <p>
                  Backend migration platform supporting customer onboarding, event processing,
                  batch workflows, SFTP integrations and enterprise data migration.
                </p>
                <div className="project-tags">
                  <span>Spring Boot</span>
                  <span>Kafka</span>
                  <span>Control-M</span>
                  <span>AWS</span>
                </div>
              </div>

              <div className="project-card">
                <div className="project-icon">
                  <FaTools />
                </div>
                <h3>API Gateway & Vault Demo</h3>
                <p>
                  Secure API gateway implementation demonstrating Spring Cloud Gateway,
                  HashiCorp Vault, Docker Compose, routing and secret management.
                </p>
                <div className="project-tags">
                  <span>Gateway</span>
                  <span>Vault</span>
                  <span>Docker</span>
                </div>
              </div>

              <div className="project-card">
                <div className="project-icon">
                  <FaProjectDiagram />
                </div>
                <h3>Spring Modulith Banking Demo</h3>
                <p>
                  Modular monolith example showing module boundaries, domain events,
                  testing strategy and future microservice extraction approach.
                </p>
                <div className="project-tags">
                  <span>Spring Modulith</span>
                  <span>Java</span>
                  <span>Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <p>Certifications</p>
            </div>

            <div className="cert-grid">
              <div className="cert-card">
                <FaCertificate />
                <h3>AWS Certified Solutions Architect</h3>
                <p>Associate certification focused on AWS cloud architecture and solution design.</p>
              </div>

              <div className="cert-card">
                <FaCertificate />
                <h3>AWS Certified Developer</h3>
                <p>Associate certification focused on cloud-native application development.</p>
              </div>

              <div className="cert-card">
                <FaCertificate />
                <h3>AWS Certified Cloud Practitioner</h3>
                <p>Foundational certification covering cloud concepts, AWS services and security.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-left">
                <h3>Let’s connect</h3>

                <p className="contact-intro">
                  Open to Senior Software Engineer, Senior Backend Engineer and Full Stack Developer opportunities across
                  Sydney banking, financial services, insurance and government technology teams.
                </p>
              </div>

              <div className="contact-right">
                <a href="mailto:c60225184@gmail.com" className="contact-link-card">
                  <FaEnvelope />
                  <div>
                    <strong>Email</strong>
                    <span>c60225184@gmail.com</span>
                  </div>
                </a>

                <a href="https://github.com/ChandanaTechie" className="contact-link-card" target="_blank" rel="noreferrer">
                  <FaGithub />
                  <div>
                    <strong>GitHub</strong>
                    <span>View repositories</span>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/chandana-mahapatra-27425b168/" className="contact-link-card" target="_blank" rel="noreferrer">
                  <FaLinkedin />
                  <div>
                    <strong>LinkedIn</strong>
                    <span>Connect professionally</span>
                  </div>
                </a>

        <a href={`${import.meta.env.BASE_URL}Chandana_Mahapatra_Resume.docx`} className="contact-link-card" target="_blank" rel="noreferrer">
                  <FaDownload />
                  <div>
                    <strong>Resume</strong>
                    <span>Download</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Chandana Mahapatra. Built with React, JavaScript, Vite and CSS.</p>
      </footer>
    </div>
  );
}

export default App;
