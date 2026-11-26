 "use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Menu, X, ShieldCheck, Crosshair, RadioTower, Camera, ChevronDown, Plane, CheckCircle2 } from "lucide-react";

const navItems = [
  ["About Alpha", "about"],
  ["Training", "training"],
  ["Applications", "applications"],
  ["Why Alpha", "why-alpha"],
  ["Contact", "contact"],
];

function DroneMark() {
  return <div className="drone-float" aria-hidden="true">
    <svg viewBox="0 0 260 112" role="img">
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M74 49 38 27M186 49l36-22M74 66 38 88M186 66l36 22"/>
        <path d="M95 42 130 31l35 11 15 18-15 18-35 11-35-11-15-18z" fill="#eaf4ff"/>
        <path d="M117 51h26l10 9-10 9h-26l-10-9z" fill="#1f5fae"/>
        <path d="M125 80v13m10-13v13"/>
        <ellipse cx="31" cy="22" rx="27" ry="7"/><ellipse cx="229" cy="22" rx="27" ry="7"/>
        <ellipse cx="31" cy="93" rx="27" ry="7"/><ellipse cx="229" cy="93" rx="27" ry="7"/>
      </g>
      <circle cx="130" cy="60" r="5" fill="#2f80d1"/>
    </svg>
  </div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function openApplication() {
    setMenuOpen(false);
    setSubmitted(false);
    setApplyOpen(true);
  }

  return <main>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Alpha home">
        <Image src="/alpha-logo.jpg" alt="Alpha Surveillance Services Limited" width={230} height={92} priority />
      </a>
      <div className="header-actions">
        <span className="header-note">DRONE TRAINING &amp; AERIAL TECHNOLOGY</span>
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={21}/> <span>MENU</span></button>
        <button className="button button-small" onClick={openApplication}>Start my pilot journey <ArrowUpRight size={16}/></button>
      </div>
    </header>

    {menuOpen && <div className="drawer-backdrop" onClick={() => setMenuOpen(false)}>
      <aside className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-top"><span className="eyebrow">NAVIGATION</span><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X/></button></div>
        <div className="drawer-links">{navItems.map(([label, id], i) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><small>0{i+1}</small>{label}<ArrowUpRight size={18}/></a>)}</div>
        <div className="drawer-bottom"><p>Ready to take the next step?</p><button className="button" onClick={openApplication}>Start my pilot journey <ArrowUpRight size={17}/></button></div>
      </aside>
    </div>}

    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-shade"/>
      <div className="hero-content">
        <div className="eyebrow light"><span className="eyebrow-line"/> ALPHA SURVEILLANCE SERVICES LIMITED</div>
        <h1>See further.<br/><em>Fly smarter.</em></h1>
        <p className="hero-copy">Building practical drone skills for a world that increasingly works from above.</p>
        <div className="hero-buttons">
          <button className="button button-light" onClick={openApplication}>Start my pilot journey <ArrowUpRight size={17}/></button>
          <a className="text-link light-link" href="#training">Explore our training <span>↓</span></a>
        </div>
        <div className="hero-foot"><span>PROFESSIONAL DRONE PILOT TRAINING</span><span className="hero-index">01 / 05</span></div>
      </div>
      <DroneMark/>
      <div className="hero-coordinate">06° 27' N&nbsp; / &nbsp;03° 23' E</div>
    </section>

    <section className="trust-strip">
      <div><span className="strip-number">01</span><span>Structured pilot training</span></div>
      <div><span className="strip-number">02</span><span>VLOS &amp; BVLOS pathways</span></div>
      <div><span className="strip-number">03</span><span>Practical skills development</span></div>
    </section>

    <section className="section about-section" id="about">
      <div className="section-kicker">01 / ABOUT ALPHA</div>
      <div className="about-grid">
        <h2>Technology in the air.<br/><em>Capability on the ground.</em></h2>
        <div className="about-copy"><p className="lead">Alpha Surveillance Services Limited is focused on developing drone-piloting capability and practical understanding of unmanned aerial systems.</p><p>Our training approach connects flight knowledge, operational awareness and hands-on skills to prepare participants for the responsible use of drone technology.</p><a className="inline-link" href="#contact">Speak with our team <ArrowUpRight size={16}/></a></div>
      </div>
    </section>

    <section className="section training-section" id="training">
      <div className="section-heading"><div><div className="section-kicker">02 / TRAINING PATHWAYS</div><h2>Learn to operate<br/><em>with confidence.</em></h2></div><p>Training pathways designed to build a sound foundation in drone flight and operational practice.</p></div>
      <div className="course-grid">
        <article className="course-card course-dark"><div className="course-top"><span>PROGRAMME 01</span><Crosshair/></div><div><div className="course-tag">VLOS</div><h3>Visual Line<br/>of Sight</h3><p>Develop the knowledge and practical skills to operate a drone while maintaining direct visual contact with the aircraft.</p></div><div className="course-bottom"><span>FOUNDATIONAL FLIGHT TRAINING</span><button onClick={openApplication}>Enquire <ArrowUpRight size={16}/></button></div></article>
        <article className="course-card course-blue"><div className="course-top"><span>PROGRAMME 02</span><RadioTower/></div><div><div className="course-tag">BVLOS</div><h3>Beyond Visual<br/>Line of Sight</h3><p>Build an understanding of the procedures, planning and operational considerations involved in BVLOS activity.</p></div><div className="course-bottom"><span>ADVANCED OPERATIONAL TRAINING</span><button onClick={openApplication}>Enquire <ArrowUpRight size={16}/></button></div></article>
      </div>
      <div className="duration-note"><div className="duration-icon"><Plane/></div><div><strong>Standard training duration: 6 weeks</strong><p>Four weeks of VLOS training followed by two weeks of BVLOS training. Institutional schedules may be adapted to training requirements and safe delivery.</p></div></div>
    </section>

    <section className="applications-section" id="applications">
      <div className="applications-photo"/>
      <div className="applications-content"><div className="section-kicker light">03 / DRONE TECHNOLOGY</div><h2>One technology.<br/><em>Many possibilities.</em></h2><p>Drone capabilities are being applied across sectors where aerial perspectives, data capture and efficient observation can support better decisions.</p><div className="application-list"><div><Camera/> Aerial imaging &amp; mapping</div><div><ShieldCheck/> Inspection &amp; monitoring</div><div><RadioTower/> Surveying &amp; data collection</div></div></div>
    </section>

    <section className="section why-section" id="why-alpha">
      <div className="section-kicker">04 / THE ALPHA APPROACH</div><div className="why-grid"><h2>Training built around<br/><em>responsible capability.</em></h2><div className="why-items"><div><span>01</span><div><h3>Structured learning</h3><p>A clear progression from foundational flight concepts to more advanced operational knowledge.</p></div></div><div><span>02</span><div><h3>Practical orientation</h3><p>Learning that connects technical understanding with real operating considerations.</p></div></div><div><span>03</span><div><h3>Regulatory awareness</h3><p>Training that recognises the importance of aviation safety, procedures and applicable requirements.</p></div></div></div></div>
      <div className="approval-note"><ShieldCheck/><p><strong>Training approval and regulatory context</strong><br/>Alpha states that its training certificate is NCAA-approved. This is distinct from any separate individual remote-pilot licence or operational authorisation that may be required.</p></div>
    </section>

    <section className="cta-band"><div><div className="section-kicker light">YOUR NEXT STEP STARTS HERE</div><h2>Ready to begin your<br/><em>pilot journey?</em></h2></div><button className="button button-light" onClick={openApplication}>Start my pilot journey <ArrowUpRight size={17}/></button></section>

    <footer id="contact" className="footer"><div className="footer-main"><div><Image src="/alpha-logo.jpg" alt="Alpha Surveillance Services Limited" width={210} height={84}/><p>Drone training. Aerial technology.<br/>Practical capability.</p></div><div className="footer-contact"><span className="section-kicker light">CONTACT ALPHA</span><p>Speak with our team about training programmes and enrolment.</p><button className="footer-apply" onClick={openApplication}>Make an enquiry <ArrowUpRight size={16}/></button></div><div className="footer-nav"><span className="section-kicker light">EXPLORE</span>{navItems.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Alpha Surveillance Services Limited</span><span>DRONE TRAINING &amp; AERIAL TECHNOLOGY</span></div></footer>

    {applyOpen && <div className="modal-backdrop" onClick={() => setApplyOpen(false)}><div className="application-modal" onClick={e => e.stopPropagation()}>
      <div className="modal-header"><div><span className="section-kicker">ALPHA / PILOT APPLICATION</span><h2>Start my <em>pilot journey.</em></h2><p>Share your details and programme of interest. Our team can follow up with the next steps.</p></div><button className="icon-button" onClick={() => setApplyOpen(false)} aria-label="Close application"><X/></button></div>
      {submitted ? <div className="success-state"><CheckCircle2 size={42}/><h3>Application details captured in this preview.</h3><p>This demo does not send or store your information. A secure submission service will be connected before the website goes live for applicants.</p><button className="button" onClick={() => setApplyOpen(false)}>Close</button></div> :
      <form className="application-form" onSubmit={e => {e.preventDefault();setSubmitted(true);}}>
        <div className="form-section-title">PERSONAL INFORMATION</div>
        <label>Full name<input required name="fullName" autoComplete="name" placeholder="Enter your full name"/></label>
        <div className="form-row"><label>Date of birth<input required type="date" name="dob"/></label><label>Gender<select required name="gender" defaultValue=""><option value="" disabled>Select gender</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label></div>
        <label>Nationality<input required name="nationality" placeholder="e.g. Nigerian"/></label>
        <div className="form-section-title">CONTACT INFORMATION</div>
        <div className="form-row"><label>Phone number<input required type="tel" name="phone" autoComplete="tel" placeholder="+234..."/></label><label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label></div>
        <label>Residential address<textarea required name="address" rows={2} placeholder="Enter your residential address"/></label>
        <div className="form-section-title">PROGRAMME OF INTEREST</div>
        <label>Choose a programme<select required name="programme" defaultValue=""><option value="" disabled>Select a training programme</option><option>VLOS – Visual Line of Sight</option><option>BVLOS – Beyond Visual Line of Sight</option><option>Combined VLOS + BVLOS Training</option></select></label>
        <p className="privacy-note">Your information will be used to respond to your training enquiry. The live submission and privacy arrangements will be configured before public launch.</p>
        <button className="button submit-button" type="submit">Submit application <ArrowUpRight size={17}/></button>
      </form>}
    </div></div>}
  </main>;
}
