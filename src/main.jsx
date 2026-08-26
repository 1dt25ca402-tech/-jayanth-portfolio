import React, { useEffect, useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, Award, BrainCircuit, BriefcaseBusiness,
  Check, ChevronRight, Code2, Cpu, Database, Github, GraduationCap,
  Instagram, Laptop, Linkedin, Mail, MapPin, Menu, Moon, Palette,
  Phone, Rocket, Send, ShieldCheck, Sparkles, Trophy, UserRound, X,
  Zap, ExternalLink
} from "lucide-react";
import "./styles.css";
import jayanthPhoto from "./assets/jayanth.png.jpeg";



const skills = [
  ["Java", Code2], ["Python", Code2], ["HTML", Code2], ["CSS", Palette],
  ["JavaScript", Code2], ["AI / ML", BrainCircuit], ["TensorFlow", BrainCircuit],
  ["Git & GitHub", Github], ["MySQL", Database], ["VS Code", Laptop],
  ["Cyber Security", ShieldCheck], ["Problem Solving", Zap]
];

const projects = [
  {
    number: "01",
    title: "Malaria Detection System",
    description: "AI-based malaria detection system using CNN and blood smear images.",
    tags: ["Python", "TensorFlow", "CNN", "Streamlit"],
    icon: BrainCircuit,
    visual: "neural"
  },
  {
    number: "02",
    title: "Online Voting System",
    description: "A secure console-based voting system built using Java and OOP concepts.",
    tags: ["Java", "MySQL"],
    icon: ShieldCheck,
    visual: "vote"
  },
  {
    number: "03",
    title: "Student Management System",
    description: "Application for managing student information and academic records.",
    tags: ["Java", "MySQL"],
    icon: GraduationCap,
    visual: "student"
  },
  {
    number: "04",
    title: "TripNest – AI Travel Assistant",
    description: "AI-powered travel assistant for trips, itineraries and budget planning.",
    tags: ["Python", "AI", "Web"],
    icon: Rocket,
    visual: "travel"
  }
];

const experience = [
  {
    date: "Dec 2024 – Apr 2025",
    title: "Cyber Security Intern",
    company: "Frestox Technologies LLP",
    text: "Worked on security tools, vulnerability assessment and real-time threat monitoring.",
    icon: ShieldCheck
  },
  {
    date: "Sep 2025 – Nov 2025",
    title: "Advanced Java with OOPs Intern",
    company: "SkillVex.in",
    text: "Learned core Java, OOPs concepts and built multiple real-world projects.",
    icon: Code2
  }
];

const achievements = [
  ["1st Place", "Poster Presentation", Trophy],
  ["3rd Place", "Blind Coding", Award],
  ["UDBHAV", "24-Hour Hackathon • DSATM", Code2],
  ["8-Hour Hackathon", "DSATM", Rocket],
  ["Compile and Conquer", "Coding Contest", Trophy]
];

function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  return (
    <div className="app">
      <div className="noise" />
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />

      <header className="nav-wrap">
        <nav className="navbar">
          <button className="logo" onClick={() => go("home")} aria-label="Go home">JK</button>

          <div className={`nav-links ${menu ? "open" : ""}`}>
            {["home","about","skills","projects","experience","achievements","contact"].map(id =>
              <button
                key={id}
                className={active === id ? "active" : ""}
                onClick={() => go(id)}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </button>
            )}
          </div>

          <div className="nav-actions">
            <button className="icon-btn" aria-label="Dark mode">
              <Moon size={17}/>
            </button>

            <button
              className="mobile-btn"
              onClick={() => setMenu(!menu)}
              aria-label="Menu"
            >
              {menu ? <X/> : <Menu/>}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy reveal">
            <span className="eyebrow">
              <span className="dot"/> AVAILABLE FOR PROJECTS
            </span>

            <p className="hello">Hi, I'm</p>

            <h1>
              Jayanth<br/>
              <span>Kumar R.</span>
            </h1>

            <div className="role">
              CSE & AI Student <i>•</i> Developer
            </div>

            <p className="hero-text">
             I turn ideas into intelligent digital experiences through AI, full-stack development, and innovative thinking. Focused on building scalable solutions that create meaningful impact.
            </p>

            <div className="actions">
              <button className="btn primary" onClick={() => go("projects")}>
                View Projects <ArrowUpRight size={17}/>
              </button>

              <button className="btn ghost" onClick={() => go("contact")}>
                Contact Me <Send size={16}/>
              </button>
            </div>

            <div className="scroll-hint">
              <ArrowDownRight size={15}/> Scroll down
            </div>
          </div>

          <div className="hero-scene reveal">
            <div className="scene-grid"/>
            <div className="planet p1"/>
            <div className="planet p2"/>
            <div className="code-float">&lt;/&gt;</div>
            <div className="ai-float">AI</div>

            <div className="cube">
              <div/><div/><div/><div/><div/><div/>
            </div>

            <div className="desk">
              <div className="monitor">
                <div className="monitor-glow"/>
                <div className="code-lines">
                  <i/><i/><i/><i/><i/>
                </div>
              </div>

              <div className="keyboard"/>

              <div className="person">
                <div className="head"><span/></div>
                <div className="body"/>
                <div className="arm a1"/>
                <div className="arm a2"/>
                <div className="leg l1"/>
                <div className="leg l2"/>
              </div>

              <div className="plant">
                <span/><b/><em/>
              </div>

              <div className="mug"/>
            </div>

            <div className="orbit"/>

            <div className="stars">
              {Array.from({length:28},(_,i)=>
                <i key={i} style={{"--i":i}}/>
              )}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <SectionHead
            num="02"
            title="ABOUT ME"
            subtitle="A little about who I am and what I love building."
          />

          <div className="about-grid">

            {/* YOUR PHOTO */}
            <div className="avatar-card glass">
              <div className="avatar-ring">
                <div className="avatar">
                  <img
                    src={jayanthPhoto}
                    alt="Jayanth Kumar R."
                  />
                </div>
              </div>

              <div className="avatar-label">
                <span>JAYANTH KUMAR R.</span>
                <small>CSE & AI • DEVELOPER</small>
              </div>
            </div>

            <div className="about-copy glass">
              <h2>About Me</h2>

              <p>
                I am Jayanth Kumar R., a CSE & AI student and aspiring software developer passionate about Artificial Intelligence, full-stack development, and innovative technology. I enjoy transforming ideas into practical, scalable solutions and continuously learning through hands-on projects and real-world challenges.
              </p>

              <div className="facts">
                <Fact
                  icon={MapPin}
                  label="From"
                  value="Bengaluru, Karnataka, India"
                />

                <Fact
                  icon={GraduationCap}
                  label="Education"
                  value="B.E. CSE & AI at DSATM"
                />

                <Fact
                  icon={Sparkles}
                  label="Currently"
                  value="5th Semester"
                />

                <Fact
                  icon={UserRound}
                  label="Languages"
                  value="English, Kannada, Hindi"
                />

                <Fact
                  icon={Rocket}
                  label="Hobbies"
                  value="coding & programming, learning new skills, exploring AI"
                />
              </div>
            </div>
          </div>

          <div className="stats">
            <Stat value="2+" label="Projects Completed"/>
            <Stat value="5+" label="Technologies"/>
            <Stat value="100%" label="Passion"/>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionHead
            num="03"
            title="SKILLS"
            subtitle="Tools and technologies I use to turn ideas into working products."
          />

          <div className="skills-grid">
            {skills.map(([name, Icon]) =>
              <div className="skill glass" key={name}>
                <Icon size={25}/>
                <span>{name}</span>
                <small>TECH</small>
              </div>
            )}
          </div>
        </section>

        <section id="projects" className="section">
          <SectionHead
            num="04"
            title="PROJECTS"
            subtitle="Selected work combining software engineering, AI and problem solving."
          />

          <div className="project-grid">
            {projects.map(p =>
              <ProjectCard key={p.title} project={p}/>
            )}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionHead
            num="05"
            title="EXPERIENCE"
            subtitle="Hands-on learning through internships and real projects."
          />

          <div className="timeline">
            {experience.map((e,i) => {
              const Icon=e.icon;

              return (
                <div className="timeline-item" key={e.title}>
                  <div className="timeline-dot">{i+1}</div>

                  <div className="experience-card glass">
                    <div className="company-mark">
                      <Icon size={24}/>
                    </div>

                    <div className="exp-main">
                      <div className="exp-top">
                        <span>{e.title}</span>
                        <time>{e.date}</time>
                      </div>

                      <strong>{e.company}</strong>
                      <p>{e.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="achievements" className="section">
          <SectionHead
            num="06"
            title="ACHIEVEMENTS"
            subtitle="Milestones from competitions, presentations and hackathons."
          />

          <div className="achievement-grid">
            {achievements.map(([title,desc,Icon]) =>
              <div className="achievement glass" key={title}>
                <div className="achievement-icon">
                  <Icon/>
                </div>
                <strong>{title}</strong>
                <span>{desc}</span>
              </div>
            )}
          </div>
        </section>

        <section id="contact" className="section">
          <SectionHead
            num="07"
            title="CONTACT ME"
            subtitle="Have an idea, collaboration or opportunity? Let's talk."
          />

          <div className="contact-grid">
            <div className="contact-info glass">
              <span className="eyebrow">LET'S CONNECT</span>

              <h2>
                Build something<br/>
                <span>great together.</span>
              </h2>

              <p>
                I'm open to internships, collaborations, hackathons and
                interesting technology projects.
              </p>

              <div className="contact-list">
                <Contact
                  icon={Mail}
                  label="Email"
                  value="jjayanthkumar826@gmail.com"
                />


                <Contact
                  icon={MapPin}
                  label="Location"
                  value="Bengaluru, Karnataka, India"
                />

                <Contact
                  icon={Github}
                  label="GitHub"
                  value="github.com/1dt25ca402-tech"
                />
              </div>
            </div>

            <form
              ref={formRef}
              className="contact-form glass"
              onSubmit={async e=>{
                e.preventDefault();
                setSent(false);

                try {
                  await emailjs.sendForm(
                    "service_b4d1mas",
                    "template_j9z107b",
                    formRef.current,
                    "E8UQbO6-6n1KrRrC1"
                  );

                  setSent(true);
                  formRef.current.reset();
                } catch (error) {
                  console.error("EmailJS Error:", error);
                  alert("Sorry, your message could not be sent. Please try again.");
                }
              }}
            >
              <div className="form-row">
                <label>
                  Name
                  <input
                    name="name"
                    required
                    placeholder="your name"
                  />
                </label>

                <label>
                  Email
                  <input
                    name="email"
                    required
                    type="email"
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <label>
                Subject
                <input
                  name="subject"
                  required
                  placeholder="How can I help?"
                />
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell me about your idea..."
                />
              </label>

              <button className="btn primary" type="submit">
                {sent
                  ? <>Message Sent <Check size={17}/></>
                  : <>Send Message <Send size={16}/></>
                }
              </button>

              {sent &&
                <small className="success">
                  Thanks! Your message has been sent successfully.
                </small>
              }
            </form>
          </div>
        </section>

        <section className="showcase section">
          <div className="showcase-card glass">
            <span className="eyebrow">RESPONSIVE PREVIEW</span>

            <div className="devices">
              <div className="device desktop"><div/></div>
              <div className="device tablet"><div/></div>
              <div className="device phone"><div/></div>
            </div>
          </div>

          <div className="showcase-card glass">
            <span className="eyebrow">3D STYLE INSPIRATION</span>

            <div className="mini-3d">
              <div className="mini-cube"/>
              <div className="mini-sphere"/>
              <div className="mini-ring"/>
            </div>
          </div>

          <div className="showcase-card glass">
            <span className="eyebrow">USER EXPERIENCE</span>

            <ul className="checks">
              {[
                "Smooth animations & transitions",
                "Clean and modern UI",
                "Fully responsive",
                "Easy navigation",
                "Great performance"
              ].map(x =>
                <li key={x}>
                  <Check size={14}/>
                  {x}
                </li>
              )}
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <span>
          Designed & Built with <b>♥</b> by Jayanth Kumar R.
        </span>

        <div>
          <a
            href="https://github.com/1dt25ca402-tech"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17}/>
          </a>

          <a
  href="https://www.linkedin.com/in/jayanth-kumar-r-361197345/"
  target="_blank"
  rel="noreferrer"
  aria-label="LinkedIn"
>
  <Linkedin size={17}/>
</a>

<a
  href="https://www.instagram.com/mr_jayanth_1888/"
  target="_blank"
  rel="noreferrer"
  aria-label="Instagram"
>
  <Instagram size={17}/>
</a>
        </div>
      </footer>
    </div>
  );
}

function SectionHead({num,title,subtitle}) {
  return (
    <div className="section-head">
      <div>
        <span className="section-num">{num}</span>
        <h2>{title}</h2>
      </div>
      <p>{subtitle}</p>
    </div>
  );
}

function Fact({icon:Icon,label,value}) {
  return (
    <div className="fact">
      <Icon size={15}/>
      <span>
        <b>{label}</b>
        {value}
      </span>
    </div>
  );
}

function Stat({value,label}) {
  return (
    <div className="stat glass">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function Contact({icon:Icon,label,value}) {
  return (
    <div className="contact-row">
      <Icon size={17}/>
      <span>
        <small>{label}</small>
        {value}
      </span>
    </div>
  );
}

function ProjectCard({project:p}) {
  const Icon=p.icon;

  return (
    <article className={`project-card glass ${p.visual}`}>
      <div className="project-art">
        <div className="art-orb"/>
        <div className="art-icon">
          <Icon size={38}/>
        </div>
        <span>{p.number}</span>
      </div>

      <div className="project-body">
        <div className="project-title">
          <h3>{p.title}</h3>
          <ExternalLink size={16}/>
        </div>

        <p>{p.description}</p>

        <div className="tags">
          {p.tags.map(t =>
            <span key={t}>{t}</span>
          )}
        </div>

        <div className="project-actions">
          <a href="#" onClick={e=>e.preventDefault()}>
            GitHub <Github size={14}/>
          </a>

          <a href="#" onClick={e=>e.preventDefault()}>
            Demo <ArrowUpRight size={14}/>
          </a>
        </div>
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")).render(<App />);

