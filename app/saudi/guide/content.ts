// All the text of the Saudi relocation guide. Each entry becomes one page at /saudi/guide/<slug>.
// To correct a fact, edit it here and change that page's `updated` date if it differs from UPDATED.

export type Block =
  | string // a paragraph
  | { list: string[] }
  | { steps: string[] }
  | { note: string }
  | { map: true }
  | { exitsMap: true }
  | { text: string; lang: string } // a paragraph in another language
  | { table: [string, string][] };

export type Topic = {
  slug: string;
  group: string;
  /** Short name for menus. */
  name: string;
  /** The question a reader would ask. Used as the page heading and title. */
  question: string;
  description: string;
  /** Answers the question on its own, before any detail. */
  answer: string;
  sections: [heading: string, ...blocks: Block[]][];
  sources?: [label: string, url: string][];
  related: string[];
  updated?: string;
};

export const UPDATED = "2026-12-30";

export const GROUPS = [
  "Before you travel",
  "Your first 30 days",
  "Finding a home",
  "Money",
  "Everyday life",
  "Work, family and settling in",
];

const GOV_UK: [string, string] = ["UK government travel advice for Saudi Arabia", "https://www.gov.uk/foreign-travel-advice/saudi-arabia"];
const ABSHER: [string, string] = ["Absher", "https://www.absher.sa"];
const EJAR: [string, string] = ["Ejar", "https://www.ejar.sa/en"];
const REGA: [string, string] = ["Real Estate General Authority: brokerage law", "https://rega.gov.sa/en/rules-regulations-and-guidelines/rules/real-estate-brokerage-law/"];

export const TOPICS: Topic[] = [
  {
    slug: "moving-to-saudi-arabia-steps",
    group: "Before you travel",
    name: "The whole move, step by step",
    question: "How do you move to Saudi Arabia for work, step by step?",
    description: "The full order of a work move to Saudi Arabia, from signing a contract to getting your Iqama, bank account and home.",
    answer:
      "You sign a contract, your employer applies for your work visa, and you give your fingerprints at a visa centre. After you land, you take a medical test, receive your Iqama (residency ID), then set up Absher, your National Address and a bank account before renting a home.",
    sections: [
      ["Before you travel", { steps: ["Sign your contract.", "Your employer starts the visa paperwork.", "Get your police certificate and have your degree verified, if your role needs it.", "Attend your biometrics appointment.", "Receive your visa and check every detail on it.", "Check travel advice and insurance, then book your flight."] }],
      ["When you arrive", { steps: ["Buy a SIM card.", "Move into temporary accommodation.", "Take the medical test your employer arranges."] }],
      ["Once your medical is cleared", { steps: ["Your employer issues your Iqama.", "Activate Absher, then Nafath.", "Register your National Address.", "Open a bank account.", "Look for a home and sign the contract through Ejar.", "Set up electricity, internet and drinking water."] }],
      ["Why the order matters", "Each step unlocks the next. You can’t open a bank account without an Iqama, for example, and you need an Iqama to sign a rental contract. In our experience, most delays come from one missing document or from setting up Absher late."],
    ],
    related: ["pre-arrival-checklist", "saudi-work-visa-process", "iqama"],
  },
  {
    slug: "pre-arrival-checklist",
    group: "Before you travel",
    name: "Document checklist",
    question: "What documents do you need before moving to Saudi Arabia?",
    description: "A checklist of the documents and preparation most professionals need before moving to Saudi Arabia for work.",
    answer:
      "Most professionals need a signed contract, a passport valid for at least six months, a police certificate, their verified degree certificate and passport photos. Some employers also ask for a medical before you travel, and family members need marriage or birth certificates.",
    sections: [
      ["Documents to gather", { list: ["Signed employment contract", "Passport with at least six months left", "Police clearance certificate (ACRO in the UK)", "Original degree certificate and transcripts", "Passport-sized photos", "Marriage and birth certificates, if family will join you", "Pre-arrival medical results, only if your employer or visa type asks for them"] }],
      ["What your employer does", { list: ["Submits your visa application through official Saudi channels", "Assigns your official job title, which may differ from your real role", "Gets the visa number you need for your biometrics appointment"] }],
      ["Confirm in writing before you go", { list: ["Flights", "Temporary accommodation, and for how long", "Relocation and housing allowances", "What happens if your start date moves", "Security, evacuation and insurance arrangements"] }],
      ["A tip that saved us time", "Keep one digital folder and one paper folder with everything in them. Make sure your name matches your passport exactly on every document, because small differences cause delays."],
    ],
    related: ["degree-attestation", "saudi-work-visa-process", "before-you-fly"],
  },
  {
    slug: "saudi-work-visa-process",
    group: "Before you travel",
    name: "Work visa process",
    question: "How long does a Saudi work visa take?",
    description: "How the Saudi work visa works, who does what, typical timings and the most common causes of delay.",
    answer:
      "Allow anything from a few weeks to a few months. The employer’s part takes longest and varies most. After that, expect roughly 2 to 10 days for a visa number, 1 to 2 weeks for a biometrics appointment, and 2 to 5 working days for the visa itself.",
    sections: [
      ["Typical timings", { table: [["Employer’s application", "A few weeks to a few months"], ["Visa number issued", "2 to 10 days"], ["Biometrics appointment", "1 to 2 weeks, depending on location"], ["Visa issued", "2 to 5 working days"]] }, "These are based on our own move and what other expats told us. They are not official targets."],
      ["Who does what", { list: ["Your employer applies, uploads your documents and receives the visa number.", "You provide documents, attend biometrics and hand over your passport.", "The visa centre checks your documents, takes your fingerprints and sends your passport for the visa."] }],
      ["What usually causes delays", { list: ["A degree that hasn’t been verified", "A job title that doesn’t match in the system", "Missing or incorrect documents", "A busy visa centre", "Your employer being slow to finish its part"] }],
      ["When your visa arrives", { list: ["Check your name, passport number, job title and employer.", "Make sure you got your original passport back.", "Keep the A4 copy of the visa. You will need it at the airport."] }, { note: "Don’t book a flight you can’t change until the visa is in your hands." }],
    ],
    sources: [["Saudi Ministry of Foreign Affairs visa portal", "https://visa.mofa.gov.sa"]],
    related: ["biometrics-appointment", "degree-attestation", "before-you-fly"],
  },
  {
    slug: "biometrics-appointment",
    group: "Before you travel",
    name: "Biometrics appointment",
    question: "What happens at a Saudi visa biometrics appointment?",
    description: "What to bring to your Saudi visa biometrics appointment, what happens there and how long it takes.",
    answer:
      "Staff check your identity and documents, take your fingerprints and a photo, and keep your passport while the visa is processed. It usually takes under 45 minutes, unless the centre is very busy.",
    sections: [
      ["What to bring", { list: ["Original passport", "Visa application printout or reference number", "Verified degree certificate", "Police clearance certificate", "Documents for family members, if they are applying with you", "Photocopies of everything, even if nobody asked for them"] }],
      ["On the day", { steps: ["Arrive about 15 minutes early.", "Check in, which takes 5 to 15 minutes.", "Hand over your documents and give your fingerprints, which takes 10 to 20 minutes.", "Leave your passport and take the receipt or tracking reference."] }],
      ["Good to know", "In the UK, appointments are at the Tasheer visa centre. A visa agent can help you prepare, but in our experience can’t come in with you."],
    ],
    related: ["saudi-work-visa-process", "pre-arrival-checklist"],
  },
  {
    slug: "degree-attestation",
    group: "Before you travel",
    name: "Degree attestation",
    question: "Do you need to attest your degree for a Saudi work visa?",
    description: "How degree attestation works for a Saudi work visa, including apostille, the Saudi Cultural Mission and digital verification.",
    answer:
      "Usually yes, if you are applying for a professional role. Depending on your country and job, you may need an apostille plus a check by the Saudi Cultural Mission, or a digital verification instead. Ask your visa agent which route applies before you pay for anything.",
    sections: [
      ["What gets checked", { list: ["That your degree is genuine", "That it fits the job you were hired for", "How long the course was", "Whether you studied in a classroom rather than by distance learning"] }],
      ["The possible routes", { list: ["Apostille: a stamp from your home country confirming the document is real. In the UK this comes from the Foreign, Commonwealth & Development Office.", "Saudi Cultural Mission: an extra Saudi check of the degree itself.", "Digital verification: some countries and professions use online systems, such as Mosadaqa or the Qualification Verification Program, which can replace some of the paper steps."] }, { note: "These rules have changed several times. Confirm the current route with your employer, agent or the Saudi embassy." }],
      ["What to do now", { steps: ["Ask which route applies to your nationality and job title.", "Find your original certificate and transcripts.", "Check that your name matches your passport.", "Start early, because Cultural Mission checks can take weeks or months.", "Keep the finished documents. You may need them again for family visas."] }],
    ],
    sources: [["UK government: get a document legalised", "https://www.gov.uk/get-document-legalised"]],
    related: ["pre-arrival-checklist", "saudi-work-visa-process"],
  },
  {
    slug: "before-you-fly",
    group: "Before you travel",
    name: "Before you fly",
    question: "What should you do before you fly to Saudi Arabia?",
    description: "What to check, book, print and pack before flying to Saudi Arabia to start a new job.",
    answer:
      "Check your government’s travel advice and that your insurance still covers you, then book. Carry your visa printout and original documents in your hand luggage, arrange somewhere to stay for the first weeks, and tell your employer when you land.",
    sections: [
      ["Check first", { list: ["Your government’s current travel advice", "Whether your insurance is valid for the trip", "Your employer’s security and evacuation plan", "That your flight is still running, before you leave for the airport"] }],
      ["Carry in your hand luggage", { list: ["The A4 visa printout", "Passport", "Offer letter or contract", "Degree and police certificates", "Any prescription medicine, with the prescription. Check Saudi rules on your medicine before you travel."] }],
      ["Pack for the first week", { list: ["An unlocked phone", "Chargers and adapters", "Work clothes", "Basic toiletries"] }],
      ["What you can skip", "You don’t need much cash, because cards work almost everywhere. You can also buy nearly everything for a home in Riyadh, so think twice before shipping it."],
    ],
    sources: [GOV_UK],
    related: ["is-riyadh-safe", "arriving-in-riyadh", "shipping-to-saudi-arabia"],
  },
  {
    slug: "arriving-in-riyadh",
    group: "Your first 30 days",
    name: "Your first day",
    question: "What happens when you arrive in Riyadh on a work visa?",
    description: "What to expect at the airport and on your first day in Riyadh when you arrive on a Saudi work visa.",
    answer:
      "You show your passport and visa printout at immigration, collect your bags and go to your accommodation. You won’t get your Iqama at the airport. Your employer arranges a medical test in the first few days, and the Iqama comes after that.",
    sections: [
      ["Do these on day one", { steps: ["Show your passport and A4 visa copy at immigration.", "Buy a SIM card.", "Tell your employer you have arrived.", "Check in to your accommodation.", "Put your visa and passport somewhere safe but easy to reach."] }],
      ["Until your Iqama arrives", "Most services use your visa or border number for now. You can get around by ride-hailing apps, pay by foreign card and live normally, but you can’t rent a home or open a full bank account yet."],
    ],
    related: ["sim-card", "medical-test", "getting-around-riyadh"],
  },
  {
    slug: "medical-test",
    group: "Your first 30 days",
    name: "Medical test",
    question: "What is in the Saudi Iqama medical test?",
    description: "What the medical test for a Saudi Iqama includes, how long results take and what to bring.",
    answer:
      "It includes a basic physical check, blood tests, a chest X-ray, and urine and stool samples. Results usually go straight into the Saudi health system within 24 to 72 hours. Your Iqama can’t be issued until you pass.",
    sections: [
      ["What to bring", { list: ["Passport", "Copy of your visa"] }],
      ["How it works", { list: ["Your employer books it, usually within days of your arrival.", "The clinic sends the results electronically.", "You normally don’t get a paper copy, so ask on the day if you want one."] }],
    ],
    related: ["iqama", "healthcare-and-insurance"],
  },
  {
    slug: "iqama",
    group: "Your first 30 days",
    name: "Iqama",
    question: "What is an Iqama and how do you get one?",
    description: "What a Saudi Iqama is, how your employer gets it for you and what you can do with the digital version.",
    answer:
      "An Iqama is your Saudi residency ID. Your employer applies for it after your medical is cleared and your health insurance is active. A digital version appears first, and you can use it for banks, renting and most services while you wait for the card.",
    sections: [
      ["How it is issued", { steps: ["You pass the medical test.", "Your employer activates your health insurance.", "Your employer submits your details.", "Your digital Iqama appears in Absher.", "The plastic card follows, sometimes weeks later."] }],
      ["Check it straight away", "Look at the spelling of your name, your date of birth, nationality and job title. Mistakes are far easier to fix before you open a bank account or sign a lease."],
      ["Keeping it valid", { list: ["Your employer normally handles renewals.", "Keep your passport valid, because an expired one can block a renewal.", "Family members’ Iqamas are linked to yours."] }],
    ],
    sources: [ABSHER],
    related: ["absher-and-nafath", "medical-test", "residency-admin"],
  },
  {
    slug: "absher-and-nafath",
    group: "Your first 30 days",
    name: "Absher and Nafath",
    question: "How do you set up Absher and Nafath as a new expat?",
    description: "The difference between Absher and Nafath, and how to activate both after you get your Iqama.",
    answer:
      "Absher is the government services platform, and Nafath is the app that confirms it’s you when you log in. Register for Absher with your Iqama and Saudi mobile number, verify your fingerprints at a kiosk, then activate Nafath on your phone.",
    sections: [
      ["Set up Absher", { steps: ["Register online with your Iqama number, mobile number and email.", "Create your username and password.", "Visit an Absher kiosk or service desk to verify your fingerprints. Many malls have one.", "Log in to check the account is active."] }],
      ["Set up Nafath", { steps: ["Download the Nafath app.", "Sign in and link it to your Absher account.", "Turn on notifications.", "Approve a test login to make sure it works."] }],
      ["What they unlock", { table: [["Absher", "Iqama details, fines, exit and re-entry visas, driving licence, family members"], ["Nafath", "Logging in to banks, Ejar and most government sites"]] }],
      ["Stay safe", { note: "Only approve a Nafath request that you started yourself. If one appears out of nowhere, reject it. Nobody genuine will ask you to approve a login for them over the phone." }],
    ],
    sources: [ABSHER],
    related: ["iqama", "saudi-bank-account", "national-address"],
  },
  {
    slug: "national-address",
    group: "Your first 30 days",
    name: "National Address",
    question: "What is a Saudi National Address and how do you register one?",
    description: "How to register your Saudi National Address with SPL, and what to use before you have a permanent home.",
    answer:
      "It is your official address in Saudi Arabia, registered with SPL, the postal service. Banks and government services ask for it. You register online with your Iqama and mobile number, and you can often use your employer’s address until you have a home.",
    sections: [
      ["How to register", { steps: ["Go to the SPL National Address site or app.", "Verify your identity with your Iqama and mobile number.", "Enter the building number, street, district and city.", "Save a copy of the confirmation."] }],
      ["When you move", "Update it as soon as your rental contract is active. Banks, deliveries and official letters all use it."],
    ],
    sources: [["SPL (Saudi Post)", "https://splonline.com.sa/en/"]],
    related: ["saudi-bank-account", "renting-in-riyadh"],
  },
  {
    slug: "saudi-bank-account",
    group: "Your first 30 days",
    name: "Bank account",
    question: "How do you open a bank account in Saudi Arabia as an expat?",
    description: "What you need to open a Saudi bank account as an expat, how to apply online and the limits to expect at first.",
    answer:
      "Once you have an Iqama, Absher, Nafath, a National Address and a Saudi mobile number in your name, you can usually open an account online in minutes. Your bank may ask you to visit a branch later to unlock full services.",
    sections: [
      ["What you need first", { list: ["Iqama, digital or physical", "Absher and Nafath, both active", "A National Address", "A mobile number registered to your Iqama"] }],
      ["How to apply", { steps: ["Pick a bank that lets you apply online, such as SAB, Al Rajhi, SNB or Riyad Bank.", "Apply in its app or on its website.", "Approve the request in Nafath.", "Enter your details exactly as they appear in Absher.", "Collect or print your card at a branch or kiosk."] }],
      ["Limits at the start", { list: ["Some services stay restricted until you visit a branch.", "Credit cards usually need one to three salary payments first."] }],
      ["If you bank with HSBC at home", "SAB is linked to HSBC. In our experience, its Global View feature gave good rates for larger transfers in US dollars."],
    ],
    related: ["absher-and-nafath", "sending-money-home", "national-address"],
  },
  {
    slug: "first-30-days",
    group: "Your first 30 days",
    name: "First 30 days checklist",
    question: "What should you do in your first 30 days in Saudi Arabia?",
    description: "A week-by-week checklist for your first 30 days in Saudi Arabia, from your medical to finding a home.",
    answer:
      "Get your medical done, receive your Iqama, activate Absher and Nafath, register your address, open a bank account and move your SIM to your Iqama. Use the time in between to learn the city before you commit to a home.",
    sections: [
      ["The order that worked for us", { steps: ["Days 1 to 3: SIM card, accommodation, employer paperwork.", "Week 1: medical test.", "Weeks 1 to 2: Iqama issued. Check every detail.", "Week 2: Absher, Nafath and National Address.", "Weeks 2 to 3: bank account, mobile number linked to your Iqama, digital wallet.", "Weeks 2 to 4: visit neighbourhoods at different times of day, then view homes."] }, "Your dates will depend on your employer. The order matters more than the exact week."],
      ["Don’t rush the home", "The most common regret we hear is signing a year-long lease in the first fortnight. A few extra weeks in temporary accommodation is usually cheaper than a year in the wrong place."],
    ],
    related: ["iqama", "absher-and-nafath", "riyadh-neighbourhoods"],
  },
  {
    slug: "renting-in-riyadh",
    group: "Finding a home",
    name: "How renting works",
    question: "How does renting a home in Riyadh work?",
    description: "How renting in Riyadh works for expats: Ejar contracts, payments, agent fees, the rent freeze and where to search.",
    answer:
      "You find a place through an app or agent, agree the rent, then sign an electronic contract on Ejar, the government rental platform. You need an Iqama. Rent is usually paid in one or two instalments a year, and the agent’s fee is normally 2.5% of the first year’s rent.",
    sections: [
      ["The process", { steps: ["Search on Aqar or Bayut, or through an agent.", "View the property in person.", "Agree the rent and how many payments you’ll make.", "Give your Iqama and mobile number so the contract can be created on Ejar.", "Check the contract, then approve it electronically.", "Pay through Ejar’s official channels.", "Update your National Address."] }],
      ["The Riyadh rent freeze", "Rent increases have been frozen in Riyadh for five years from 25 September 2025. The freeze covers new and existing contracts inside the city’s urban boundary. A home that was rented before should be let at the value of its last Ejar contract."],
      ["What surprised us", { list: ["Many Aqar listings are in Arabic, so keep a translation app handy.", "Outside compounds, a building guard may show you round rather than an agent.", "The whole process is more informal than in the UK, right up to the contract, which isn’t."] }],
    ],
    sources: [EJAR, REGA, ["Saudi Gazette on the Riyadh rent freeze", "https://saudigazette.com.sa/article/655270"]],
    related: ["ejar-contract-checklist", "riyadh-neighbourhoods", "property-viewing-checklist"],
  },
  {
    slug: "riyadh-neighbourhoods",
    group: "Finding a home",
    name: "Neighbourhoods",
    question: "Where should expats live in Riyadh?",
    description: "A simple guide to Riyadh’s main areas for expats, how the road grid works and how to choose by commute.",
    answer:
      "Start with your commute, not the name of the area. Many newer expats choose the north, such as Malqa, Hittin, Yasmin or Sahafah. The Diplomatic Quarter is greener and quieter, and the east, such as Qurtubah and Munisiyah, often gives you more space for your money.",
    sections: [
      ["The main areas", { table: [["North: Malqa, Aqiq, Hittin, Yasmin, Sahafah, Narjis", "Newer buildings and modern villas, popular with expats"], ["Centre: Olaya, Sulaymaniyah, Murooj, Nakheel", "Offices, malls and hospitals"], ["West: Diriyah and the Diplomatic Quarter", "Greener, quieter and more expensive"], ["East: Qurtubah, Munisiyah", "Good value, newer apartments, close to the airport"]] }],
      ["Learn eight roads and the city makes sense", { map: true }, { list: ["North to south: King Khalid Road in the west, King Fahd Road through the centre, and the Eastern Ring Road in the east.", "East to west, from the top: King Salman Road, Anas Ibn Malik Road, the Northern Ring Road, King Abdullah Road and Makkah Road."] }],
      ["How to choose", { steps: ["Find the main road nearest your office.", "Shortlist areas along that road.", "Test the drive at 7am and again at 1pm, when schools finish.", "Visit in the evening to check noise and parking.", "If you have children, check the school run before anything else."] }],
    ],
    related: ["riyadh-exits", "compound-or-not", "getting-around-riyadh", "international-schools-riyadh"],
  },
  {
    slug: "compound-or-not",
    group: "Finding a home",
    name: "Compound or not?",
    question: "Should you live in a compound in Riyadh?",
    description: "The honest pros and cons of living in a Riyadh compound compared with a normal villa or apartment.",
    answer:
      "Choose a compound if you want security, a pool and a ready-made community from day one. Choose a normal villa or apartment if you want more space, better value and a more local life. Many expats start in a compound and move out once they know the city.",
    sections: [
      ["Compounds: the good and the bad", { list: ["Gated, with pools, gyms and social events", "The easiest landing for a first move abroad", "Expensive, with less space for the money", "Often have waiting lists", "Can feel like a bubble"] }],
      ["Outside compounds: the good and the bad", { list: ["More space for your budget", "Local shops, cafés and routines on your doorstep", "More privacy and independence", "No built-in community, and you arrange everything yourself", "You’ll depend on a car"] }],
    ],
    related: ["riyadh-neighbourhoods", "renting-in-riyadh", "making-friends-in-riyadh"],
  },
  {
    slug: "property-viewing-checklist",
    group: "Finding a home",
    name: "Viewing checklist",
    question: "What should you check when viewing a home in Riyadh?",
    description: "A practical checklist for viewing a villa or apartment in Riyadh, from AC and water to parking and noise.",
    answer:
      "Check the air conditioning, water pressure, natural light, parking and noise. Then test the commute at rush hour. Always go in person, because photos and videos can be misleading.",
    sections: [
      ["Inside", { list: ["AC: number and age of units, how well they cool, any leaks", "Water: pressure, hot water, smells from drains", "Light: many homes face inwards for privacy and can feel dark", "Damp patches and cracks", "Space for your fridge, cooker and washing machine", "Door frames and stairs, which can be too narrow for furniture"] }],
      ["Outside", { list: ["Parking, and whether it’s shaded or shared", "Construction nearby, which can last for years", "Street noise at different times", "Distance to shops, a mosque, a gym or a nursery", "Which way it faces. West-facing homes get fierce afternoon sun."] }],
      ["Ask about", { list: ["Who supplies drinking water. We don’t drink the tap water.", "Whether gas is piped or in cylinders", "Whether fibre internet is available", "What maintenance is included", "Who the neighbours are"] }],
      ["Before you leave", "If a building guard (haaris) shows you round, take their number. You’ll want it when you need to measure for furniture. Once you’ve agreed to rent, film the whole place before you move in, so you aren’t blamed for old damage."],
    ],
    related: ["ejar-contract-checklist", "renting-in-riyadh", "home-utilities"],
  },
  {
    slug: "ejar-contract-checklist",
    group: "Finding a home",
    name: "Before you sign",
    question: "What should you check before signing a rental contract in Saudi Arabia?",
    description: "What to check in an Ejar rental contract, how to pay safely and the warning signs of a rental scam in Saudi Arabia.",
    answer:
      "Make sure the contract is on Ejar, that every detail is right, and that the electricity meter number matches your home. Never pay a holding fee or transfer rent to a personal account. Pay only after the Ejar contract exists, through its official channels.",
    sections: [
      ["Check the contract", { list: ["Your name and Iqama number", "The address", "The electricity meter number. If it’s wrong, you could pay someone else’s bill.", "Rent, payment dates and length", "Renewal terms", "Who pays for AC, plumbing and electrical repairs", "Which appliances and AC units are included"] }],
      ["Get promises in writing", "If the landlord says something will be repaired before you move in, have it written down before you sign."],
      ["Warning signs", { list: ["The landlord won’t use Ejar", "You’re asked to pay before a contract exists", "The contract doesn’t match what you agreed", "Questions about past problems are dodged", "The agent can’t show a valid licence from the Real Estate General Authority"] }, { note: "Two payments a year instead of one keeps more cash in your hands if something goes wrong." }],
    ],
    sources: [EJAR, REGA],
    related: ["renting-in-riyadh", "property-viewing-checklist"],
  },
  {
    slug: "saudi-salary-package",
    group: "Money",
    name: "Your salary package",
    question: "How do Saudi salary packages work?",
    description: "What makes up a Saudi salary package, how end-of-service pay is calculated and what to check in an offer.",
    answer:
      "Most packages combine a basic salary with housing and transport allowances, and sometimes flights, schooling or relocation help. Saudi Arabia has no personal income tax on salaries. When you leave, you may also be owed an end-of-service payment.",
    sections: [
      ["What is usually in it", { table: [["Basic salary", "Your core monthly pay"], ["Housing allowance", "Often 20% to 25% of pay, monthly or as a yearly lump sum"], ["Transport allowance", "Often 8% to 10%"], ["Extras", "Flights, phone, school fees or relocation support, depending on the employer"]] }],
      ["End-of-service pay", "Under Article 84 of the Saudi Labor Law, you earn half a month’s wage for each of your first five years, then a full month’s wage for each year after that. Part-years count too.", "Resigning can reduce it: nothing if you leave within two years, a third from two to five years, two thirds from five to ten years, and the full amount after that."],
      ["Check before you accept", { list: ["Which parts of your pay count towards end-of-service pay", "Whether housing is paid monthly or yearly, since rent is due in large instalments", "What medical cover your family gets", "Whether school fees are covered, which can be worth more than a raise", "Notice period and probation terms"] }, { note: "You may still owe tax at home. That depends on your country and your residency status, so check before you move." }],
    ],
    sources: [["Ministry of Human Resources: end-of-service rules", "https://hrsd.gov.sa/en/knowledge-centre/articles/317"]],
    related: ["cost-of-living-riyadh", "work-culture", "international-schools-riyadh"],
  },
  {
    slug: "cost-of-living-riyadh",
    group: "Money",
    name: "Cost of living",
    question: "How much of your salary goes on living costs in Riyadh?",
    description: "How to budget for life in Riyadh: rent as a share of salary, electricity, transport, groceries and first-month costs.",
    answer:
      "Rent is the big one. From what we’ve seen, many expats spend 25% to 35% of their salary on it, and compounds can take 40% to 50%. After that, watch electricity in summer, transport and, for families, school fees.",
    sections: [
      ["Your main costs", { table: [["Rent", "Usually 25% to 35% of salary, more in a compound"], ["Electricity", "Can double in summer because of air conditioning"], ["Water", "Cheap, but you’ll buy drinking water separately"], ["Groceries", "Local brands are cheap, imported ones aren’t"], ["Transport", "Fuel is affordable. Daily ride-hailing adds up."], ["School fees", "Often SAR 40,000 to 110,000 per child per year"]] }],
      ["Set your rent limit first", { steps: ["Take your monthly pay, including allowances.", "Multiply it by 30% and treat that as your ceiling.", "Multiply that by 12, then divide by the number of payments you’ll make a year.", "Make sure you can pay the first instalment, plus the agent’s fee, on the day."] }, "For example, on SAR 30,000 a month, a 30% limit is SAR 9,000 a month or SAR 108,000 a year. With two payments, that’s SAR 54,000 up front, plus up to SAR 2,700 for the agent."],
      ["The first three months cost more", "Rent, furniture, ride-hailing and school deposits all arrive at once. Keep savings aside for this, because your first salary may not cover it."],
    ],
    related: ["saudi-salary-package", "renting-in-riyadh", "home-utilities"],
  },
  {
    slug: "sending-money-home",
    group: "Money",
    name: "Sending money home",
    question: "What is the best way to send money home from Saudi Arabia?",
    description: "Ways to send money home from Saudi Arabia, and how to compare the real cost of a transfer.",
    answer:
      "It depends on where you’re sending it. We’ve found Wise and Revolut good for the UK and Europe, while STC’s wallet and Tahweel Al Rajhi are popular for South Asia and the Philippines. Compare the amount that arrives, not just the fee.",
    sections: [
      ["Options people use", { list: ["STC’s wallet and bank app", "Tahweel Al Rajhi", "Wise and Revolut", "Remitly and Western Union", "SAB’s Global View, if you also have HSBC at home"] }],
      ["How to compare", { steps: ["Choose the exact amount you want to send.", "Check how much arrives with each service at the same moment.", "Look at the transfer limit and how long it takes.", "Send a small amount the first time."] }, { note: "Rates and services change often, so check again before a large transfer. We don’t earn anything from the services named here." }],
    ],
    related: ["saudi-bank-account", "saudi-salary-package"],
  },
  {
    slug: "home-utilities",
    group: "Everyday life",
    name: "Electricity, water and internet",
    question: "How do you set up electricity, water and internet in Riyadh?",
    description: "How to set up electricity with Saudi Energy, drinking water, gas and home internet in Riyadh.",
    answer:
      "Register the electricity meter in your name with Saudi Energy, formerly the Saudi Electricity Company. Your landlord or building usually handles mains water, but you’ll arrange drinking water. For internet, choose fibre if the building has it and 5G if it doesn’t.",
    sections: [
      ["Electricity", { list: ["Match the meter number to your contract.", "Move the account into your name through Saudi Energy.", "Expect much higher bills in summer.", "Transfer it out of your name when you leave."] }],
      ["Water and gas", { list: ["We don’t drink the tap water. Most people have bottles delivered.", "The building guard (haaris) can often arrange water and gas.", "Homes have either piped gas or cylinders."] }],
      ["Internet", { table: [["Fibre", "Fastest and most stable. Allow a week or more to install."], ["5G", "Works the same day. Can slow down in the evening."]] }, "Check that fibre is available before you sign a lease."],
      ["Help at home", "Musaned is the official government platform for hiring domestic workers. Agencies and apps cost more but handle the paperwork. Whichever you use, agree duties, hours and days off in writing."],
    ],
    sources: [["Musaned", "https://musaned.com.sa/en"]],
    related: ["renting-in-riyadh", "cost-of-living-riyadh", "furnishing-a-home"],
  },
  {
    slug: "sim-card",
    group: "Everyday life",
    name: "SIM card",
    question: "Can you buy a SIM card at Riyadh airport on a work visa?",
    description: "How to get a Saudi SIM card when you arrive, which network to choose and why it must be linked to your Iqama.",
    answer:
      "Yes. You can buy one when you land with your passport and visa. Once you have your Iqama, go to the provider’s shop and move the number to your Iqama, because banks and Absher need it in your name.",
    sections: [
      ["Which network?", { table: [["STC", "Widest coverage in our experience"], ["Mobily", "Good coverage, often cheaper"], ["Zain", "Budget-friendly, varies by area"]] }],
      ["Three things to do", { list: ["Use WhatsApp on your Saudi number. Drivers, clinics and delivery staff all use it.", "Keep your home number active for bank security codes.", "Don’t switch numbers once your bank and Absher are linked to one."] }],
    ],
    related: ["arriving-in-riyadh", "absher-and-nafath", "useful-apps"],
  },
  {
    slug: "getting-around-riyadh",
    group: "Everyday life",
    name: "Transport and driving",
    question: "How do you get around Riyadh without a car?",
    description: "Getting around Riyadh by ride-hailing, metro and car, plus converting a foreign driving licence.",
    answer:
      "Most newcomers use Uber, Careem, Bolt or Jeeny at first, along with the Riyadh Metro, which opened in 2024. You can manage without a car, but the city is spread out and hard to walk, so most expats eventually buy one.",
    sections: [
      ["Ride-hailing", { list: ["Uber and Careem cover the whole city.", "Bolt and Jeeny can be cheaper.", "Prices jump around 7 to 8am and 1 to 2pm, when schools start and finish.", "Save your home and work addresses in Arabic, because drivers often use the Arabic text."] }],
      ["Metro", "It’s clean and cheap, and it reaches the airport. You’ll often still need a short ride at each end. The Darb app shows routes and sells tickets."],
      ["Using a foreign driving licence", "Once you have your Iqama, plan to convert your licence early. If your country is on the approved list, you’ll usually need an eye test, a basic medical and an Arabic translation, then an appointment through Absher. If it isn’t, you’ll need lessons and a test. Check the current list and deadline on Absher."],
      ["If you have an accident", { list: ["If anyone is hurt, call 911 in Riyadh.", "For minor crashes with no injuries, report it through the Najm app.", "Take photos before you move the car.", "Speeding fines appear in Absher automatically."] }],
    ],
    sources: [ABSHER],
    related: ["riyadh-exits", "riyadh-neighbourhoods", "useful-apps", "is-riyadh-safe"],
  },
  {
    slug: "riyadh-exits",
    group: "Everyday life",
    name: "Riyadh exits explained",
    question: "How do Riyadh’s exit numbers work?",
    description: "A map and list of Riyadh’s 38 ring road exits, the neighbourhoods near each one and how to tell which exit you’re at.",
    answer:
      "Riyadh’s ring road has 38 numbered exits. They start at Exit 1 in the north-west and run clockwise: north is 1 to 7, east is 8 to 17, south is 18 to 27 and west is 28 to 38. People use them like addresses, so “I live near Exit 13” means a part of the city, not just a turn-off.",
    updated: "2026-12-31",
    sections: [
      ["Map of all 38 exits", { exitsMap: true }],
      ["How to find out which exit you’re near", { steps: ["Open Google Maps and get directions from where you are to anywhere across the city.", "Look for the first step that joins the ring road. It usually names the exit.", "On the road, read the overhead signs. The exit number is written as “Exit” or مخرج, followed by the number.", "No signal? Work it out from the side of the city: 1 to 7 north, 8 to 17 east, 18 to 27 south, 28 to 38 west."] }],
      ["North: exits 1 to 7", { table: [["Exit 1", "King Khalid Road: Hittin (حطين), Al Khuzama (الخزامى)"], ["Exit 2", "Prince Turki bin Abdulaziz Al Awwal Road: An Nakheel (النخيل), Hittin (حطين)"], ["Exit 3", "Takhassusi Road: An Nakheel (النخيل), Al Aqiq (العقيق)"], ["Exit 4", "King Fahd Road: KAFD, Al Muruj (المروج), Al Ghadir (الغدير)"], ["Exit 5", "King Abdulaziz Road: Al Ghadir (الغدير), Al Muruj (المروج), Al Masif (المصيف)"], ["Exit 6", "Abu Bakr As Siddiq Road: At Taawun (التعاون), Al Wadi (الوادي), An Nafal (النفل)"], ["Exit 7", "Othman bin Affan Road: Al Izdihar (الازدهار), Al Wadi (الوادي), Al Falah (الفلاح)"]] }],
      ["East: exits 8 to 17", { table: [["Exit 8", "Airport Road: Al Izdihar (الازدهار), Al Falah (الفلاح), Ghirnatah (غرناطة)"], ["Exit 9", "Imam Saud bin Abdulaziz Road: Al Mughrizat (المغرزات), Ghirnatah (غرناطة)"], ["Exit 10", "King Abdullah Road: Al Mughrizat (المغرزات), Al Quds (القدس), Al Hamra (الحمراء)"], ["Exit 11", "Al Urubah Road: Al Quds (القدس), King Abdullah district (الملك عبدالله)"], ["Exit 12", "Abdullah bin Rashid Street: Ar Rawdah (الروضة), King Abdullah district (الملك عبدالله)"], ["Exit 13", "Khurais Road: Ar Rayyan (الريان), Ar Rawdah (الروضة), Ar Rabwah (الربوة)"], ["Exit 14", "Omar bin Abdulaziz Road: Ar Rabwah (الربوة), Ar Rawabi (الروابي)"], ["Exit 15", "Salah ad Din Al Ayyubi Road: As Safa (الصفا), Al Jazirah (الجزيرة), Al Malaz (الملز)"], ["Exit 16", "Omar bin Al Khattab Road: Al Jazirah (الجزيرة), As Safa (الصفا), Al Faruq (الفاروق)"], ["Exit 17", "Madinah Al Munawwarah Road: Al Jazirah (الجزيرة), Al Faruq (الفاروق)"]] }],
      ["South: exits 18 to 27", { table: [["Exit 18", "New Ring Road: An Nur (النور), Al Faisaliyah (الفيصلية)"], ["Exit 19", "Old Al Kharj Road: Al Khalidiyah (الخالدية), Al Mansurah (المنصورة)"], ["Exit 20", "Maan bin Zaidah Street: Al Mansurah (المنصورة), Manfuhah (منفوحة)"], ["Exit 21", "Al Batha Street (north) and Al Hair Road (south): Manfuhah (منفوحة), Al Masani (المصانع)"], ["Exit 22", "Al Furayyan Street: Manfuhah (منفوحة), Al Yamamah (اليمامة)"], ["Exit 23", "King Fahd Road (north) and Dirab Road (south): Ad Duraihimiyah (الدريهمية), Al Yamamah (اليمامة)"], ["Exit 24", "At Tirmidhi Street: Ad Duraihimiyah (الدريهمية), As Suwaidi (السويدي)"], ["Exit 25", "Aishah bint Abi Bakr Street: Shubra (شبرا), Namar (نمار)"], ["Exit 26", "Hamzah bin Abdulmuttalib Street: Az Zahrah (الزهرة), Al Hazm (الحزم)"], ["Exit 27", "Sheikh Ishaq bin Abdulrahman Street: As Suwaidi Al Gharbi (السويدي الغربي), Dhahrat Namar (ظهرة نمار)"]] }],
      ["West: exits 28 to 38", { table: [["Exit 28", "Madinah Al Munawwarah Street: As Suwaidi Al Gharbi (السويدي الغربي), Al Uraija Al Gharbiyah (العريجاء الغربية)"], ["Exit 29", "Bilal bin Rabah Street: Al Uraija Al Gharbiyah (العريجاء الغربية)"], ["Exit 30", "Khadijah bint Khuwailid Street: Al Uraija Al Gharbiyah (العريجاء الغربية)"], ["Exit 31", "Ibn Hazm Street: Al Uraija Al Gharbiyah (العريجاء الغربية)"], ["Exit 32", "Makkah highway: Laban (لبن)"], ["Exit 33", "Dhahrat Laban (ظهرة لبن)"], ["Exit 34", "Laban (لبن)"], ["Exit 35", "Al Mahdiyah (المهدية)"], ["Exit 36", "Prince Mishal bin Abdulaziz Road: Irqah (عرقة)"], ["Exit 37", "Irqah Street: Irqah (عرقة)"], ["Exit 38", "Prince Sattam Street: Al Khuzama (الخزامى), Diriyah (الدرعية)"]] }, { note: "Areas near an exit often overlap, and signs change with roadworks. Use this to understand the city, and your map app to drive." }],
      ["Useful words", { table: [["مخرج (makhraj)", "Exit"], ["الدائري (ad-da’iri)", "The ring road"], ["شمال / جنوب (shamal / janub)", "North / South"], ["شرق / غرب (sharq / gharb)", "East / West"], ["Ana qareeb min makhraj…", "I’m near exit…"]] }],
      ["مخارج الرياض بالأرقام", { text: "في الطريق الدائري بالرياض 38 مخرجًا مرقّمًا. تبدأ من مخرج 1 في الشمال الغربي وتسير باتجاه عقارب الساعة: الشمال من 1 إلى 7، والشرق من 8 إلى 17، والجنوب من 18 إلى 27، والغرب من 28 إلى 38. لمعرفة أقرب مخرج لك، افتح خرائط قوقل واطلب الاتجاهات إلى أي مكان في المدينة، وسيظهر رقم المخرج عند الدخول إلى الدائري.", lang: "ar" }],
      ["Paano malaman kung anong exit ka sa Riyadh", { text: "May 38 na exit ang ring road ng Riyadh. Nagsisimula ito sa Exit 1 sa hilagang-kanluran at paikot pakanan: 1 hanggang 7 sa hilaga, 8 hanggang 17 sa silangan, 18 hanggang 27 sa timog, at 28 hanggang 38 sa kanluran. Para malaman ang pinakamalapit na exit, buksan ang Google Maps at humingi ng direksyon papunta sa kahit saan sa lungsod. Karaniwang makikita ang numero ng exit kapag papasok ka na sa ring road.", lang: "tl" }],
    ],
    sources: [["OpenStreetMap: exit positions", "https://www.openstreetmap.org/#map=11/24.68/46.70"], ["Arabic Wikipedia: the roads at each exit", "https://ar.wikipedia.org/wiki/الطريق_الدائري_(الرياض)"]],
    related: ["riyadh-neighbourhoods", "getting-around-riyadh", "useful-apps"],
  },
  {
    slug: "useful-apps",
    group: "Everyday life",
    name: "Useful apps",
    question: "Which apps do you need in Saudi Arabia?",
    description: "The apps expats in Riyadh use most, for government services, transport, food, homes, health and money.",
    answer:
      "Start with Absher, Nafath, your bank’s app, WhatsApp, Uber or Careem, and Google Maps. Add Sehaty for health, Najm if you drive, and HungerStation or Jahez for food.",
    sections: [
      ["By task", { table: [["Government", "Absher, Nafath, Qiwa for work contracts, SPL for your address"], ["Transport", "Uber, Careem, Bolt, Jeeny, Darb for the metro, Riyadh Parking"], ["Food and groceries", "HungerStation, Jahez, Keeta, Tamimi, Lulu, Danube"], ["Shopping", "Amazon, Noon, Haraj for second-hand"], ["Homes", "Aqar, Bayut, Ejar"], ["Health", "Sehaty, plus your hospital’s own app"], ["Cars", "Najm, Syarah, CarSwitch"], ["Bills", "Saudi Energy for electricity"]] }],
      ["One local trick", "Snapchat’s map is surprisingly good for finding busy cafés and events."],
    ],
    related: ["absher-and-nafath", "getting-around-riyadh", "sim-card"],
  },
  {
    slug: "healthcare-and-insurance",
    group: "Everyday life",
    name: "Healthcare and insurance",
    question: "How does healthcare work for expats in Saudi Arabia?",
    description: "How health insurance, hospitals and appointments work for expats in Saudi Arabia.",
    answer:
      "Your employer must provide health insurance, and it has to be active before your Iqama is issued. Most professionals use private hospitals, where appointments are quick and often run late into the evening. How much you pay depends on your policy.",
    sections: [
      ["Your insurance", { list: ["Check your policy class and which hospitals it covers.", "Ask what your family gets, because it may differ from your cover.", "Some treatment needs approval first.", "Keep the digital card on your phone."] }],
      ["Your first visit", "Registering takes a while the first time. After that, booking through the hospital’s app is quick. Most staff speak English. Fridays are quieter, and many clinics don’t open until the afternoon."],
      ["In an emergency", { note: "Call 911 in Riyadh, Makkah, Madinah and the Eastern Province. Elsewhere, call 997 for an ambulance." }],
      ["Other insurance", { list: ["Car insurance is compulsory if you own a car.", "Home contents insurance is optional but worth a look if you rent a villa."] }],
    ],
    related: ["iqama", "is-riyadh-safe", "medical-test"],
  },
  {
    slug: "is-riyadh-safe",
    group: "Everyday life",
    name: "Safety and travel advice",
    question: "Is Riyadh safe right now?",
    description: "The current security situation in Riyadh, official travel advice, how to prepare and everyday safety for expats.",
    answer:
      "The risk is higher than it used to be. As of 15 December 2026, the UK government advises against all but essential travel to most of Saudi Arabia because of missile and drone attacks, including on Riyadh. Everyday street crime, in our experience, is rare. Check official advice before you decide.",
    sections: [
      ["What has changed", "Since July 2026, missiles and drones have hit several places in Saudi Arabia, and people have been killed and injured. King Khalid International Airport in Riyadh was struck on 10 October 2026. The UK also advises against all travel within 10km of the Yemen border.", { note: "Travelling against official advice can invalidate your travel insurance. This can change quickly, so read the live advice linked below rather than relying on this page." }],
      ["Before you travel", { list: ["Read your own government’s advice and sign up for alerts.", "Ask your employer about its security plan, evacuation support and insurance.", "Confirm your flight is running before you go to the airport."] }],
      ["While you’re here", { list: ["Follow Saudi Civil Defence alerts and official instructions.", "Keep documents, water, medicine and a charged power bank ready.", "Stay away from military and energy sites.", "If told to shelter, go indoors and keep away from windows.", "Don’t film or share images of incidents."] }],
      ["Emergency numbers", { table: [["Riyadh, Makkah, Madinah, Eastern Province", "911 for everything"], ["Elsewhere: police", "999"], ["Elsewhere: ambulance", "997"], ["Elsewhere: fire", "998"]] }],
      ["Everyday safety", "Phone snatching and similar crime is rare in our experience, and people are warm and respectful. Others’ experiences may differ. Day to day, the thing we’re most careful about is driving: traffic is fast and standards vary."],
    ],
    sources: [GOV_UK, ["US State Department travel advisory", "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/saudi-arabia-travel-advisory.html"]],
    related: ["before-you-fly", "healthcare-and-insurance", "getting-around-riyadh"],
  },
  {
    slug: "arabic-phrases",
    group: "Everyday life",
    name: "Arabic phrases",
    question: "Do you need to speak Arabic to live in Riyadh?",
    description: "How much Arabic you need in Riyadh, how to learn it and everyday phrases to start with.",
    answer:
      "No. You can live and work in Riyadh in English. But 20 or 30 words make daily life easier, and people appreciate the effort. Learn spoken phrases first, because the Riyadh dialect differs from the formal Arabic most apps teach.",
    sections: [
      ["Everyday", { table: [["Shukran", "Thank you"], ["Afwan", "You’re welcome"], ["Naam / Laa", "Yes / No"], ["Mumkin?", "Is it possible?"], ["Ana maa afham", "I don’t understand"], ["Law samaht / samahti", "Excuse me (to a man / to a woman)"], ["Zain / Tayyib", "Good / Okay"]] }],
      ["Getting around", { table: [["Wein…?", "Where is…?"], ["Yameen / Yisaar", "Right / Left"], ["Siidah", "Straight on"], ["Waqif hina", "Stop here"]] }],
      ["Shopping", { table: [["Kam?", "How much?"], ["Abi…", "I want…"], ["Mawjood?", "Is it available?"], ["Ghali", "Expensive"]] }],
      ["If something goes wrong", { table: [["Fee mushkila", "There’s a problem"], ["Abi musa’ada", "I need help"], ["Wein al-mustashfa?", "Where is the hospital?"]] }],
      ["How to learn", { list: ["Take one lesson a week and practise for ten minutes a day.", "Speak with drivers, guards and shop staff.", "Ask for Najdi, the dialect spoken in Riyadh.", "Aim to be useful in three to six months, not fluent."] }],
    ],
    related: ["making-friends-in-riyadh", "work-culture"],
  },
  {
    slug: "shipping-to-saudi-arabia",
    group: "Everyday life",
    name: "Shipping belongings",
    question: "Should you ship your furniture to Saudi Arabia?",
    description: "What it cost us to ship belongings from the UK to Riyadh, how long it took and what is worth sending.",
    answer:
      "Usually not. Most furniture and appliances are easier and cheaper to buy in Riyadh. We paid around £4,500 to ship 6.7 cubic metres from the UK, and it took four months. Send personal and sentimental things, and buy the rest here.",
    sections: [
      ["What happened to our shipment", "Red Sea disruption meant our cargo was rerouted through Dammam and took four months. Routes and prices keep changing, so get a current quote and ask what happens if there’s a delay."],
      ["Sea or air?", { table: [["Sea", "Cheapest. Often 6 to 12 weeks or more."], ["Air", "Fast but expensive. Best for essentials only."]] }],
      ["Customs", { list: ["Keep receipts for new or valuable items, because you may be charged duty.", "Make a detailed list of everything in each box.", "Check the list of banned items before you pack."] }],
    ],
    related: ["furnishing-a-home", "before-you-fly"],
  },
  {
    slug: "furnishing-a-home",
    group: "Everyday life",
    name: "Furniture and appliances",
    question: "Where do expats buy furniture in Riyadh?",
    description: "Where to buy new and second-hand furniture and appliances in Riyadh, and what to check first.",
    answer:
      "IKEA, Home Centre and Pan Home cover the basics, while eXtra, Al Manea and Lulu are good for appliances. For bargains, try Haraj, Facebook Marketplace and expat WhatsApp groups, where people leaving the country sell quickly.",
    sections: [
      ["Where to look", { table: [["Everyday furniture", "IKEA, Home Centre, Pan Home, Centrepoint"], ["Higher-end", "Pottery Barn, West Elm, Crate & Barrel"], ["Appliances and electronics", "eXtra, Al Manea, Lulu, Jarir"], ["Second-hand", "Haraj, Facebook Marketplace, the Haraj bin Qasim market"], ["Made to order", "Local carpenters and upholsterers"]] }],
      ["Before you buy", { list: ["Measure doors and stairs. Some villas are tighter than they look.", "Ask whether delivery and assembly are included.", "Avoid month-end, when deliveries slow down.", "See second-hand items in person before you pay."] }],
    ],
    related: ["shipping-to-saudi-arabia", "home-utilities", "property-viewing-checklist"],
  },
  {
    slug: "riyadh-weather",
    group: "Everyday life",
    name: "Weather",
    question: "What is the weather like in Riyadh through the year?",
    description: "Riyadh’s weather season by season, and how it affects daily life, bills and your home.",
    answer:
      "Summers are long and extremely hot, often above 45°C. Winters are short and pleasant, but nights can drop to 5 to 10°C. The most comfortable months are roughly October to April.",
    sections: [
      ["Season by season", { table: [["May to September", "Often above 45°C. Do errands early or late."], ["October to November", "Cooler evenings. Outdoor cafés and events return."], ["December to February", "Mild days, cold nights. Bring warm clothes."], ["March to April", "Mild, with occasional sandstorms."]] }],
      ["What newcomers don’t expect", { list: ["Homes can feel cold in winter, because many are poorly insulated.", "Dust gets everywhere. Clean AC filters and seal window gaps.", "Summer electricity bills can double."] }],
    ],
    related: ["home-utilities", "cost-of-living-riyadh"],
  },
  {
    slug: "premium-residency",
    group: "Work, family and settling in",
    name: "Premium Residency",
    question: "Which Saudi Premium Residency can you get?",
    description: "The Saudi Premium Residency options explained: Special Talent, Gifted, investor, entrepreneur, real estate and fee-based routes.",
    answer:
      "It depends on your salary, assets or achievements. Most employed professionals look at Special Talent, which needs SAR 14,000 to 80,000 a month depending on the track. Others qualify by investing, founding a startup, owning property or paying a fee. All of them let you live here without an employer sponsoring you.",
    sections: [
      ["The routes", { table: [["Special Talent", "For researchers, healthcare and scientific professionals, and executives"], ["Gifted", "For exceptional people in sport, culture and the arts"], ["Investor", "SAR 7 million investment, an investment licence and 10 jobs within two years"], ["Entrepreneur", "From SAR 400,000 in startup funding and a 20% stake. A second track needs SAR 15 million, a 10% stake and 20 jobs."], ["Real estate owner", "A home worth at least SAR 4 million, with no mortgage"], ["Limited duration", "SAR 100,000 a year"], ["Unlimited duration", "One payment of SAR 800,000"]] }],
      ["Special Talent salary levels", { table: [["Researchers", "SAR 14,000 a month"], ["Healthcare and scientific professionals", "SAR 35,000 a month"], ["Executives", "SAR 80,000 a month"]] }, "Salary alone isn’t enough. You also need a Saudi employment contract, and depending on the track, things like a minimum points score, published research or a recommendation from your employer."],
      ["Work visa first, or straight to residency?", "For most professionals it starts with a job. You arrive on a work visa, get an Iqama tied to your employer, build a track record, then apply for Special Talent. Investors, founders, property owners and people paying the fee can apply without a job."],
      ["If you’re aiming for Special Talent", { steps: ["Look for employers on the official Premium Residency approved list. Not every employer qualifies.", "Secure a senior or specialist role in your field.", "Move on a work visa and get your Iqama.", "Keep records of your role, salary and achievements.", "Apply through the official portal once you meet the criteria."] }],
      ["What catches people out", { table: [["Special Talent", "Expecting it on arrival, or assuming any employer counts"], ["Entrepreneur", "Using your own savings. The funding must come from an approved investor."], ["Investor", "Investing before checking it qualifies, or not proving where the money came from"], ["Real estate", "Buying off-plan or outside the approved categories. You also have to keep the property to keep the residency."], ["Fee-based", "Forgetting that the yearly option has to be paid again each year"]] }, { note: "Fees and conditions change, so check the official portal before you spend anything. Never pay anyone who guarantees approval." }],
      ["Not sure which one fits?", "My free quiz asks about your job, experience and finances, then gives you a report for your route, with the steps, key considerations and common mistakes. You’ll find it at the bottom of this page."],
    ],
    sources: [["Premium Residency Center: Special Talent", "https://pr.gov.sa/pr?id=pr_product_details_apply_special_talent"], ["Sovereign Group: overview of the routes", "https://www.sovereigngroup.com/news/saudi-arabias-premium-residency-programmes/"]],
    related: ["saudi-work-visa-process", "saudi-salary-package", "residency-admin"],
  },
  {
    slug: "residency-admin",
    group: "Work, family and settling in",
    name: "Residency and travel permits",
    question: "Do expats need an exit and re-entry visa to leave Saudi Arabia?",
    description: "Exit and re-entry visas, Iqama renewals and the government platforms expats use in Saudi Arabia.",
    answer:
      "Yes. If you live in Saudi Arabia on an Iqama and plan to come back, you need an exit and re-entry visa before each trip, or a multiple-entry one. It’s issued through Absher or by your employer, often within minutes. Return before it expires.",
    sections: [
      ["Before you travel", { list: ["Check your exit and re-entry visa covers all your dates.", "Check your Iqama and passport won’t expire while you’re away.", "Get one for each family member too.", "Clear any fines in Absher."] }],
      ["The platforms and what they do", { table: [["Absher", "Travel permits, fines, licences, family members"], ["Nafath", "Confirms your identity when you log in"], ["Qiwa", "Your employment contract and job transfers"], ["GOSI", "Your social insurance record"]] }],
      ["Bringing your family", "You can usually sponsor your spouse and children, depending on your job title and documents. Their visas and Iqamas are linked to yours. Have marriage, birth and degree certificates verified early, because that is often the slowest part."],
    ],
    sources: [ABSHER, ["Qiwa", "https://www.qiwa.sa/en"]],
    related: ["iqama", "international-schools-riyadh", "absher-and-nafath"],
  },
  {
    slug: "international-schools-riyadh",
    group: "Work, family and settling in",
    name: "International schools",
    question: "How much do international schools in Riyadh cost?",
    description: "Typical fees for international schools in Riyadh, the curricula on offer and how to apply.",
    answer:
      "Expect roughly SAR 40,000 to 110,000 per child per year, depending on age, curriculum and school. Registration, uniforms, transport and assessments usually cost extra. Ask each school for its current fee sheet, because prices change yearly.",
    sections: [
      ["Schools to look at", { table: [["British", "British International School Riyadh, King’s College Riyadh, Reigate Grammar, Aldenham, Downe House"], ["American", "American International School – Riyadh, Advanced Learning Schools"], ["Indian", "International Indian School Riyadh, Yara International"]] }, "This is a starting point rather than a ranking. We have no commercial link with any of these schools."],
      ["How to apply", { steps: ["Choose a curriculum that fits where your child may study next.", "Shortlist three to five schools.", "Join waiting lists before you move.", "Prepare school reports, ID and visa copies.", "Visit in person before you pay a deposit."] }],
      ["Choose the school before the home", "Traffic is heaviest around school hours. A shorter school run often matters more than a nicer villa."],
      ["Ask your employer", "Some packages include school fees. If yours doesn’t, raise it before you sign, because it can be worth more than a salary increase."],
    ],
    related: ["riyadh-neighbourhoods", "saudi-salary-package", "residency-admin"],
  },
  {
    slug: "work-culture",
    group: "Work, family and settling in",
    name: "Work culture",
    question: "What is work culture like in Saudi Arabia?",
    description: "What to expect from meetings, hierarchy, working hours and Ramadan in Saudi workplaces.",
    answer:
      "Relationships and respect matter a great deal. Communication is polite and often indirect, senior leaders make many of the final decisions, and approvals can take time. New, fast-growing organisations move much faster than older ones, and you may work with both.",
    sections: [
      ["Meetings", { list: ["Expect small talk and coffee before business.", "People may avoid saying no directly, so listen for hesitation.", "Follow up in writing on what was agreed."] }],
      ["Hours and leave", { list: ["The weekend is Friday and Saturday.", "Many offices run from about 9am to 6pm.", "Prayer times shape the day.", "Working hours are shorter in Ramadan, so plan deadlines around it."] }],
      ["What helps", { list: ["Build trust with decision-makers early.", "Allow extra time for approvals.", "Disagree privately and politely.", "Dress modestly. Business casual is fine in many offices."] }],
    ],
    related: ["saudi-salary-package", "making-friends-in-riyadh", "arabic-phrases"],
  },
  {
    slug: "making-friends-in-riyadh",
    group: "Work, family and settling in",
    name: "Making friends",
    question: "How do you make friends in Riyadh as an expat?",
    description: "Where expats meet people in Riyadh and how to avoid feeling isolated in the first few months.",
    answer:
      "Join something that meets every week. Gyms, padel, running clubs and classes work best, because you see the same people again. It takes effort in the first few months, but the city is more social than many people expect.",
    sections: [
      ["Where to start", { list: ["Gyms, running groups and padel courts", "Co-working spaces and cafés", "Photography, tech and faith communities", "Compound events, even if a friend has to invite you", "Riyadh Season and other events in the cooler months"] }],
      ["Friendships with Saudis", "They may start formally and grow slowly, but they can become deep and lasting. Accept invitations, and be patient."],
      ["If you’re feeling isolated", "It’s common in the first three months. Pick one regular activity in your first fortnight, and say yes more often than you normally would."],
    ],
    related: ["compound-or-not", "arabic-phrases", "expat-mistakes"],
  },
  {
    slug: "expat-mistakes",
    group: "Work, family and settling in",
    name: "Common mistakes",
    question: "What mistakes do expats make when moving to Riyadh?",
    description: "The most common mistakes people make when moving to Riyadh, and how to avoid them.",
    answer:
      "The costliest ones are signing a lease too quickly, shipping too much furniture and underestimating the first three months of spending. The rest are mostly about expectations: comparing everything with home, and waiting for a social life to appear.",
    sections: [
      ["Expensive mistakes", { list: ["Renting before you know the city. You could regret the commute or the noise for a full year.", "Shipping furniture you could buy here for less.", "Forgetting how much the first three months cost.", "Paying a deposit outside Ejar."] }],
      ["Frustrating mistakes", { list: ["Leaving Absher until later.", "Expecting approvals to move at the pace you’re used to.", "Not asking for help. People here are generous with it.", "Thinking you can walk everywhere.", "Underestimating the summer."] }],
      ["Settling-in mistakes", { list: ["Waiting for friends to find you.", "Comparing every process with home.", "Skipping basic Arabic.", "Treating it as a short assignment, so you never settle.", "Ignoring official safety and travel advice."] }],
    ],
    related: ["first-30-days", "cost-of-living-riyadh", "ejar-contract-checklist"],
  },
];

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug);
