import type { Document, Task, Cost, TimelineMilestone, Risk, ResearchItem } from "@/types/database"

export interface VisaTemplate {
  id: string
  country: string
  visaName: string
  visaCode: string
  description: string
  processingTime: string
  validity: string
  incomeRequirement: string
  applicationRoute: string
  documents: Omit<Document, "id" | "assignedTo">[]
  tasks: Omit<Task, "id" | "assignedTo" | "createdAt" | "updatedAt">[]
  costs: Omit<Cost, "id" | "assignedTo">[]
  timeline: Omit<TimelineMilestone, "id" | "owner">[]
  risks: Omit<Risk, "id" | "owner">[]
  research: Omit<ResearchItem, "id">[]
}

// ─── Portugal D8 (Digital Nomad) ────────────────────────────────────────────

const portugalD8: VisaTemplate = {
  id: "portugal-d8",
  country: "Portugal",
  visaName: "D8 Digital Nomad Visa",
  visaCode: "D8",
  description: "Remote worker visa for non-EU nationals with proven remote income",
  processingTime: "4-8 weeks",
  validity: "4 months initial, then convert to residence permit",
  incomeRequirement: "4x Portuguese minimum wage (~EUR 3,680/month)",
  applicationRoute: "VFS Global or Portuguese consulate",
  documents: [
    { title: "Valid passport", description: "At least 6 months validity beyond intended stay", category: "identity", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Check expiry date", provider: "" },
    { title: "Passport photos", description: "2 recent passport-sized photos", category: "identity", status: "not_started", cost: 10, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Biometric standards", provider: "" },
    { title: "Criminal record certificate", description: "From country of residence, apostilled", category: "criminal_record", status: "not_started", cost: 45, currency: "GBP", sourceUrl: "", dueDate: null, notes: "ACRO for UK residents", provider: "ACRO" },
    { title: "Proof of income", description: "3-6 months bank statements or employment contract showing remote work", category: "financial", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Must show minimum EUR 3,680/month", provider: "" },
    { title: "Health insurance", description: "Valid in Portugal, meeting minimum coverage requirements", category: "insurance", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Must cover duration of stay", provider: "" },
    { title: "Proof of accommodation", description: "Rental contract or hotel booking in Portugal", category: "housing", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Can be temporary accommodation initially", provider: "" },
    { title: "NIF (Tax Number)", description: "Portuguese tax identification number", category: "tax", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Can be obtained via fiscal representative or in person", provider: "" },
    { title: "Visa application form", description: "Completed and signed D8 application", category: "visa_form", status: "not_started", cost: 90, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Application fee", provider: "VFS Global" },
    { title: "Employment contract or client contracts", description: "Proof of remote work arrangement", category: "employment", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Must show work is performed remotely", provider: "" },
    { title: "Travel insurance", description: "Coverage for initial entry period", category: "insurance", status: "not_started", cost: 50, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Until health insurance activates", provider: "" },
  ],
  tasks: [
    { title: "Research D8 visa requirements", description: "Understand all documentation and income requirements", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Obtain NIF number", description: "Apply for Portuguese tax number via fiscal representative", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "Can take 2-4 weeks", sourceUrl: "" },
    { title: "Open Portuguese bank account", description: "Required for residence permit", category: "banking", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Some banks allow remote opening with NIF", sourceUrl: "" },
    { title: "Get criminal record certificate", description: "Apply through ACRO (UK) or equivalent", category: "visa", section: "documents", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "Takes 2-6 weeks", sourceUrl: "" },
    { title: "Arrange health insurance", description: "Get health insurance valid in Portugal", category: "health", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Compare SafetyWing, Cigna, Allianz", sourceUrl: "" },
    { title: "Find temporary accommodation", description: "Book initial accommodation for arrival", category: "housing", section: "housing", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "1-3 months while apartment hunting", sourceUrl: "" },
    { title: "Research neighbourhoods", description: "Identify preferred areas to live", category: "housing", section: "housing", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Submit visa application", description: "Lodge D8 application at VFS Global or consulate", category: "visa", section: "application", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Book flights", description: "Book one-way or return flights", category: "travel", section: "logistics", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "Wait for visa approval", sourceUrl: "" },
    { title: "Set up Portuguese phone number", description: "Get a local SIM card or eSIM", category: "utilities", section: "setup", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "NOS, MEO, or Vodafone", sourceUrl: "" },
    { title: "Register with local authorities", description: "Register at local Junta de Freguesia after arrival", category: "visa", section: "post_arrival", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Within 3 days of arrival", sourceUrl: "" },
    { title: "Convert to residence permit", description: "Apply at AIMA for residence permit", category: "visa", section: "post_arrival", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "Within validity of D8 visa", sourceUrl: "" },
    { title: "Notify tax authorities in home country", description: "Inform HMRC or equivalent of departure", category: "tax", section: "tax", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Research NHR tax regime", description: "Non-Habitual Resident tax regime benefits", category: "tax", section: "tax", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "10-year special tax regime", sourceUrl: "" },
    { title: "Ship personal belongings", description: "Arrange shipping or decide what to bring", category: "shipping", section: "logistics", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
  ],
  costs: [
    { title: "Visa application fee", description: "D8 visa processing fee", category: "visa", section: "visa", costType: "per_person", currency: "EUR", lowEstimate: 90, realisticEstimate: 90, highEstimate: 90, confidence: "verified", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "VFS Global service fee", description: "Service charge for VFS processing", category: "visa", section: "visa", costType: "per_person", currency: "GBP", lowEstimate: 40, realisticEstimate: 56, highEstimate: 70, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Criminal record certificate", description: "ACRO certificate cost", category: "documents", section: "documents", costType: "per_person", currency: "GBP", lowEstimate: 45, realisticEstimate: 45, highEstimate: 45, confidence: "verified", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Apostille", description: "Document legalisation", category: "documents", section: "documents", costType: "one_off", currency: "GBP", lowEstimate: 30, realisticEstimate: 40, highEstimate: 50, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Per document" },
    { title: "Health insurance (annual)", description: "Private health insurance in Portugal", category: "insurance", section: "insurance", costType: "annual", currency: "EUR", lowEstimate: 600, realisticEstimate: 1200, highEstimate: 2400, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Varies by provider and coverage" },
    { title: "Rent (monthly)", description: "Apartment rental", category: "housing", section: "housing", costType: "household_monthly", currency: "EUR", lowEstimate: 800, realisticEstimate: 1200, highEstimate: 1800, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Depends on city and area" },
    { title: "Rental deposit", description: "Usually 1-2 months rent", category: "housing", section: "housing", costType: "one_off", currency: "EUR", lowEstimate: 800, realisticEstimate: 2400, highEstimate: 3600, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Flights", description: "One-way or return flights", category: "travel", section: "travel", costType: "per_person", currency: "EUR", lowEstimate: 50, realisticEstimate: 150, highEstimate: 400, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Temporary accommodation", description: "Airbnb or hotel for first month", category: "housing", section: "housing", costType: "one_off", currency: "EUR", lowEstimate: 600, realisticEstimate: 1200, highEstimate: 2000, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Shipping costs", description: "International shipping of belongings", category: "shipping", section: "logistics", costType: "one_off", currency: "EUR", lowEstimate: 200, realisticEstimate: 800, highEstimate: 2000, confidence: "needs_live_quote", sourceUrl: "", lastChecked: "", notes: "Depends on volume" },
    { title: "NIF application (fiscal rep)", description: "Fiscal representative fee for NIF", category: "professional", section: "setup", costType: "one_off", currency: "EUR", lowEstimate: 0, realisticEstimate: 150, highEstimate: 300, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Free if done in person" },
    { title: "Utilities (monthly)", description: "Electricity, water, gas, internet", category: "utilities", section: "ongoing", costType: "household_monthly", currency: "EUR", lowEstimate: 80, realisticEstimate: 150, highEstimate: 250, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Groceries (monthly)", description: "Food and household supplies", category: "living", section: "ongoing", costType: "household_monthly", currency: "EUR", lowEstimate: 200, realisticEstimate: 400, highEstimate: 600, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Transport (monthly)", description: "Public transport pass", category: "transport", section: "ongoing", costType: "per_person", currency: "EUR", lowEstimate: 30, realisticEstimate: 45, highEstimate: 60, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Viva Viagem or Navegante pass" },
  ],
  timeline: [
    { title: "Initial Research", phase: "Phase 1", monthsBefore: 6, tasks: ["Research visa requirements", "Budget planning"], costs: ["Research tools"], status: "not_started", riskLevel: "low", notes: "", links: [] },
    { title: "Document Gathering", phase: "Phase 2", monthsBefore: 4, tasks: ["Get NIF", "Criminal record", "Apostille documents"], costs: ["Document fees", "NIF application"], status: "not_started", riskLevel: "medium", notes: "Start early - some documents take weeks", links: [] },
    { title: "Visa Application", phase: "Phase 3", monthsBefore: 3, tasks: ["Submit visa application", "Arrange health insurance"], costs: ["Visa fee", "Insurance"], status: "not_started", riskLevel: "high", notes: "Processing time varies", links: [] },
    { title: "Pre-Move Logistics", phase: "Phase 4", monthsBefore: 1, tasks: ["Book flights", "Arrange shipping", "Set up temp housing"], costs: ["Flights", "Shipping", "Temp accommodation"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Arrival & Setup", phase: "Phase 5", monthsBefore: 0, tasks: ["Register locally", "Open bank account", "Get SIM card"], costs: ["First month rent", "Deposit"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Post-Arrival Admin", phase: "Phase 6", monthsBefore: -1, tasks: ["Convert to residence permit", "Register with tax authority"], costs: ["Residence permit fee"], status: "not_started", riskLevel: "high", notes: "Time-sensitive", links: [] },
  ],
  risks: [
    { title: "Visa processing delays", description: "D8 visa processing may take longer than expected", category: "visa", likelihood: "medium", impact: "high", mitigation: "Apply early, have backup dates", status: "open", notes: "" },
    { title: "Income proof rejection", description: "Income documentation may not meet requirements", category: "visa", likelihood: "low", impact: "high", mitigation: "Prepare multiple forms of proof", status: "open", notes: "" },
    { title: "Housing scams", description: "Rental market has prevalent online scams", category: "housing", likelihood: "medium", impact: "medium", mitigation: "Never pay before viewing, use verified platforms", status: "open", notes: "" },
    { title: "NIF delays", description: "Tax number processing can be slow", category: "admin", likelihood: "medium", impact: "medium", mitigation: "Apply via fiscal representative early", status: "open", notes: "" },
    { title: "AIMA appointment backlog", description: "Immigration office has significant backlogs", category: "visa", likelihood: "high", impact: "high", mitigation: "Book appointment ASAP after arrival", status: "open", notes: "" },
  ],
  research: [
    { title: "D8 minimum income", section: "visa", figureValue: "EUR 3,680/month", confidence: "estimate", source: "Various expat forums", sourceUrl: "", lastChecked: "", needsLiveQuote: false, needsUserInput: false, notes: "Based on 4x minimum wage, confirm current year" },
    { title: "NHR tax rate", section: "tax", figureValue: "20% flat rate", confidence: "estimate", source: "Portuguese tax authority", sourceUrl: "", lastChecked: "", needsLiveQuote: false, needsUserInput: false, notes: "Non-Habitual Resident regime, may have changed" },
    { title: "Average rent Lisbon T1", section: "housing", figureValue: "EUR 900-1,500/month", confidence: "estimate", source: "Idealista", sourceUrl: "", lastChecked: "", needsLiveQuote: true, needsUserInput: false, notes: "Varies significantly by area" },
  ],
}

// ─── Spain Non-Lucrative / Digital Nomad ────────────────────────────────────

const spainDN: VisaTemplate = {
  id: "spain-dn",
  country: "Spain",
  visaName: "Digital Nomad Visa",
  visaCode: "DN",
  description: "For remote workers employed by non-Spanish companies or freelancers with non-Spanish clients",
  processingTime: "1-3 months",
  validity: "3 years, renewable",
  incomeRequirement: "200% of Spanish minimum wage (~EUR 2,520/month)",
  applicationRoute: "Spanish consulate",
  documents: [
    { title: "Valid passport", description: "At least 1 year validity", category: "identity", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Criminal record certificate", description: "Apostilled, from last 5 years of residence", category: "criminal_record", status: "not_started", cost: 45, currency: "GBP", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Proof of remote employment", description: "Contract showing remote work for non-Spanish company", category: "employment", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Company must have been operating 1+ year", provider: "" },
    { title: "Health insurance", description: "Full coverage health insurance in Spain", category: "insurance", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "No co-pays allowed", provider: "" },
    { title: "Proof of income", description: "Bank statements showing 200% minimum wage", category: "financial", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "NIE number", description: "Spanish foreigner identification number", category: "tax", status: "not_started", cost: 12, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Applied for at police station or consulate", provider: "" },
    { title: "Padron (municipal registration)", description: "Register at local town hall after arrival", category: "admin", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Need rental contract", provider: "" },
  ],
  tasks: [
    { title: "Research Spanish DN visa requirements", description: "", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Gather proof of remote employment", description: "", category: "visa", section: "documents", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "Company letter + contract", sourceUrl: "" },
    { title: "Apply for criminal record certificate", description: "", category: "visa", section: "documents", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Arrange health insurance", description: "Full coverage, no co-pays", category: "health", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Submit visa application at consulate", description: "", category: "visa", section: "application", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Find accommodation", description: "", category: "housing", section: "housing", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Book flights", description: "", category: "travel", section: "logistics", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Register on Padron after arrival", description: "", category: "visa", section: "post_arrival", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Get NIE number", description: "", category: "visa", section: "post_arrival", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Open Spanish bank account", description: "", category: "banking", section: "setup", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Need NIE first", sourceUrl: "" },
  ],
  costs: [
    { title: "Visa application fee", description: "", category: "visa", section: "visa", costType: "per_person", currency: "EUR", lowEstimate: 80, realisticEstimate: 80, highEstimate: 80, confidence: "verified", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Criminal record", description: "", category: "documents", section: "documents", costType: "per_person", currency: "GBP", lowEstimate: 45, realisticEstimate: 45, highEstimate: 45, confidence: "verified", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Health insurance (annual)", description: "", category: "insurance", section: "insurance", costType: "annual", currency: "EUR", lowEstimate: 500, realisticEstimate: 1000, highEstimate: 2000, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Rent (monthly)", description: "", category: "housing", section: "housing", costType: "household_monthly", currency: "EUR", lowEstimate: 700, realisticEstimate: 1100, highEstimate: 1800, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Flights", description: "", category: "travel", section: "travel", costType: "per_person", currency: "EUR", lowEstimate: 40, realisticEstimate: 120, highEstimate: 350, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Utilities (monthly)", description: "", category: "utilities", section: "ongoing", costType: "household_monthly", currency: "EUR", lowEstimate: 80, realisticEstimate: 140, highEstimate: 220, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Groceries (monthly)", description: "", category: "living", section: "ongoing", costType: "household_monthly", currency: "EUR", lowEstimate: 200, realisticEstimate: 350, highEstimate: 550, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
  ],
  timeline: [
    { title: "Research & Planning", phase: "Phase 1", monthsBefore: 5, tasks: ["Research requirements", "Budget"], costs: [], status: "not_started", riskLevel: "low", notes: "", links: [] },
    { title: "Document Collection", phase: "Phase 2", monthsBefore: 3, tasks: ["Criminal record", "Employment proof", "Insurance"], costs: ["Document fees"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Visa Application", phase: "Phase 3", monthsBefore: 2, tasks: ["Submit application"], costs: ["Visa fee"], status: "not_started", riskLevel: "high", notes: "", links: [] },
    { title: "Pre-Move", phase: "Phase 4", monthsBefore: 1, tasks: ["Flights", "Accommodation", "Shipping"], costs: ["Travel", "First month"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Arrival & Registration", phase: "Phase 5", monthsBefore: 0, tasks: ["Padron", "NIE", "Bank account"], costs: ["Deposit", "Setup costs"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
  ],
  risks: [
    { title: "Consulate appointment delays", description: "Spanish consulates often have long wait times", category: "visa", likelihood: "medium", impact: "high", mitigation: "Book appointment months in advance", status: "open", notes: "" },
    { title: "Health insurance rejection", description: "Policy must meet strict requirements (no co-pays)", category: "visa", likelihood: "low", impact: "high", mitigation: "Use recommended providers for DN visa", status: "open", notes: "" },
  ],
  research: [
    { title: "DN visa income requirement", section: "visa", figureValue: "EUR 2,520/month", confidence: "estimate", source: "Spanish immigration law", sourceUrl: "", lastChecked: "", needsLiveQuote: false, needsUserInput: false, notes: "200% of minimum wage" },
    { title: "Average rent Barcelona/Madrid", section: "housing", figureValue: "EUR 1,000-1,600/month", confidence: "estimate", source: "Idealista", sourceUrl: "", lastChecked: "", needsLiveQuote: true, needsUserInput: false, notes: "" },
  ],
}

// ─── Netherlands DAFT ───────────────────────────────────────────────────────

const netherlandsDAFT: VisaTemplate = {
  id: "netherlands-daft",
  country: "Netherlands",
  visaName: "DAFT (Dutch-American Friendship Treaty)",
  visaCode: "DAFT",
  description: "Self-employment visa for US, Japanese, and certain other nationals",
  processingTime: "2-4 months",
  validity: "2 years, renewable",
  incomeRequirement: "EUR 4,500 capital deposit",
  applicationRoute: "IND (Dutch Immigration)",
  documents: [
    { title: "Valid passport", description: "At least 6 months validity", category: "identity", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Business plan", description: "Detailed plan for your Dutch business", category: "employment", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Proof of EUR 4,500 deposit", description: "In a Dutch business bank account", category: "financial", status: "not_started", cost: 4500, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Must be in Dutch bank", provider: "" },
    { title: "KVK registration", description: "Register business at Chamber of Commerce", category: "admin", status: "not_started", cost: 75, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "KVK" },
    { title: "Health insurance", description: "Dutch basic health insurance (basisverzekering)", category: "insurance", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Mandatory after registration", provider: "" },
    { title: "BSN number", description: "Citizen Service Number - from municipality", category: "admin", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Need address first", provider: "" },
  ],
  tasks: [
    { title: "Research DAFT requirements", description: "", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "US/Japan nationals only", sourceUrl: "" },
    { title: "Write business plan", description: "", category: "visa", section: "documents", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Open Dutch bank account", description: "", category: "banking", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Bunq or ABN AMRO", sourceUrl: "" },
    { title: "Deposit EUR 4,500", description: "", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Register at KVK", description: "", category: "visa", section: "setup", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Apply at IND", description: "", category: "visa", section: "application", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Find accommodation", description: "", category: "housing", section: "housing", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Dutch housing market is tight", sourceUrl: "" },
    { title: "Register at municipality for BSN", description: "", category: "visa", section: "post_arrival", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Get Dutch health insurance", description: "", category: "health", section: "post_arrival", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "Within 4 months of registration", sourceUrl: "" },
  ],
  costs: [
    { title: "IND application fee", description: "", category: "visa", section: "visa", costType: "per_person", currency: "EUR", lowEstimate: 210, realisticEstimate: 210, highEstimate: 210, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Business deposit", description: "Required capital in Dutch bank", category: "visa", section: "visa", costType: "one_off", currency: "EUR", lowEstimate: 4500, realisticEstimate: 4500, highEstimate: 4500, confidence: "verified", sourceUrl: "", lastChecked: "", notes: "Refundable" },
    { title: "KVK registration", description: "", category: "admin", section: "setup", costType: "one_off", currency: "EUR", lowEstimate: 75, realisticEstimate: 75, highEstimate: 75, confidence: "verified", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Rent (monthly)", description: "", category: "housing", section: "housing", costType: "household_monthly", currency: "EUR", lowEstimate: 1000, realisticEstimate: 1500, highEstimate: 2200, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Amsterdam is expensive" },
    { title: "Health insurance (monthly)", description: "Basisverzekering", category: "insurance", section: "ongoing", costType: "per_person", currency: "EUR", lowEstimate: 120, realisticEstimate: 140, highEstimate: 170, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Utilities (monthly)", description: "", category: "utilities", section: "ongoing", costType: "household_monthly", currency: "EUR", lowEstimate: 150, realisticEstimate: 250, highEstimate: 350, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
  ],
  timeline: [
    { title: "Research & Business Plan", phase: "Phase 1", monthsBefore: 4, tasks: ["Research", "Business plan"], costs: [], status: "not_started", riskLevel: "low", notes: "", links: [] },
    { title: "Banking & Registration", phase: "Phase 2", monthsBefore: 3, tasks: ["Bank account", "KVK", "Deposit"], costs: ["Deposit", "KVK fee"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "IND Application", phase: "Phase 3", monthsBefore: 2, tasks: ["Submit IND application"], costs: ["IND fee"], status: "not_started", riskLevel: "high", notes: "", links: [] },
    { title: "Move", phase: "Phase 4", monthsBefore: 0, tasks: ["Move", "Register BSN", "Insurance"], costs: ["Rent", "Setup"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
  ],
  risks: [
    { title: "Housing shortage", description: "Netherlands has severe housing crisis", category: "housing", likelihood: "high", impact: "high", mitigation: "Start searching early, consider outside Amsterdam", status: "open", notes: "" },
    { title: "IND processing delays", description: "Immigration can take months", category: "visa", likelihood: "medium", impact: "high", mitigation: "Apply early", status: "open", notes: "" },
  ],
  research: [
    { title: "DAFT deposit requirement", section: "visa", figureValue: "EUR 4,500", confidence: "verified", source: "IND", sourceUrl: "", lastChecked: "", needsLiveQuote: false, needsUserInput: false, notes: "" },
  ],
}

// ─── Germany Freelance ──────────────────────────────────────────────────────

const germanyFreelance: VisaTemplate = {
  id: "germany-freelance",
  country: "Germany",
  visaName: "Freelance Visa (Freiberufler)",
  visaCode: "Freelance",
  description: "For freelancers and self-employed professionals",
  processingTime: "2-6 months",
  validity: "1-3 years, renewable",
  incomeRequirement: "Sufficient to support yourself (no fixed minimum)",
  applicationRoute: "German embassy/consulate, then Auslanderbehorde",
  documents: [
    { title: "Valid passport", description: "", category: "identity", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Freelance business plan", description: "Detailed plan showing viability", category: "employment", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Client contracts or letters of intent", description: "From German or international clients", category: "employment", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Having German clients helps", provider: "" },
    { title: "Proof of qualifications", description: "Degrees, certifications, portfolio", category: "employment", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Financial proof", description: "Bank statements, savings", category: "financial", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Health insurance", description: "Public or private German health insurance", category: "insurance", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Mandatory in Germany", provider: "" },
    { title: "Anmeldung (address registration)", description: "Register at local Burgeramt", category: "admin", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "Within 14 days of moving", provider: "" },
    { title: "Tax number (Steuernummer)", description: "From local Finanzamt", category: "tax", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
  ],
  tasks: [
    { title: "Research freelance visa requirements", description: "", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Write business plan", description: "", category: "visa", section: "documents", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Secure client contracts", description: "", category: "visa", section: "documents", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Arrange health insurance", description: "", category: "health", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "TK, AOK for public; Ottonova for private", sourceUrl: "" },
    { title: "Apply for visa at embassy", description: "", category: "visa", section: "application", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Find accommodation", description: "", category: "housing", section: "housing", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Berlin/Munich are competitive", sourceUrl: "" },
    { title: "Do Anmeldung after arrival", description: "", category: "visa", section: "post_arrival", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "Within 14 days", sourceUrl: "" },
    { title: "Visit Auslanderbehorde", description: "", category: "visa", section: "post_arrival", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "For residence permit", sourceUrl: "" },
    { title: "Register for tax number", description: "", category: "tax", section: "post_arrival", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Open German bank account", description: "", category: "banking", section: "setup", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "N26 or traditional bank", sourceUrl: "" },
  ],
  costs: [
    { title: "Visa fee", description: "", category: "visa", section: "visa", costType: "per_person", currency: "EUR", lowEstimate: 75, realisticEstimate: 75, highEstimate: 75, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Residence permit fee", description: "", category: "visa", section: "visa", costType: "per_person", currency: "EUR", lowEstimate: 100, realisticEstimate: 100, highEstimate: 100, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Health insurance (monthly)", description: "", category: "insurance", section: "ongoing", costType: "per_person", currency: "EUR", lowEstimate: 200, realisticEstimate: 350, highEstimate: 500, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Public vs private" },
    { title: "Rent (monthly)", description: "", category: "housing", section: "housing", costType: "household_monthly", currency: "EUR", lowEstimate: 700, realisticEstimate: 1200, highEstimate: 2000, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Utilities (monthly)", description: "", category: "utilities", section: "ongoing", costType: "household_monthly", currency: "EUR", lowEstimate: 200, realisticEstimate: 300, highEstimate: 400, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
  ],
  timeline: [
    { title: "Planning & Business Plan", phase: "Phase 1", monthsBefore: 5, tasks: ["Research", "Business plan", "Client contracts"], costs: [], status: "not_started", riskLevel: "low", notes: "", links: [] },
    { title: "Visa Application", phase: "Phase 2", monthsBefore: 3, tasks: ["Embassy appointment", "Submit docs"], costs: ["Visa fee"], status: "not_started", riskLevel: "high", notes: "Embassy wait times vary", links: [] },
    { title: "Pre-Move", phase: "Phase 3", monthsBefore: 1, tasks: ["Housing", "Flights", "Insurance"], costs: ["Flights", "Deposit"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Arrival", phase: "Phase 4", monthsBefore: 0, tasks: ["Anmeldung", "Auslanderbehorde", "Bank", "Tax number"], costs: ["First month", "Permit fee"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
  ],
  risks: [
    { title: "Business plan scrutiny", description: "Auslanderbehorde may question viability", category: "visa", likelihood: "medium", impact: "high", mitigation: "Get professional help with business plan", status: "open", notes: "" },
    { title: "Housing crisis in major cities", description: "Berlin, Munich housing market extremely tight", category: "housing", likelihood: "high", impact: "high", mitigation: "Consider smaller cities or temporary housing", status: "open", notes: "" },
  ],
  research: [],
}

// ─── UAE Remote Work ────────────────────────────────────────────────────────

const uaeRemote: VisaTemplate = {
  id: "uae-remote",
  country: "UAE",
  visaName: "Remote Work Visa",
  visaCode: "Remote",
  description: "For remote workers wanting to live in the UAE while working for employers elsewhere",
  processingTime: "2-4 weeks",
  validity: "1 year, renewable",
  incomeRequirement: "USD 3,500/month or equivalent",
  applicationRoute: "Online via GDRFA portal",
  documents: [
    { title: "Valid passport", description: "At least 6 months validity", category: "identity", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Passport photo", description: "White background", category: "identity", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Employment contract or proof of income", description: "From employer outside UAE", category: "employment", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "Must show USD 3,500+/month", provider: "" },
    { title: "Bank statements", description: "3 months showing income", category: "financial", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Health insurance", description: "UAE-valid health insurance", category: "insurance", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Emirates ID", description: "Applied for after visa approval", category: "identity", status: "not_started", cost: 100, currency: "AED", sourceUrl: "", dueDate: null, notes: "", provider: "" },
  ],
  tasks: [
    { title: "Research UAE remote work visa", description: "", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Apply online", description: "", category: "visa", section: "application", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "GDRFA portal", sourceUrl: "" },
    { title: "Arrange health insurance", description: "", category: "health", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Find accommodation", description: "", category: "housing", section: "housing", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Dubai/Abu Dhabi", sourceUrl: "" },
    { title: "Book flights", description: "", category: "travel", section: "logistics", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Get Emirates ID", description: "", category: "visa", section: "post_arrival", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Open UAE bank account", description: "", category: "banking", section: "setup", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "Need Emirates ID", sourceUrl: "" },
    { title: "Get UAE phone number", description: "", category: "utilities", section: "setup", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "Du or Etisalat", sourceUrl: "" },
  ],
  costs: [
    { title: "Visa application fee", description: "", category: "visa", section: "visa", costType: "per_person", currency: "USD", lowEstimate: 287, realisticEstimate: 287, highEstimate: 287, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Emirates ID", description: "", category: "visa", section: "visa", costType: "per_person", currency: "USD", lowEstimate: 27, realisticEstimate: 27, highEstimate: 27, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Health insurance (annual)", description: "", category: "insurance", section: "insurance", costType: "annual", currency: "USD", lowEstimate: 800, realisticEstimate: 1500, highEstimate: 3000, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Rent (monthly)", description: "Studio/1BR in Dubai", category: "housing", section: "housing", costType: "household_monthly", currency: "USD", lowEstimate: 1200, realisticEstimate: 1800, highEstimate: 3000, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Often paid in cheques" },
    { title: "Utilities (monthly)", description: "DEWA (electricity + water)", category: "utilities", section: "ongoing", costType: "household_monthly", currency: "USD", lowEstimate: 100, realisticEstimate: 200, highEstimate: 350, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "AC costs are high" },
  ],
  timeline: [
    { title: "Application", phase: "Phase 1", monthsBefore: 2, tasks: ["Apply online", "Insurance"], costs: ["Visa fee"], status: "not_started", riskLevel: "low", notes: "Fast processing", links: [] },
    { title: "Pre-Move", phase: "Phase 2", monthsBefore: 1, tasks: ["Flights", "Accommodation"], costs: ["Flights", "Deposit"], status: "not_started", riskLevel: "low", notes: "", links: [] },
    { title: "Arrival", phase: "Phase 3", monthsBefore: 0, tasks: ["Emirates ID", "Bank account", "SIM card"], costs: ["Emirates ID", "First rent"], status: "not_started", riskLevel: "low", notes: "", links: [] },
  ],
  risks: [
    { title: "High cost of living", description: "Dubai/Abu Dhabi can be expensive", category: "financial", likelihood: "high", impact: "medium", mitigation: "Budget carefully, consider less expensive areas", status: "open", notes: "" },
  ],
  research: [
    { title: "Remote work visa income requirement", section: "visa", figureValue: "USD 3,500/month", confidence: "estimate", source: "GDRFA", sourceUrl: "", lastChecked: "", needsLiveQuote: false, needsUserInput: false, notes: "" },
  ],
}

// ─── Thailand LTR ───────────────────────────────────────────────────────────

const thailandLTR: VisaTemplate = {
  id: "thailand-ltr",
  country: "Thailand",
  visaName: "Long-Term Resident Visa",
  visaCode: "LTR",
  description: "10-year visa for remote workers, retirees, and high-net-worth individuals",
  processingTime: "1-3 months",
  validity: "5+5 years (10 years total)",
  incomeRequirement: "USD 80,000/year or USD 40,000/year + degree",
  applicationRoute: "BOI (Board of Investment) online portal",
  documents: [
    { title: "Valid passport", description: "At least 12 months validity", category: "identity", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Proof of income", description: "Tax returns or employment docs showing USD 80K+/year", category: "financial", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "Or USD 40K with degree", provider: "" },
    { title: "Health insurance", description: "Coverage of at least USD 50,000", category: "insurance", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Criminal background check", description: "From home country", category: "criminal_record", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Employment verification", description: "Current employment with company with USD 150M+ revenue", category: "employment", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "For Work-from-Thailand category", provider: "" },
  ],
  tasks: [
    { title: "Check LTR eligibility", description: "", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "4 categories: wealthy, retiree, remote worker, professional", sourceUrl: "" },
    { title: "Apply via BOI portal", description: "", category: "visa", section: "application", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Arrange health insurance", description: "", category: "health", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "USD 50K minimum coverage", sourceUrl: "" },
    { title: "Find accommodation", description: "", category: "housing", section: "housing", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Book flights", description: "", category: "travel", section: "logistics", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Open Thai bank account", description: "", category: "banking", section: "setup", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "Bangkok Bank or Kasikorn", sourceUrl: "" },
    { title: "90-day reporting setup", description: "", category: "visa", section: "post_arrival", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "LTR exempts from some requirements", sourceUrl: "" },
  ],
  costs: [
    { title: "LTR visa fee", description: "", category: "visa", section: "visa", costType: "per_person", currency: "USD", lowEstimate: 50, realisticEstimate: 50, highEstimate: 50, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Health insurance (annual)", description: "", category: "insurance", section: "insurance", costType: "annual", currency: "USD", lowEstimate: 500, realisticEstimate: 1000, highEstimate: 2000, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Rent (monthly)", description: "Condo in Bangkok/Chiang Mai", category: "housing", section: "housing", costType: "household_monthly", currency: "USD", lowEstimate: 300, realisticEstimate: 700, highEstimate: 1500, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Utilities (monthly)", description: "", category: "utilities", section: "ongoing", costType: "household_monthly", currency: "USD", lowEstimate: 50, realisticEstimate: 100, highEstimate: 200, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "AC is main cost" },
    { title: "Food (monthly)", description: "", category: "living", section: "ongoing", costType: "per_person", currency: "USD", lowEstimate: 200, realisticEstimate: 400, highEstimate: 800, confidence: "estimate", sourceUrl: "", lastChecked: "", notes: "Street food is very affordable" },
  ],
  timeline: [
    { title: "Eligibility Check & Application", phase: "Phase 1", monthsBefore: 3, tasks: ["Check eligibility", "Apply via BOI"], costs: ["Visa fee"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Pre-Move", phase: "Phase 2", monthsBefore: 1, tasks: ["Flights", "Insurance", "Accommodation"], costs: ["Flights"], status: "not_started", riskLevel: "low", notes: "", links: [] },
    { title: "Arrival & Setup", phase: "Phase 3", monthsBefore: 0, tasks: ["Bank account", "SIM card", "Reporting"], costs: ["First month rent"], status: "not_started", riskLevel: "low", notes: "", links: [] },
  ],
  risks: [
    { title: "High income threshold", description: "USD 80K/year requirement may be hard to meet", category: "visa", likelihood: "medium", impact: "high", mitigation: "Check if degree alternative applies (USD 40K)", status: "open", notes: "" },
    { title: "Visa rule changes", description: "Thai visa rules change frequently", category: "visa", likelihood: "medium", impact: "medium", mitigation: "Verify current rules before applying", status: "open", notes: "" },
  ],
  research: [
    { title: "LTR income requirement", section: "visa", figureValue: "USD 80,000/year", confidence: "estimate", source: "BOI Thailand", sourceUrl: "", lastChecked: "", needsLiveQuote: false, needsUserInput: false, notes: "Or USD 40K with degree" },
  ],
}

// ─── Generic / Unknown ──────────────────────────────────────────────────────

const generic: VisaTemplate = {
  id: "generic",
  country: "Unknown",
  visaName: "General Relocation",
  visaCode: "N/A",
  description: "Generic template for any international relocation",
  processingTime: "Varies",
  validity: "Varies",
  incomeRequirement: "Varies by destination",
  applicationRoute: "Varies",
  documents: [
    { title: "Valid passport", description: "Check validity requirements for destination", category: "identity", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Criminal record certificate", description: "May be required, check destination requirements", category: "criminal_record", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Proof of income/employment", description: "May be required for visa", category: "financial", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Health insurance", description: "Check if required by destination", category: "insurance", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Proof of accommodation", description: "Rental contract or booking confirmation", category: "housing", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Birth certificate", description: "May need apostille or translation", category: "identity", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    { title: "Marriage certificate", description: "If applicable, may need apostille", category: "civil_status", status: "not_started", cost: 0, currency: "USD", sourceUrl: "", dueDate: null, notes: "", provider: "" },
  ],
  tasks: [
    { title: "Research visa/permit requirements", description: "Identify what visa type you need", category: "visa", section: "preparation", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Create relocation budget", description: "Estimate all costs", category: "finance", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Gather required documents", description: "", category: "visa", section: "documents", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Apply for visa/permit", description: "", category: "visa", section: "application", status: "not_started", priority: "critical", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Arrange health insurance", description: "", category: "health", section: "preparation", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Find accommodation", description: "", category: "housing", section: "housing", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Book flights", description: "", category: "travel", section: "logistics", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Arrange shipping", description: "", category: "shipping", section: "logistics", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Set up banking", description: "Open local bank account", category: "banking", section: "setup", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Register with local authorities", description: "Check what registration is required", category: "visa", section: "post_arrival", status: "not_started", priority: "high", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Set up utilities", description: "Internet, phone, electricity", category: "utilities", section: "setup", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
    { title: "Notify home country tax authority", description: "", category: "tax", section: "tax", status: "not_started", priority: "medium", dueDate: null, completed: false, notes: "", sourceUrl: "" },
  ],
  costs: [
    { title: "Visa/permit fees", description: "Application and processing fees", category: "visa", section: "visa", costType: "per_person", currency: "USD", lowEstimate: 50, realisticEstimate: 150, highEstimate: 500, confidence: "user_input_required", sourceUrl: "", lastChecked: "", notes: "Research for your destination" },
    { title: "Rent (monthly)", description: "", category: "housing", section: "housing", costType: "household_monthly", currency: "USD", lowEstimate: 500, realisticEstimate: 1200, highEstimate: 2500, confidence: "user_input_required", sourceUrl: "", lastChecked: "", notes: "Update with local prices" },
    { title: "Rental deposit", description: "", category: "housing", section: "housing", costType: "one_off", currency: "USD", lowEstimate: 500, realisticEstimate: 2400, highEstimate: 5000, confidence: "user_input_required", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Flights", description: "", category: "travel", section: "travel", costType: "per_person", currency: "USD", lowEstimate: 100, realisticEstimate: 500, highEstimate: 1500, confidence: "user_input_required", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Health insurance (annual)", description: "", category: "insurance", section: "insurance", costType: "annual", currency: "USD", lowEstimate: 500, realisticEstimate: 1500, highEstimate: 4000, confidence: "user_input_required", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Shipping", description: "", category: "shipping", section: "logistics", costType: "one_off", currency: "USD", lowEstimate: 200, realisticEstimate: 1000, highEstimate: 3000, confidence: "needs_live_quote", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Utilities (monthly)", description: "", category: "utilities", section: "ongoing", costType: "household_monthly", currency: "USD", lowEstimate: 50, realisticEstimate: 150, highEstimate: 300, confidence: "user_input_required", sourceUrl: "", lastChecked: "", notes: "" },
    { title: "Groceries (monthly)", description: "", category: "living", section: "ongoing", costType: "household_monthly", currency: "USD", lowEstimate: 150, realisticEstimate: 400, highEstimate: 800, confidence: "user_input_required", sourceUrl: "", lastChecked: "", notes: "" },
  ],
  timeline: [
    { title: "Research & Planning", phase: "Phase 1", monthsBefore: 6, tasks: ["Research requirements", "Budget planning"], costs: [], status: "not_started", riskLevel: "low", notes: "", links: [] },
    { title: "Documents & Application", phase: "Phase 2", monthsBefore: 3, tasks: ["Gather documents", "Apply for visa"], costs: ["Visa fees", "Document costs"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Pre-Move Logistics", phase: "Phase 3", monthsBefore: 1, tasks: ["Flights", "Shipping", "Accommodation"], costs: ["Travel", "Shipping"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Arrival & Setup", phase: "Phase 4", monthsBefore: 0, tasks: ["Register", "Bank account", "Utilities"], costs: ["Deposit", "First month"], status: "not_started", riskLevel: "medium", notes: "", links: [] },
    { title: "Settling In", phase: "Phase 5", monthsBefore: -1, tasks: ["Final admin", "Tax setup"], costs: [], status: "not_started", riskLevel: "low", notes: "", links: [] },
  ],
  risks: [
    { title: "Visa delays", description: "Processing may take longer than expected", category: "visa", likelihood: "medium", impact: "high", mitigation: "Apply early, have flexible dates", status: "open", notes: "" },
    { title: "Cost overruns", description: "Actual costs may exceed estimates", category: "financial", likelihood: "medium", impact: "medium", mitigation: "Build 20% buffer into budget", status: "open", notes: "" },
    { title: "Housing scams", description: "Online rental scams are common internationally", category: "housing", likelihood: "medium", impact: "medium", mitigation: "Never pay before seeing in person", status: "open", notes: "" },
    { title: "Language barrier", description: "May affect daily life and admin tasks", category: "lifestyle", likelihood: "medium", impact: "low", mitigation: "Start language learning early", status: "open", notes: "" },
  ],
  research: [],
}

// ─── Export all templates ───────────────────────────────────────────────────

export const VISA_TEMPLATES: Record<string, VisaTemplate> = {
  "portugal-d8": portugalD8,
  "spain-dn": spainDN,
  "netherlands-daft": netherlandsDAFT,
  "germany-freelance": germanyFreelance,
  "uae-remote": uaeRemote,
  "thailand-ltr": thailandLTR,
  "generic": generic,
}

export function getTemplateForRoute(country: string, visaType: string): VisaTemplate {
  const countryLower = country.toLowerCase()
  const visaLower = visaType.toLowerCase()

  if (countryLower.includes("portugal") && (visaLower.includes("d8") || visaLower.includes("digital") || visaLower.includes("nomad"))) return portugalD8
  if (countryLower.includes("spain") && (visaLower.includes("digital") || visaLower.includes("nomad") || visaLower.includes("non-lucr"))) return spainDN
  if (countryLower.includes("netherland") && (visaLower.includes("daft") || visaLower.includes("friendship"))) return netherlandsDAFT
  if (countryLower.includes("germany") && (visaLower.includes("freelan") || visaLower.includes("freiberuf"))) return germanyFreelance
  if (countryLower.includes("uae") || countryLower.includes("emirates") || countryLower.includes("dubai")) return uaeRemote
  if (countryLower.includes("thailand") && (visaLower.includes("ltr") || visaLower.includes("long"))) return thailandLTR

  if (countryLower.includes("portugal")) return portugalD8
  if (countryLower.includes("spain")) return spainDN
  if (countryLower.includes("netherland") || countryLower.includes("holland")) return netherlandsDAFT
  if (countryLower.includes("germany")) return germanyFreelance
  if (countryLower.includes("uae") || countryLower.includes("emirates") || countryLower.includes("dubai") || countryLower.includes("abu dhabi")) return uaeRemote
  if (countryLower.includes("thailand")) return thailandLTR

  return generic
}

export const POPULAR_ROUTES = [
  { label: "Portugal - D8 Digital Nomad", country: "Portugal", visa: "D8 Digital Nomad" },
  { label: "Spain - Digital Nomad Visa", country: "Spain", visa: "Digital Nomad" },
  { label: "Netherlands - DAFT", country: "Netherlands", visa: "DAFT" },
  { label: "Germany - Freelance Visa", country: "Germany", visa: "Freelance" },
  { label: "UAE - Remote Work Visa", country: "UAE", visa: "Remote Work" },
  { label: "Thailand - LTR Visa", country: "Thailand", visa: "LTR" },
  { label: "Other / I'll fill in details", country: "", visa: "" },
]
