"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, ShieldCheck, Crosshair, RadioTower, Plane, CheckCircle2, Eye, Map as MapIcon, Thermometer, Cpu, Wrench, ClipboardList, Phone, Mail, MapPin, MessageCircle, Plus } from "lucide-react";
import HeroArt from "./hero-art";
import {
  PHONE, PHONE_LINK, WA_NUMBER, WA_DISPLAY, EMAIL, offices, mapLink, navItems, topNav, topNavLabels, stats,
  whyAlpha, sectors, useCases, sensors, platforms, steps, safeguards, values, engagements, partnerServices,
  ahl, trainingAudiences, trainingPath, faqs,
} from "./content";

const waLink = (t: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
const GENERAL_ENQUIRY = "Hello Alpha Surveillance, I would like to make an enquiry.";
const FORMSPREE_URL = "https://formspree.io/f/maejweqz";

async function sendToFormspree(form: HTMLFormElement) {
  try {
    const res = await fetch(FORMSPREE_URL, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    return res.ok;
  } catch {
    return false;
  }
}

const services = [
  [Eye, "Aerial surveillance & monitoring", "Planned observation of facilities, perimeters, corridors and sites, delivered as time-stamped imagery, video and georeferenced records."],
  [ClipboardList, "Infrastructure inspection support", "Visual and thermal observation of pipelines, power lines, towers, substations and industrial assets, flagging where qualified ground inspection should focus."],
  [MapIcon, "Geospatial mapping", "Photogrammetry, orthomosaics, terrain models and GIS-compatible outputs. LiDAR where equipment and project conditions allow."],
  [Thermometer, "Specialist sensors", "RGB, thermal and multispectral payloads matched to the mission, subject to calibration, conditions and suitability."],
  [Cpu, "UAS acquisition & lifecycle support", "Requirements definition, platform review, sourcing, configuration, registration, deployment and maintenance coordination."],
  [Wrench, "Planning, training & technical services", "Mission planning, site assessment, crew support, data processing, technical reporting and approved equipment familiarisation."],
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState("General enquiry");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const SEND_ERROR = `Sorry, your message did not send. Please try again or email ${EMAIL}.`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); setApplyOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || applyOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, applyOpen]);

  function openApplication() { setMenuOpen(false); setSubmitted(false); setError(""); setApplyOpen(true); }

  function chooseTopic(t: string) { setTopic(t); setSent(false); setError(""); }

  async function submitApplication(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true); setError("");
    if (await sendToFormspree(form)) setSubmitted(true); else setError(SEND_ERROR);
    setSending(false);
  }

  async function submitContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true); setError("");
    if (await sendToFormspree(form)) setSent(true); else setError(SEND_ERROR);
    setSending(false);
  }

  return <main>
    <div className="top-bar">
      <div className="top-bar-inner">
        <a href={`tel:${PHONE_LINK}`}><Phone size={13}/> {PHONE}</a>
        <a href={`mailto:${EMAIL}`}><Mail size={13}/> {EMAIL}</a>
        <a href={waLink(GENERAL_ENQUIRY)} target="_blank" rel="noopener noreferrer"><MessageCircle size={13}/> WhatsApp {WA_DISPLAY}</a>
      </div>
    </div>

    <header className="site-header">
      <a className="brand" href="#home" aria-label="Alpha Surveillance Services Limited, home"><Image src="/alpha-logo.jpg" alt="Alpha Surveillance Services Limited" width={230} height={92} priority /></a>
      <nav className="top-nav" aria-label="Primary">{topNav.map(id => <a key={id} href={`#${id}`}>{topNavLabels[id]}</a>)}</nav>
      <div className="header-actions">
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={21}/> <span>MENU</span></button>
        <a className="button button-small" href="#contact" onClick={() => chooseTopic("Request a briefing")}>Request a briefing <ArrowUpRight size={16}/></a>
      </div>
    </header>

    {menuOpen && <div className="drawer-backdrop" onClick={() => setMenuOpen(false)}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Site navigation" onClick={e => e.stopPropagation()}>
        <div className="drawer-top"><span className="eyebrow">NAVIGATION</span><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X/></button></div>
        <div className="drawer-links">{navItems.map(([label, id], i) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><small>{String(i + 1).padStart(2, "0")}</small>{label}<ArrowUpRight size={18}/></a>)}</div>
        <div className="drawer-bottom"><p>Call {PHONE}</p><button className="button" onClick={openApplication}>Start my pilot journey <ArrowUpRight size={17}/></button></div>
      </aside>
    </div>}

    <section className="hero" id="home">
      <HeroArt />
      <div className="hero-shade"/>
      <div className="hero-content">
        <div className="eyebrow light"><span className="eyebrow-line"/> ALPHA SURVEILLANCE SERVICES LIMITED</div>
        <h1>Greater visibility.<br/><em>Better intelligence.</em></h1>
        <p className="hero-copy">Aerial intelligence, UAS services and geospatial solutions for organisations that manage critical assets, complex environments and public safety. More confident decisions, from above.</p>
        <div className="hero-buttons">
          <a className="button button-light" href="#contact" onClick={() => chooseTopic("Request a briefing")}>Request a briefing <ArrowUpRight size={17}/></a>
          <a className="text-link light-link" href="#services">Explore our services <span>↓</span></a>
        </div>
        <div className="hero-foot"><span>AERIAL INTELLIGENCE | ADVANCED SURVEILLANCE | GEOSPATIAL SOLUTIONS</span></div>
      </div>
    </section>

    <section className="stats-strip" aria-label="Alpha at a glance">
      {stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
    </section>

    <section className="section" id="about">
      <div className="section-kicker">01 / ABOUT ALPHA</div>
      <div className="about-grid">
        <h2>Our role is not just to put an aircraft in the air. <em>It is to turn a requirement into usable information.</em></h2>
        <div className="about-copy">
          <p className="lead">Alpha Surveillance Services Limited (ASSL) is a Nigeria-based aerial technology and operational services company supporting public and private organisations.</p>
          <p>We combine aviation-informed planning, aerial data acquisition, specialist sensors and geospatial processing. Every assignment starts with the client&apos;s operational question, the area to cover, the risks to manage and the information needed to act.</p>
          <p><strong>Mission.</strong> To deliver dependable aerial intelligence and geospatial solutions that help organisations improve visibility, protect assets and make better-informed decisions.</p>
          <p><strong>Vision.</strong> To become a trusted African provider of integrated aerial intelligence, surveillance and geospatial technology, recognised for operational discipline and responsible delivery.</p>
        </div>
      </div>
      <div className="why-row">{whyAlpha.map(([t, d], i) => <div key={t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
    </section>

    <section className="section training-section" id="services">
      <div className="section-heading"><div><div className="section-kicker">02 / SERVICES</div><h2>What we <em>deliver.</em></h2></div><p>Delivered as a defined standalone assignment or built into your wider engineering, security, maintenance or environmental programme.</p></div>
      <div className="service-grid">{services.map(([Icon, t, d], i) => <article className="service-card" key={t}><div className="service-top"><span>{String(i + 1).padStart(2, "0")}</span><Icon size={26}/></div><h3>{t}</h3><p>{d}</p></article>)}</div>
      <div className="duration-note"><div className="duration-icon"><ShieldCheck/></div><div><strong>Aerial inspection complements specialist inspection. It does not replace it.</strong><p>Observations that need technical diagnosis are referred to appropriately qualified engineers and specialists.</p></div></div>

      <h3 className="sub-heading">From requirement to output</h3>
      <div className="table-wrap"><table className="usecase-table">
        <thead><tr><th>Operational requirement</th><th>How Alpha supports it</th><th>Typical output</th></tr></thead>
        <tbody>{useCases.map(([a, b, c]) => <tr key={a}><td data-label="Requirement"><strong>{a}</strong></td><td data-label="Support">{b}</td><td data-label="Output">{c}</td></tr>)}</tbody>
      </table></div>
    </section>

    <section className="applications-section" id="sectors">
      <div className="applications-photo" role="img" aria-label="Surveillance helicopter in flight"/>
      <div className="applications-content"><div className="section-kicker light">03 / SECTORS</div><h2>One capability.<br/><em>Many operating environments.</em></h2>
        <div className="sector-list">{sectors.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></div>
    </section>

    <section className="section" id="technology">
      <div className="section-heading"><div><div className="section-kicker">04 / TECHNOLOGY</div><h2>The mission leads.<br/><em>The technology follows.</em></h2></div><p>We weigh area, terrain, resolution, endurance, payload, weather, airspace and deliverables before recommending a platform or sensor.</p></div>
      <div className="tech-grid">
        <div>
          <h3 className="sub">Sensors and data</h3>
          <ul className="tech-list">{sensors.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
        </div>
        <div>
          <h3 className="sub">Platform categories</h3>
          <ul className="tech-list">{platforms.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
        </div>
      </div>
    </section>

    <section className="section training-section" id="process">
      <div className="section-heading"><div><div className="section-kicker">05 / HOW WE DELIVER</div><h2>A structured workflow,<br/><em>start to close-out.</em></h2></div><p>Safety, airspace approvals, permissions and data handling are planned into every mission before deployment.</p></div>
      <div className="steps-grid">{steps.map(([t, d], i) => <div className="step" key={t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
    </section>

    <section className="section safety-section" id="safety">
      <div className="section-kicker light">06 / SAFETY & COMPLIANCE</div>
      <div className="safety-grid">
        <div>
          <h2>Trust is built on <em>safe, authorised flying.</em></h2>
          <p className="safety-lead">Assignments are subject to applicable Nigerian laws, aviation and airspace requirements, site permissions and privacy obligations. Alpha will not undertake work where the required permissions, competence, equipment or safe operating conditions are absent.</p>
          <div className="values-row">{values.map(([t, d]) => <div key={t}><strong>{t}</strong><p>{d}</p></div>)}</div>
        </div>
        <ul className="safeguard-list">{safeguards.map(s => <li key={s}><CheckCircle2 size={18}/>{s}</li>)}</ul>
      </div>
    </section>

    <section className="section record-section" id="record">
      <div className="section-kicker">07 / OPERATIONAL RECORD</div>
      <div className="record-grid">
        <div>
          <h2>Leadership with <em>real aviation experience.</em></h2>
          <div className="people">
            <div><h3>Oluwatobi Ajibade PPL, RPL</h3><span>Chief Executive Officer</span><p>Executive leadership, strategic direction and corporate oversight.</p></div>
            <div><h3>Squadron Leader Alex Ajibade (Rtd)</h3><span>Chief of Operations</span><p>Former Nigerian Air Force officer with more than 40 years across military aviation and the private sector. Pilot-in-command for the Presidency from 1999 to 2007.</p></div>
          </div>
          <h3 className="sub">Selected engagements</h3>
          <ul className="engagements">{engagements.map(([o, d]) => <li key={o}><strong>{o}</strong><span>{d}</span></li>)}</ul>
        </div>
        <div className="record-photos">
          <figure><Image src="/field-kaduna.jpg" alt="Helicopter surveillance and search-and-rescue in Kaduna" width={620} height={413}/><figcaption>Helicopter aerial surveillance and search-and-rescue activity in Kaduna during police support operations.</figcaption></figure>
          <figure><Image src="/field-police-airwing.jpg" alt="Chief of Operations with military and police personnel beside a Nigeria Police helicopter" width={1080} height={810}/><figcaption>Our Chief of Operations with Nigerian military personnel and police officers beside a Nigeria Police helicopter.</figcaption></figure>
        </div>
      </div>
    </section>

    <section className="section group-section" id="partners">
      <div className="section-kicker light">08 / PARTNERS</div>
      <h2>Aviation experience <em>that extends what we deliver.</em></h2>
      <div className="partner-grid">
        <article className="partner-card">
          <div className="partner-logo"><Image src="/partner-alpha-helicopters.webp" alt={ahl.name} width={768} height={146}/></div>
          <h3>{ahl.name}</h3>
          <p>{ahl.blurb}</p>
          <div className="ahl-facts">{ahl.facts.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div>
          <ul className="group-list">{partnerServices.map(s => <li key={s}><CheckCircle2 size={16}/>{s}</li>)}</ul>
          <a className="inline-link light-link" href={ahl.url} target="_blank" rel="noopener noreferrer">Visit alphahelicopters.ng <ArrowUpRight size={16}/></a>
        </article>
       
<article className="partner-card">
  <div className="partner-logo">
    <img
      src="/cipher-logo.webp"
      alt="Cipher Educational Consult Limited"
      style={{
        width: "100%",
        maxWidth: "260px",
        height: "auto",
        objectFit: "contain"
      }}
    />
  </div>
  <h3>Cipher Educational Consult Limited</h3>
  <p>An Abuja-based international education consultancy and youth development organisation, working with Alpha on training and youth skills pathways.</p>
  <a className="inline-link light-link" href="https://cipherconsult.com.ng" target="_blank" rel="noopener noreferrer">
    Visit cipherconsult.com.ng <ArrowUpRight size={16}/>
  </a>
</article>
  
<article className="partner-card">
  <div className="partner-logo">
    <Image
      src="/partner-icare-family-vision.webp"
      alt="iCare Family Vision"
      width={200}
      height={200}
    />
  </div>

  <h3>iCare Family Vision</h3>

  <p>
    A family-focused eye-care provider offering comprehensive
    eye examinations and vision-care services.
  </p>

  <a
    className="inline-link light-link"
    href="https://icarefamilyvision.org/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit iCare Family Vision <ArrowUpRight size={16}/>
  </a>
</article>

<article className="partner-card">
  <div className="partner-logo">
    <Image
      src="/partner-nini-communications.webp"
      alt="NINI Communications Nigeria Limited"
      width={575}
      height={514}
    />
  </div>

  <h3>NINI Communications Nigeria Limited</h3>

  <p>
    A technology and electronics retail company specialising
    in brand-new and professionally refurbished computers,
    mobile phones, drones and accessories.
  </p>

  <div className="group-list">
    <li>
      <Phone size={16}/>
      +234 703 204 4564
    </li>
    <li>
      <MapPin size={16}/>
      No. 4, Suite 20, Oremeji Street, Computer Village,
      Ikeja, Lagos.
    </li>
  </div>
</article>

<article className="partner-card">
  <div className="partner-logo">
    <Image
      src="/partner-out3rspace.webp"
      alt="Out3rSpace"
      width={600}
      height={593}
    />
  </div>

  <h3>Out3rSpace</h3>

  <p>
    A multi-disciplinary enterprise working across AI and DevOps
    intelligence, commercial music strategy and executive talent
    representation. It launches high-growth ideas and connects vetted,
    all-round talent with global organisations.
  </p>
</article>
        
      </div>
    </section>

    <section className="section training-section" id="training">
      <div className="section-heading"><div><div className="section-kicker">09 / DRONE PILOT TRAINING</div><h2>Learn to operate<br/><em>with confidence.</em></h2></div><p>Structured pathways that build a sound foundation in drone flight and responsible operational practice.</p></div>
      <div className="course-grid">
        <article className="course-card course-dark"><div className="course-top"><span>PROGRAMME 01</span><Crosshair/></div><div><div className="course-tag">VLOS</div><h3>Visual Line<br/>of Sight</h3><p>Knowledge and practical skills to operate a drone while maintaining direct visual contact with the aircraft.</p></div><div className="course-bottom"><span>FOUNDATIONAL FLIGHT TRAINING</span><button onClick={openApplication}>Enquire <ArrowUpRight size={16}/></button></div></article>
        <article className="course-card course-blue"><div className="course-top"><span>PROGRAMME 02</span><RadioTower/></div><div><div className="course-tag">BVLOS</div><h3>Beyond Visual<br/>Line of Sight</h3><p>Procedures, planning and operational considerations involved in BVLOS activity.</p></div><div className="course-bottom"><span>ADVANCED OPERATIONAL TRAINING</span><button onClick={openApplication}>Enquire <ArrowUpRight size={16}/></button></div></article>
      </div>
      <div className="duration-note"><div className="duration-icon"><Plane/></div><div><strong>Standard training duration: 6 weeks</strong><p>Four weeks of VLOS followed by two weeks of BVLOS. Institutional schedules may be adapted. Alpha states that its training certificate is NCAA-approved. This is distinct from any individual remote-pilot licence or operational authorisation that may be required.</p></div></div>

      <div className="training-split">
        <div>
          <h3 className="sub-heading">Who it is for</h3>
          <ul className="audience-list">{trainingAudiences.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
        </div>
        <div>
          <h3 className="sub-heading">Your path</h3>
          <ol className="path-list">{trainingPath.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol>
          <button className="button" onClick={openApplication}>Start my pilot journey <ArrowUpRight size={17}/></button>
        </div>
      </div>
    </section>

    <section className="section" id="faq">
      <div className="section-heading"><div><div className="section-kicker">10 / FAQ</div><h2>Common <em>questions.</em></h2></div><p>Can&apos;t find your answer? Call, WhatsApp or email us.</p></div>
      <div className="faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
    </section>

    <section className="cta-band">
      <div><div className="section-kicker light">READY WHEN YOU ARE</div><h2>Tell us what you need <em>to see.</em></h2></div>
      <a className="button button-light" href="#contact" onClick={() => chooseTopic("Request a briefing")}>Request a briefing <ArrowUpRight size={17}/></a>
    </section>

    <section className="section contact-section" id="contact">
      <div className="section-kicker">11 / CONTACT</div>
      <div className="contact-grid">
        <div>
          <h2>Get in <em>touch.</em></h2>
          <ul className="contact-list">
            <li><Phone size={18}/><div><strong>Call</strong><a href={`tel:${PHONE_LINK}`}>{PHONE}</a></div></li>
            <li><MessageCircle size={18}/><div><strong>WhatsApp</strong><a href={waLink(GENERAL_ENQUIRY)} target="_blank" rel="noopener noreferrer">{WA_DISPLAY}</a></div></li>
            <li><Mail size={18}/><div><strong>Email</strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></li>
            {offices.map(o => <li key={o.name}><MapPin size={18}/><div><strong>{o.name}</strong><a href={mapLink(o.address)} target="_blank" rel="noopener noreferrer">{o.address}</a></div></li>)}
          </ul>
        </div>
        {sent ? <div className="success-state contact-form" role="status"><CheckCircle2 size={42}/><h3>{topic === "Request a briefing" ? "Your briefing request has been sent." : "Your enquiry has been sent."}</h3><p>Our team will get back to you.</p><button className="button" onClick={() => setSent(false)}>Send another</button></div> :
        <form className="application-form contact-form" action={FORMSPREE_URL} method="POST" onSubmit={submitContact}>
          <div className="form-section-title">{topic.toUpperCase()}</div>
          <input type="hidden" name="_subject" value={`${topic} - Alpha Surveillance website`}/>
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }}/>
          <label>Subject<select name="requestType" value={topic} onChange={e => setTopic(e.target.value)}><option>General enquiry</option><option>Request a briefing</option></select></label>
          <div className="form-row"><label>Full name<input required name="name" autoComplete="name"/></label><label>Organisation<input name="org" autoComplete="organization"/></label></div>
          <div className="form-row"><label>Phone<input required type="tel" name="phone" autoComplete="tel"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label></div>
          <label>Service of interest<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s[1]}>{s[1]}</option>)}<option>Drone pilot training</option><option>Other</option></select></label>
          <label>Message<textarea required name="message" rows={4} placeholder="Describe the area, asset or requirement"/></label>
          <p className="privacy-note">Your details are used only to respond to your message.</p>
          {error && <p className="privacy-note" role="alert">{error}</p>}
          <button className="button submit-button" type="submit" disabled={sending}>{sending ? "Sending..." : topic === "Request a briefing" ? "Request briefing" : "Send enquiry"} <ArrowUpRight size={17}/></button>
        </form>}
      </div>
    </section>

    <footer className="footer">
      <div className="footer-main">
        <div><Image src="/alpha-logo.jpg" alt="Alpha Surveillance Services Limited" width={210} height={84}/><p>Greater visibility. Better intelligence.<br/>More confident decisions.</p></div>
        <div className="footer-contact"><span className="section-kicker light">CONTACT</span>
          <p><a href={`tel:${PHONE_LINK}`}>{PHONE}</a><br/><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p>{offices.map(o => <span key={o.name}>{o.name}: {o.short}<br/></span>)}</p>
        </div>
        <div className="footer-nav"><span className="section-kicker light">EXPLORE</span>{navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Alpha Surveillance Services Limited. All rights reserved.</span><span>All operations are subject to applicable Nigerian aviation law, airspace approvals and site permissions.</span></div>
    </footer>

    <a className="wa-float" href={waLink(GENERAL_ENQUIRY)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={26}/></a>

    {applyOpen && <div className="modal-backdrop" onClick={() => setApplyOpen(false)}><div className="application-modal" role="dialog" aria-modal="true" aria-label="Pilot training application" onClick={e => e.stopPropagation()}>
      <div className="modal-header"><div><span className="section-kicker">ALPHA / PILOT APPLICATION</span><h2>Start my <em>pilot journey.</em></h2><p>Share your details and programme of interest. Our team will follow up with the next steps.</p></div><button className="icon-button" onClick={() => setApplyOpen(false)} aria-label="Close application"><X/></button></div>
      {submitted ? <div className="success-state"><CheckCircle2 size={42}/><h3>Your application has been sent.</h3><p>Our team will follow up with the next steps.</p><button className="button" onClick={() => setApplyOpen(false)}>Close</button></div> :
      <form className="application-form" action={FORMSPREE_URL} method="POST" onSubmit={submitApplication}>
        <input type="hidden" name="_subject" value="Pilot training application - Alpha Surveillance website"/>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }}/>
        <div className="form-section-title">PERSONAL INFORMATION</div>
        <label>Full name<input required name="fullName" autoComplete="name" placeholder="Enter your full name"/></label>
        <div className="form-row"><label>Date of birth<input required type="date" name="dob"/></label><label>Gender<select required name="gender" defaultValue=""><option value="" disabled>Select gender</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label></div>
        <label>Nationality<input required name="nationality" placeholder="e.g. Nigerian"/></label>
        <div className="form-section-title">CONTACT INFORMATION</div>
        <div className="form-row"><label>Phone number<input required type="tel" name="phone" autoComplete="tel" placeholder="+234..."/></label><label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label></div>
        <label>Residential address<textarea required name="address" rows={2} placeholder="Enter your residential address"/></label>
        <div className="form-section-title">PROGRAMME OF INTEREST</div>
        <label>Choose a programme<select required name="programme" defaultValue=""><option value="" disabled>Select a training programme</option><option>VLOS – Visual Line of Sight</option><option>BVLOS – Beyond Visual Line of Sight</option><option>Combined VLOS + BVLOS Training</option></select></label>
        <p className="privacy-note">Your details are used only to respond to your training enquiry.</p>
        {error && <p className="privacy-note" role="alert">{error}</p>}
        <button className="button submit-button" type="submit" disabled={sending}>{sending ? "Sending..." : "Submit application"} <ArrowUpRight size={17}/></button>
      </form>}
    </div></div>}
  </main>;
}