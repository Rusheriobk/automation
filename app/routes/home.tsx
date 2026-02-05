import type { Route } from "./+types/home";
import { CheckCircle2, XCircle, Cpu, Settings, Cloud, Workflow, Mail } from "lucide-react";
import { useEffect } from "react";
import { HamburgerMenu } from "~/components/hamburger-menu";
import { DeploymentGlobe } from "~/components/deployment-globe";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "OpenClaw AI Agent Setup | Professional Deployment & Configuration" },
    {
      name: "description",
      content:
        "Expert OpenClaw AI agent setup, deployment, and customization. Done-for-you service for founders and agency owners who need reliable AI automation.",
    },
  ];
}

export default function Home() {
  const openGmail = (tier: string) => {
    const email = 'gauravforbuissness@gmail.com';
    let subject = '';
    let body = '';

    switch (tier) {
      case 'quick-start':
        subject = 'Quick Start Setup Request';
        body = "Hi, I'm interested in the Quick Start package ($99). Please let me know the next steps.";
        break;
      case 'professional':
        subject = 'Professional Setup Request';
        body = "Hi, I'm interested in the Professional package ($249). Please let me know the next steps.";
        break;
      case 'enterprise':
        subject = 'Enterprise Setup Request';
        body = "Hi, I'm interested in the Enterprise package (starting from $599). Please let me know the next steps and we can discuss my specific requirements.";
        break;
      case 'general':
        subject = 'General Inquiry';
        body = "Hi, I'd like to discuss OpenClaw AI agent setup services.";
        break;
    }

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  };

  useEffect(() => {
    const observerOptions = {
      threshold: 0.05,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.revealed);
        } else {
          entry.target.classList.remove(styles.revealed);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(`.${styles.revealOnScroll}`);
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);
  
  return (
    <main className={styles.home}>
      <div className={styles.backgroundParticles}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
      <HamburgerMenu />
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroContent}>
          <h1 className={styles.headline}>
            I set up <span className={styles.openclawText}>OpenClaw</span>{" "}
            <span className={styles.openclawText}>AI agents</span> so you don't fight configs
          </h1>
          <p className={styles.subtext}>
            Done-for-you installation, deployment, and customization. Get your AI agents running without wasting days
            debugging setup issues.
          </p>
          <div className={styles.ctaGroup}>
            <a href="#pricing" className={styles.btnPrimary}>
              <span>Get Your Agent Running</span>
            </a>
            <a href="#services" className={styles.btnSecondary}>
              <span>See What I Offer</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`${styles.services} ${styles.revealOnScroll}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>What I Do</h2>
          <div className={styles.serviceGrid}>
            <div className={`${styles.serviceCard} ${styles.revealOnScroll}`}>
              <Cpu className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>OpenClaw Installation & Fixes</h3>
              <p className={styles.serviceDescription}>
                Complete setup from scratch or troubleshooting existing installations. I handle dependencies,
                environment configuration, and common deployment errors.
              </p>
            </div>

            <div className={`${styles.serviceCard} ${styles.revealOnScroll}`}>
              <Settings className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Custom Agent Configuration</h3>
              <p className={styles.serviceDescription}>
                Tailored agent behavior, prompt engineering, and tool integration. Configure agents to match your
                specific workflow and business requirements.
              </p>
            </div>

            <div className={`${styles.serviceCard} ${styles.revealOnScroll}`}>
              <Cloud className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Deployment (Local / VPS)</h3>
              <p className={styles.serviceDescription}>
                Production-ready deployment on your infrastructure. Local development setup or cloud VPS deployment with
                monitoring and maintenance guidance.
              </p>
            </div>

            <div className={`${styles.serviceCard} ${styles.revealOnScroll}`}>
              <Workflow className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Automation & Workflow Design</h3>
              <p className={styles.serviceDescription}>
                End-to-end automation pipelines connecting your AI agents to existing tools. Design efficient workflows
                that save time and reduce manual intervention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Qualification Section */}
      <section className={`${styles.qualification} ${styles.revealOnScroll}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Who This Is For</h2>
          <div className={styles.qualificationGrid}>
            <div className={`${styles.qualificationColumn} ${styles.goodFit} ${styles.revealOnScroll}`}>
              <h3 className={styles.columnTitle}>
                <CheckCircle2 className={styles.columnIcon} />
                Good Fit
              </h3>
              <ul className={styles.qualificationList}>
                <li className={styles.qualificationItem}>AI agency owners who need reliable agent infrastructure</li>
                <li className={styles.qualificationItem}>
                  Indie hackers building AI-powered products but stuck on setup
                </li>
                <li className={styles.qualificationItem}>
                  Automation builders who tried OpenClaw and hit technical roadblocks
                </li>
                <li className={styles.qualificationItem}>
                  Tech-savvy founders who value their time over debugging configs
                </li>
                <li className={styles.qualificationItem}>
                  Teams needing production-grade deployment with proper documentation
                </li>
              </ul>
            </div>

            <div className={`${styles.qualificationColumn} ${styles.notFit} ${styles.revealOnScroll}`}>
              <h3 className={styles.columnTitle}>
                <XCircle className={styles.columnIcon} />
                Not a Fit
              </h3>
              <ul className={styles.qualificationList}>
                <li className={styles.qualificationItem}>Looking for a generic website or app development</li>
                <li className={styles.qualificationItem}>Need ongoing 24/7 support or maintenance contracts</li>
                <li className={styles.qualificationItem}>Want me to build your entire product from scratch</li>
                <li className={styles.qualificationItem}>Expecting instant results without proper scoping</li>
                <li className={styles.qualificationItem}>Not ready to invest in quality technical implementation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deployment Globe Section */}
      <section className={`${styles.deploymentSection} ${styles.revealOnScroll}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Deploy Anywhere, Globally</h2>
          <p className={styles.sectionSubtitle}>
            Your OpenClaw agents can be deployed to any major VPS region worldwide. Fast, reliable, and optimized for your location.
          </p>
          <DeploymentGlobe className={styles.globe} />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className={`${styles.pricing} ${styles.revealOnScroll}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Service Packages</h2>
          <div className={styles.pricingGrid}>
            <div className={`${styles.pricingCard} ${styles.revealOnScroll}`}>
              <h3 className={styles.tierName}>Quick Start</h3>
              <p className={styles.tierPrice}>$99</p>
              <p className={styles.tierBestFor}>Best for: Testing OpenClaw or fixing a specific issue</p>
              <ul className={styles.tierFeatures}>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Basic OpenClaw installation</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Environment setup & dependencies</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Single agent configuration</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Basic troubleshooting session</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Setup documentation</span>
                </li>
              </ul>
              <button
                onClick={() => openGmail('quick-start')}
                className={styles.btnOutline}
              >
                <span>Request Setup</span>
              </button>
            </div>

            <div className={`${styles.pricingCard} ${styles.featured} ${styles.revealOnScroll}`}>
              <span className={styles.featuredBadge}>Most Popular</span>
              <h3 className={styles.tierName}>Professional</h3>
              <p className={styles.tierPrice}>$249</p>
              <p className={styles.tierBestFor}>Best for: Production deployment with custom workflows</p>
              <ul className={styles.tierFeatures}>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Everything in Quick Start</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Multi-agent configuration</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>VPS deployment & optimization</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Custom workflow automation</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Tool integration (APIs, databases)</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Performance tuning & monitoring setup</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>2 weeks post-deployment support</span>
                </li>
              </ul>
              <button
                onClick={() => openGmail('professional')}
                className={styles.btnOutline}
              >
                <span>Request Setup</span>
              </button>
            </div>

            <div className={`${styles.pricingCard} ${styles.revealOnScroll}`}>
              <h3 className={styles.tierName}>Enterprise</h3>
              <p className={styles.tierPrice}>Starting from $599</p>
              <p className={styles.tierBestFor}>Best for: Complex systems requiring ongoing collaboration</p>
              <ul className={styles.tierFeatures}>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Everything in Professional</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Scalable multi-agent architecture</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Advanced security & compliance setup</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Team training & knowledge transfer</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Custom feature development</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Priority support & maintenance</span>
                </li>
                <li className={styles.tierFeature}>
                  <CheckCircle2 className={styles.featureIcon} />
                  <span>Ongoing optimization & updates</span>
                </li>
              </ul>
              <button
                onClick={() => openGmail('enterprise')}
                className={styles.btnOutline}
              >
                <span>Request Setup</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className={`${styles.footer} ${styles.revealOnScroll}`}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <h3 className={styles.footerTitle}>About</h3>
              <p className={styles.footerText}>
                I specialize in OpenClaw AI agent setup, deployment, and customization. Helping founders and agencies
                get their AI automation running without technical headaches.
              </p>
            </div>

            <div className={styles.footerSection}>
              <h3 className={styles.footerTitle}>Contact</h3>
              <div className={styles.footerContactList}>
                <button
                  onClick={() => openGmail('general')}
                  className={styles.footerContactItem}
                >
                  <Mail className={styles.footerContactIcon} />
                  <span>gauravforbuissness@gmail.com</span>
                </button>
                <button
                  onClick={() => {
                    const email = 'mavrick7193@gmail.com';
                    const subject = 'General Inquiry';
                    const body = "Hi, I'd like to discuss OpenClaw AI agent setup services.";
                    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                    window.open(gmailUrl, '_blank');
                  }}
                  className={styles.footerContactItem}
                >
                  <Mail className={styles.footerContactIcon} />
                  <span>mavrick7193@gmail.com</span>
                </button>
              </div>
            </div>

            <div className={styles.footerSection}>
              <h3 className={styles.footerTitle}>Services</h3>
              <ul className={styles.footerList}>
                <li className={styles.footerListItem}>OpenClaw Installation & Fixes</li>
                <li className={styles.footerListItem}>Custom Agent Configuration</li>
                <li className={styles.footerListItem}>VPS Deployment</li>
                <li className={styles.footerListItem}>Workflow Automation</li>
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.footerCopyright}>
              © {new Date().getFullYear()} OpenClaw AI Agent Setup. Professional done-for-you services.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
