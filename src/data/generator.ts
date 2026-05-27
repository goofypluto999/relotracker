import type {
  SeedData, WizardAnswers, Task, Cost, Document, Provider,
  Neighbourhood, TimelineMilestone, Risk, Decision, ResearchItem,
  SavingsTarget, SearchZone, ExcludedZone, HousingListing,
} from "@/types/database"
import { getTemplateForRoute } from "@/data/templates"

let counter = 0
function uid(prefix: string): string {
  counter++
  return `${prefix}-${counter}`
}

function today(): string {
  return new Date().toISOString().split("T")[0]
}

export function generateSeedData(answers: WizardAnswers): SeedData {
  counter = 0
  const template = getTemplateForRoute(answers.destinationCountry, answers.visaType)
  const primaryPerson = answers.people[0] || "You"
  const allPeople = answers.people.length > 0 ? answers.people.join(", ") : "You"
  const currency = answers.budgetCurrency || template.costs[0]?.currency || "USD"
  const now = today()

  const tasks: Task[] = template.tasks.map((t) => ({
    ...t,
    id: uid("task"),
    assignedTo: primaryPerson,
    createdAt: now,
    updatedAt: now,
  }))

  const costs: Cost[] = template.costs.map((c) => ({
    ...c,
    id: uid("cost"),
    assignedTo: primaryPerson,
    currency: c.currency || currency,
    lastChecked: now,
  }))

  const documents: Document[] = template.documents.map((d) => ({
    ...d,
    id: uid("doc"),
    assignedTo: primaryPerson,
    currency: d.currency || currency,
  }))

  const timeline: TimelineMilestone[] = template.timeline.map((t) => ({
    ...t,
    id: uid("tl"),
    owner: primaryPerson,
  }))

  const risks: Risk[] = template.risks.map((r) => ({
    ...r,
    id: uid("risk"),
    owner: primaryPerson,
  }))

  const research: ResearchItem[] = template.research.map((r) => ({
    ...r,
    id: uid("res"),
    lastChecked: now,
  }))

  const providers: Provider[] = generateDefaultProviders(answers)

  const neighbourhoods: Neighbourhood[] = []

  const savingsTargets: SavingsTarget[] = generateSavingsTargets(answers, costs, currency)

  const decisions: Decision[] = [
    {
      id: uid("dec"),
      title: `Relocate to ${answers.destinationCountry}`,
      date: now,
      reason: "Decision to relocate internationally",
      source: "Personal",
      confidence: "verified",
      impact: "Entire relocation project",
      revisitDate: null,
      notes: "",
    },
    {
      id: uid("dec"),
      title: `Visa route: ${answers.visaType || template.visaName}`,
      date: now,
      reason: `Selected ${template.visaName} for ${answers.destinationCountry}`,
      source: "Research",
      confidence: answers.visaType ? "verified" : "estimate",
      impact: "Document requirements, timeline, costs",
      revisitDate: null,
      notes: "",
    },
  ]

  const searchZones: SearchZone[] = []
  const excludedZones: ExcludedZone[] = []
  const housingListings: HousingListing[] = []

  return {
    tasks,
    costs,
    providers,
    documents,
    neighbourhoods,
    timeline,
    risks,
    decisions,
    research,
    savingsTargets,
    searchZones,
    excludedZones,
    housingListings,
  }
}

function generateDefaultProviders(answers: WizardAnswers): Provider[] {
  const now = today()
  const providers: Provider[] = [
    {
      id: uid("prov"),
      name: "Wise (TransferWise)",
      category: "banking",
      whatTheyDo: "International money transfers and multi-currency accounts",
      price: "0.3-0.6% transfer fee",
      bestUse: "Sending money internationally, holding multiple currencies",
      weakness: "Not a full bank account",
      link: "https://wise.com",
      status: "recommended",
      recommended: true,
      notes: "",
      lastChecked: now,
    },
    {
      id: uid("prov"),
      name: "SafetyWing",
      category: "insurance",
      whatTheyDo: "Travel and health insurance for digital nomads",
      price: "From $45/month",
      bestUse: "Initial coverage while setting up local insurance",
      weakness: "May not meet all visa requirements",
      link: "https://safetywing.com",
      status: "considering",
      recommended: true,
      notes: "",
      lastChecked: now,
    },
    {
      id: uid("prov"),
      name: "Cigna Global",
      category: "insurance",
      whatTheyDo: "International private health insurance",
      price: "From $150/month",
      bestUse: "Comprehensive coverage meeting visa requirements",
      weakness: "More expensive than local options",
      link: "https://cigna.com/global",
      status: "considering",
      recommended: false,
      notes: "",
      lastChecked: now,
    },
    {
      id: uid("prov"),
      name: "Revolut",
      category: "banking",
      whatTheyDo: "Multi-currency digital banking",
      price: "Free-$13.99/month",
      bestUse: "Day-to-day spending in foreign currency",
      weakness: "Customer support can be slow",
      link: "https://revolut.com",
      status: "considering",
      recommended: false,
      notes: "",
      lastChecked: now,
    },
  ]

  if (answers.employmentType === "freelancer") {
    providers.push({
      id: uid("prov"),
      name: "Xolo",
      category: "tax",
      whatTheyDo: "E-residency and freelancer invoicing",
      price: "From EUR 79/month",
      bestUse: "Invoicing EU clients, tax compliance",
      weakness: "Only useful if you need EU business entity",
      link: "https://xolo.io",
      status: "considering",
      recommended: false,
      notes: "",
      lastChecked: now,
    })
  }

  return providers
}

function generateSavingsTargets(answers: WizardAnswers, costs: Cost[], currency: string): SavingsTarget[] {
  const oneOffCosts = costs
    .filter((c) => c.costType === "one_off" || c.costType === "per_person")
    .reduce((sum, c) => sum + c.realisticEstimate, 0)

  const monthlyCosts = costs
    .filter((c) => c.costType === "household_monthly")
    .reduce((sum, c) => sum + c.realisticEstimate, 0)

  const totalTarget = oneOffCosts + (monthlyCosts * 3)

  return [
    {
      id: uid("sav"),
      title: "Relocation Fund",
      targetAmount: Math.round(totalTarget),
      currentAmount: answers.savingsAvailable || 0,
      currency,
      deadline: answers.targetMoveDate || "",
      notes: "One-off costs plus 3 months living expenses",
    },
    {
      id: uid("sav"),
      title: "Emergency Fund",
      targetAmount: Math.round(monthlyCosts * 3),
      currentAmount: 0,
      currency,
      deadline: "",
      notes: "3 months of monthly expenses as safety net",
    },
  ]
}
