// ─── Status & Enum Types ────────────────────────────────────────────────────

export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'blocked' | 'deferred'
export type CostConfidence = 'verified' | 'estimate' | 'needs_live_quote' | 'needs_official_confirmation' | 'user_input_required'
export type CostType = 'per_person' | 'household_total' | 'household_monthly' | 'one_off' | 'annual'
export type AssignedTo = string
export type Priority = 'critical' | 'high' | 'medium' | 'low'
export type RiskLevel = 'high' | 'medium' | 'low'
export type ProviderStatus = 'recommended' | 'considering' | 'rejected' | 'active' | 'not_started'
export type DocumentStatus = 'not_started' | 'in_progress' | 'submitted' | 'received' | 'expired'
export type HousingStatus = 'shortlisted' | 'contacted' | 'viewing_booked' | 'viewed' | 'applied' | 'rejected' | 'secured'

// ─── Core Interfaces ────────────────────────────────────────────────────────

export interface Task {
  id: string
  title: string
  description: string
  category: string
  section: string
  status: TaskStatus
  assignedTo: AssignedTo
  priority: Priority
  dueDate: string | null
  completed: boolean
  notes: string
  sourceUrl: string
  createdAt: string
  updatedAt: string
}

export interface Cost {
  id: string
  title: string
  description: string
  category: string
  section: string
  costType: CostType
  currency: string
  lowEstimate: number
  realisticEstimate: number
  highEstimate: number
  confidence: CostConfidence
  sourceUrl: string
  lastChecked: string
  assignedTo: AssignedTo
  notes: string
}

export interface Provider {
  id: string
  name: string
  category: string
  whatTheyDo: string
  price: string
  bestUse: string
  weakness: string
  link: string
  status: ProviderStatus
  recommended: boolean
  notes: string
  lastChecked: string
}

export interface Document {
  id: string
  title: string
  description: string
  category: string
  assignedTo: AssignedTo
  status: DocumentStatus
  cost: number
  currency: string
  sourceUrl: string
  dueDate: string | null
  notes: string
  provider: string
}

export interface Neighbourhood {
  id: string
  name: string
  estimatedRent: string
  safetyRating: string
  transport: string
  fibreAvailable: boolean
  gymAccess: string
  cafeScene: string
  supermarkets: string
  nightSafety: string
  pros: string[]
  cons: string[]
  recommended: boolean
  notes: string
}

export interface TimelineMilestone {
  id: string
  title: string
  phase: string
  monthsBefore: number
  tasks: string[]
  costs: string[]
  owner: AssignedTo
  status: TaskStatus
  riskLevel: RiskLevel
  notes: string
  links: string[]
}

export interface Risk {
  id: string
  title: string
  description: string
  category: string
  likelihood: RiskLevel
  impact: RiskLevel
  mitigation: string
  status: 'open' | 'mitigated' | 'accepted' | 'closed'
  owner: AssignedTo
  notes: string
}

export interface Decision {
  id: string
  title: string
  date: string
  reason: string
  source: string
  confidence: CostConfidence
  impact: string
  revisitDate: string | null
  notes: string
}

export interface ResearchItem {
  id: string
  title: string
  section: string
  figureValue: string
  confidence: CostConfidence
  source: string
  sourceUrl: string
  lastChecked: string
  needsLiveQuote: boolean
  needsUserInput: boolean
  notes: string
}

export interface SavingsTarget {
  id: string
  title: string
  targetAmount: number
  currentAmount: number
  currency: string
  deadline: string
  notes: string
}

export interface SearchZone {
  id: string
  name: string
  searchPlatformName: string
  priority: 'primary' | 'secondary'
  transport: string
  whyIncluded: string
}

export interface HousingListing {
  id: string
  title: string
  neighbourhood: string
  address: string
  url: string
  rent: number
  sqMetres: number
  typology: string
  floor: string
  furnished: boolean
  hasLift: boolean
  hasAC: boolean
  hasBalcony: boolean
  equippedKitchen: boolean
  builtYear: number | null
  ownerType: 'private' | 'agency'
  ownerName: string
  listingRef: string
  pros: string[]
  cons: string[]
  status: HousingStatus
  notes: string
  addedDate: string
}

export interface ExcludedZone {
  name: string
  reason: string
}

// ─── Wizard / Setup Types ───────────────────────────────────────────────────

export type MovingWith = 'solo' | 'partner' | 'family'
export type EmploymentType = 'employed_remote' | 'freelancer' | 'job_seeker' | 'retired' | 'student'

export interface WizardAnswers {
  people: string[]
  movingWith: MovingWith
  currentCountry: string
  currentCity: string
  destinationCountry: string
  destinationCity: string
  visaType: string
  nationalities: string[]
  employmentType: EmploymentType
  estimatedMonthlyIncome: number
  incomeCurrency: string
  targetRentBudget: number
  budgetCurrency: string
  savingsAvailable: number
  targetMoveDate: string
  priorities: string[]
}

// ─── Seed Data Bundle ───────────────────────────────────────────────────────

export interface SeedData {
  tasks: Task[]
  costs: Cost[]
  providers: Provider[]
  documents: Document[]
  neighbourhoods: Neighbourhood[]
  timeline: TimelineMilestone[]
  risks: Risk[]
  decisions: Decision[]
  research: ResearchItem[]
  savingsTargets: SavingsTarget[]
  searchZones: SearchZone[]
  excludedZones: ExcludedZone[]
  housingListings: HousingListing[]
}
