// All site copy and contact details live here so they can be edited in one place.

export const PHONE = "+234 913 175 6100";
export const PHONE_LINK = "+2349131756100";
export const WA_NUMBER = "2349156036609";
export const WA_DISPLAY = "+234 915 603 6609";
export const EMAIL = "info@assl.com.ng";
export const SITE_URL = "https://www.assl.com.ng";

// Addresses are taken from alphahelicopters.ng
export const offices = [
  { name: "Head Office", address: "9, Ishola Olaotan Street, Joju Road, Sango Ota, Ogun State, Nigeria", short: "Sango Ota, Ogun State" },
  { name: "Abuja Office", address: "Nigerian Police Air Wing, International Airport, Abuja", short: "Nigerian Police Air Wing, Abuja Airport" },
  { name: "Port Harcourt Base", address: "NAF Base, Port Harcourt, Rivers State, Nigeria", short: "NAF Base, Port Harcourt" },
];

export const stats = [
  ["9", "Licensed pilots"],
  ["11", "Operational crew"],
  ["40+", "Years of leadership aviation experience"],
  ["3", "Offices and bases across Nigeria"],
];

export const topNavLabels: Record<string, string> = {
  services: "Services", sectors: "Sectors", technology: "Technology", partners: "Partners", training: "Training", contact: "Contact",
};

// Facts below are taken from alphahelicopters.ng
export const ahl = {
  name: "Alpha Helicopters Limited",
  url: "https://alphahelicopters.ng/",
  blurb: "A fully indigenous Nigerian aviation company, incorporated in 1999, providing charter, offshore and emergency flight services across Nigeria and West Africa.",
  facts: [
    ["1999", "Incorporated"],
    ["25+", "Years flying Nigeria & West Africa"],
    ["3", "Operational bases: Ogun, Abuja, Port Harcourt"],
    ["JAA · FAA · NCAA", "Standards under which its pilots and engineers are licensed"],
  ],
};

export const trainingAudiences = [
  ["Aspiring drone pilots", "Build a sound foundation in drone flight and responsible operating practice."],
  ["Security and public-safety agencies", "Approved equipment familiarisation and user training alongside UAS acquisition support."],
  ["Energy, mining and infrastructure teams", "Equip in-house staff to run inspection, mapping and monitoring flights."],
  ["Students and institutions", "Schedules can be adapted for institutional groups."],
];

export const trainingPath = [
  ["Enquire", "Tell us your goal and preferred programme."],
  ["Register", "Share your details and confirm your start date with our team."],
  ["VLOS training", "Four weeks of foundational flight training."],
  ["BVLOS training", "Two weeks of advanced operational training."],
];

export const mapLink =(address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const navItems = [
  ["About", "about"],
  ["Services", "services"],
  ["Sectors", "sectors"],
  ["Technology", "technology"],
  ["Our Process", "process"],
  ["Safety", "safety"],
  ["Partners", "partners"],
  ["Training", "training"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

export const topNav = ["services", "sectors", "technology", "partners", "training", "contact"];

export const whyAlpha = [
  ["Mission-led, not equipment-led", "We begin with your operational problem and select the right solution, not the other way round."],
  ["Aviation-informed delivery", "Operational leadership and crew coordination are central to how every assignment is planned and flown."],
  ["Cross-sector experience", "Energy, infrastructure, security, government, mining, agriculture and communications."],
  ["Decision-ready outputs", "Imagery and sensor data organised into agreed records, maps and reports, not just handed over."],
  ["Responsible operations", "Permissions, safety, airspace, privacy and information handling are part of mission planning."],
];

export const sectors = [
  ["Oil, gas, power & energy", "Pipeline right-of-way observation, facility records, power-line and transmission-corridor documentation, erosion and flooding records."],
  ["Security & public safety", "Approved perimeter observation, situational awareness, incident documentation and search-and-rescue imagery under the responsible agency."],
  ["Government & institutions", "UAS capability development, equipment acquisition assistance, approved training support and geospatial data services."],
  ["Mining & solid minerals", "Site and terrain mapping, access-route assessment, drainage documentation and stockpile measurement with a validated workflow."],
  ["Agriculture & environment", "Multispectral vegetation assessment and documentation of land-use, erosion and drainage change."],
  ["Real estate & construction", "Property imagery, site documentation, construction progress monitoring and facility records."],
  ["Media & events", "Authorised aerial photography and cinematography for productions, documentaries, corporate communications and events."],
];

export const useCases = [
  ["Pipeline corridor oversight", "Scheduled or targeted aerial observation of agreed sections", "Georeferenced imagery, time-stamped video and annotated corridor records"],
  ["Facility visibility", "Visual documentation of selected structures and surrounding areas", "Facility imagery, site maps and observation log"],
  ["Maintenance planning", "Aerial observation of visible conditions and locations needing closer review", "Annotated inspection-support report and follow-up locations"],
  ["Environmental observation", "Documentation of visible erosion, flooding, vegetation or land-use change", "Comparative imagery and mapped observations"],
  ["Incident review", "Aerial documentation after an authorised event or incident", "Time-stamped imagery, mapped records and an agreed data package"],
];

export const sensors = [
  ["RGB imaging & video", "Visual records and documentation."],
  ["Thermal imaging", "Temperature patterns that may need further technical review."],
  ["Multispectral", "Vegetation and agricultural assessment."],
  ["LiDAR & specialist payloads", "Where equipment and project conditions are suitable."],
  ["Photogrammetry & 3D", "Orthomosaics, terrain models and 3D outputs."],
  ["GIS-ready data", "Annotated imagery and technical reporting."],
];

export const platforms = [
  ["Enterprise multirotor", "Close-range inspection support, hovering, facility observation and targeted data capture."],
  ["Fixed-wing / VTOL", "Larger-area mapping and corridor coverage where conditions and platform capability suit."],
  ["Dock-enabled systems", "Repeatable, planned deployments at approved sites with suitable infrastructure and permissions."],
];

export const steps = [
  ["Define the requirement", "Confirm objective, target area, stakeholders, outputs and success criteria."],
  ["Assess and design the mission", "Review site, airspace, permissions, risks, aircraft, payloads, people and contingencies."],
  ["Mobilise and prepare", "Brief approved personnel, run checks and coordinate with client and site."],
  ["Execute and monitor", "Fly the agreed mission within approved boundaries and record relevant events."],
  ["Process and quality-check", "Organise and process data, then review quality, completeness and traceability."],
  ["Report, deliver and close out", "Hand over agreed maps, imagery, reports and data, with limitations and follow-up."],
];

export const safeguards = [
  "Pre-deployment site assessment and mission-specific risk review",
  "Weather, endurance, payload and emergency planning",
  "Airspace checks and approvals from the relevant authorities",
  "Coordination with site owners, operators and responsible agencies",
  "Pre-flight inspections, maintenance planning and crew briefings",
  "Secure handling, transfer, storage and access control of client information",
  "Technical review of observations before they are reported as potential anomalies",
];

export const values = [
  ["Safety", "We plan within the limits of competence, authorisation, equipment and conditions."],
  ["Integrity", "We distinguish verified findings from matters that need further investigation."],
  ["Confidentiality", "Client information is handled under agreed controls and applicable obligations."],
];

export const engagements = [
  ["Safe School Initiative", "Engagement involving the Presidency under the Joint Task Force (JTF)"],
  ["Nigerian Navy", "Pathfinder surveillance"],
  ["Nigeria Police Force", "Drone acquisition, maintenance and training"],
  ["COTCO (Cameroon Oil Transportation Company)", "Security surveillance"],
];

export const partnerServices = [
  "VIP and corporate charter",
  "Offshore logistics and crew changes",
  "Emergency medical airlift",
  "Aerial survey, mapping and pipeline inspection",
  "Aviation consultancy",
  "Corporate and sports group charter",
];

export const faqs = [
  ["What does Alpha Surveillance Services do?", "We provide aerial surveillance, infrastructure inspection support, geospatial mapping, specialist sensor operations, UAS equipment support and drone pilot training for public and private organisations in Nigeria."],
  ["Can drone inspection replace specialist engineering inspection?", "No. Aerial inspection complements specialist engineering inspection, non-destructive testing and asset-integrity assessment. Observations that need technical diagnosis are referred to appropriately qualified specialists."],
  ["Do you handle airspace approvals and site permissions?", "Yes. Airspace checks, approvals from the relevant authorities, client authority and site permissions are planned into every mission before deployment. We will not undertake work where required permissions, competence, equipment or safe conditions are absent."],
  ["What will I receive at the end of an assignment?", "Agreed deliverables, which may include georeferenced imagery, time-stamped video, maps, orthomosaics, annotated inspection-support reports and data files, plus a quality-control record and close-out report."],
  ["How is my data handled?", "Client information is handled under agreed controls for storage, transfer and access. Data-handling arrangements are set out in the project documentation before the mission."],
  ["Do you take on security-related work?", "Only within a lawful mandate, clearly defined client authority, appropriate agency coordination and the relevant aviation and privacy requirements."],
  ["How long is the drone pilot training?", "The standard programme runs for six weeks: four weeks of VLOS followed by two weeks of BVLOS. Institutional schedules can be adapted. Use the training enquiry form to register your interest."],
  ["How do I get started?", "Call, WhatsApp or email us, or use the enquiry form below. Tell us the area, asset or requirement and we will respond with the next steps."],
];
