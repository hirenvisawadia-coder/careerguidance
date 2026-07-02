import { CareerProfile } from "./types";

export const careers: CareerProfile[] = [
  {
    slug: "corporate-lawyer",
    title: "Corporate / Business Lawyer",
    summary:
      "Advises companies on deals, contracts, and compliance instead of arguing in court.",
    dayToDay: [
      "Draft and review contracts for business deals",
      "Advise companies on mergers, acquisitions, and financing",
      "Negotiate terms on behalf of a client company",
      "Review company decisions for legal compliance risk",
    ],
    pathToGetThere: [
      "High school: strong grades, debate or business club",
      "College: any major with a strong GPA (economics and political science are common)",
      "Take the LSAT and attend law school",
      "Summer associate internship at a law firm",
      "Pass the bar exam, join a firm as an associate",
    ],
    prosCons: {
      pros: [
        "Highest earning potential among legal careers",
        "Work directly with major companies on high-stakes deals",
        "Fast-paced, intellectually demanding work",
      ],
      cons: [
        "Long hours, especially early in your career",
        "High pressure and tight deadlines",
        "Less focus on individual justice or advocacy",
      ],
    },
    salaryRange: "$100,000 - $250,000+ (varies significantly by firm size and city)",
    traits: { business: 3, strategy: 3, research: 1 },
  },
  {
    slug: "public-defender",
    title: "Public Defender",
    summary:
      "Represents people accused of crimes who can't afford a private attorney.",
    dayToDay: [
      "Meet with clients to understand their case",
      "Negotiate plea deals with prosecutors",
      "Argue motions and represent clients at trial",
      "Manage a high volume of active cases at once",
    ],
    pathToGetThere: [
      "High school: debate or mock trial",
      "College: any major (political science and criminal justice are common)",
      "Take the LSAT and attend law school",
      "Internship at a public defender's office",
      "Pass the bar exam, join a public defender's office",
    ],
    prosCons: {
      pros: [
        "Directly help people who need representation most",
        "Courtroom experience early in your career",
        "Meaningful, mission-driven work",
      ],
      cons: [
        "Lower pay than private practice",
        "Heavy caseloads and limited time per case",
        "Emotionally demanding subject matter",
      ],
    },
    salaryRange: "$50,000 - $90,000",
    traits: { courtroom: 3, advocacy: 3, publicService: 3, research: 1 },
  },
  {
    slug: "prosecutor",
    title: "Prosecutor (District Attorney)",
    summary:
      "Represents the state in criminal cases, deciding which charges to bring and arguing them in court.",
    dayToDay: [
      "Review police investigations and evidence",
      "Decide which charges to file in a case",
      "Work with victims and witnesses",
      "Argue cases in court and negotiate plea deals",
    ],
    pathToGetThere: [
      "High school: debate or mock trial",
      "College: political science or criminal justice are common",
      "Take the LSAT and attend law school",
      "Internship at a district attorney's office",
      "Pass the bar exam, join as an assistant district attorney",
    ],
    prosCons: {
      pros: [
        "Regular courtroom experience",
        "Public service work protecting communities",
        "Clear career ladder within the office",
      ],
      cons: [
        "Emotionally heavy caseload",
        "Moderate pay compared to private practice",
        "High public scrutiny of decisions",
      ],
    },
    salaryRange: "$55,000 - $95,000",
    traits: { courtroom: 3, advocacy: 2, publicService: 3, research: 1 },
  },
  {
    slug: "judge",
    title: "Judge",
    summary:
      "Presides over court proceedings and rules on legal disputes without taking a side.",
    dayToDay: [
      "Preside over trials and hearings",
      "Rule on legal motions and objections",
      "Ensure proceedings are fair to both sides",
      "Write legal opinions explaining rulings",
    ],
    pathToGetThere: [
      "High school: strong academics, debate",
      "College and law school, same as any lawyer",
      "Practice law for years, often as a prosecutor, defender, or attorney",
      "Get appointed or elected to a judgeship",
    ],
    prosCons: {
      pros: [
        "Highly respected role in the legal system",
        "Directly shapes how justice is applied",
        "Intellectually engaging work",
      ],
      cons: [
        "Requires years of prior legal experience first",
        "Appointment or election process can be political",
        "High responsibility for every decision",
      ],
    },
    salaryRange: "$120,000 - $220,000 (varies by court level)",
    traits: { neutrality: 3, research: 2, courtroom: 2, publicService: 2 },
  },
  {
    slug: "public-interest-lawyer",
    title: "Public Interest / Civil Rights Lawyer",
    summary:
      "Represents individuals or groups on civil rights, housing, immigration, or environmental cases.",
    dayToDay: [
      "Interview clients about civil rights or discrimination concerns",
      "File lawsuits against unfair practices",
      "Work alongside nonprofits and advocacy organizations",
      "Research and write legal arguments for novel cases",
    ],
    pathToGetThere: [
      "High school: volunteer work or activism",
      "College: any major, often political science or sociology",
      "Take the LSAT and attend law school",
      "Internships at nonprofits or civil rights organizations",
      "Pass the bar exam, join a nonprofit or advocacy legal team",
    ],
    prosCons: {
      pros: [
        "Mission-driven work with tangible social impact",
        "Wide variety of case types",
        "Strong sense of purpose in daily work",
      ],
      cons: [
        "Lower pay than private practice",
        "Nonprofit funding can be limited or unstable",
        "Competitive field to break into",
      ],
    },
    salaryRange: "$45,000 - $85,000",
    traits: { advocacy: 3, publicService: 3, research: 2, courtroom: 1 },
  },
  {
    slug: "criminal-defense-attorney",
    title: "Criminal Defense Attorney (Private Practice)",
    summary:
      "Represents individuals accused of crimes as a private attorney rather than a public defender.",
    dayToDay: [
      "Build defense strategy for individual clients",
      "Negotiate plea deals with prosecutors",
      "Cross-examine witnesses in court",
      "Manage client relationships and, often, your own practice",
    ],
    pathToGetThere: [
      "High school: debate or mock trial",
      "College: any major",
      "Take the LSAT and attend law school",
      "Internship or clerkship in criminal law",
      "Pass the bar exam, join a firm or start a solo practice",
    ],
    prosCons: {
      pros: [
        "Direct, ongoing client relationships",
        "Frequent courtroom advocacy",
        "Option to eventually run your own practice",
      ],
      cons: [
        "Income can be irregular, especially solo",
        "Emotionally difficult subject matter",
        "Public perception challenges of defending the accused",
      ],
    },
    salaryRange: "$60,000 - $150,000+ (highly variable, especially in private practice)",
    traits: { courtroom: 3, advocacy: 2, strategy: 2, business: 1, research: 1 },
  },
];
