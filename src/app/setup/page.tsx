"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { POPULAR_ROUTES } from "@/data/templates"
import { generateSeedData } from "@/data/generator"
import { saveWizardAnswers, saveSeedData } from "@/lib/store"
import type { WizardAnswers, MovingWith, EmploymentType } from "@/types/database"

const PRIORITIES = [
  "Cost", "Safety", "Nightlife", "Family-friendly",
  "Public transport", "Walkability", "Coworking", "Weather", "Language barrier",
]

const MOVING_OPTIONS: { value: MovingWith; label: string }[] = [
  { value: "solo", label: "Solo" },
  { value: "partner", label: "With partner" },
  { value: "family", label: "With family" },
]

const EMPLOYMENT_OPTIONS: { value: EmploymentType; label: string }[] = [
  { value: "employed_remote", label: "Employed remotely" },
  { value: "freelancer", label: "Freelancer / Self-employed" },
  { value: "job_seeker", label: "Job seeker" },
  { value: "retired", label: "Retired" },
  { value: "student", label: "Student" },
]

export default function SetupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)

  const [people, setPeople] = useState<string[]>([""])
  const [movingWith, setMovingWith] = useState<MovingWith>("solo")
  const [currentCountry, setCurrentCountry] = useState("")
  const [currentCity, setCurrentCity] = useState("")
  const [destinationCountry, setDestinationCountry] = useState("")
  const [destinationCity, setDestinationCity] = useState("")

  const [visaType, setVisaType] = useState("")
  const [nationalities, setNationalities] = useState<string[]>([""])
  const [employmentType, setEmploymentType] = useState<EmploymentType>("employed_remote")
  const [estimatedMonthlyIncome, setEstimatedMonthlyIncome] = useState(0)
  const [incomeCurrency, setIncomeCurrency] = useState("USD")

  const [targetRentBudget, setTargetRentBudget] = useState(0)
  const [budgetCurrency, setBudgetCurrency] = useState("EUR")
  const [savingsAvailable, setSavingsAvailable] = useState(0)
  const [targetMoveDate, setTargetMoveDate] = useState("")

  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([])

  function addPerson() {
    if (people.length < 4) setPeople([...people, ""])
  }

  function removePerson(idx: number) {
    if (people.length > 1) setPeople(people.filter((_, i) => i !== idx))
  }

  function updatePerson(idx: number, name: string) {
    const updated = [...people]
    updated[idx] = name
    setPeople(updated)
  }

  function addNationality() {
    if (nationalities.length < 4) setNationalities([...nationalities, ""])
  }

  function updateNationality(idx: number, val: string) {
    const updated = [...nationalities]
    updated[idx] = val
    setNationalities(updated)
  }

  function togglePriority(p: string) {
    if (selectedPriorities.includes(p)) {
      setSelectedPriorities(selectedPriorities.filter((x) => x !== p))
    } else {
      setSelectedPriorities([...selectedPriorities, p])
    }
  }

  function selectRoute(country: string, visa: string) {
    setDestinationCountry(country)
    setVisaType(visa)
  }

  function handleFinish() {
    const answers: WizardAnswers = {
      people: people.filter((p) => p.trim()),
      movingWith,
      currentCountry,
      currentCity,
      destinationCountry,
      destinationCity,
      visaType,
      nationalities: nationalities.filter((n) => n.trim()),
      employmentType,
      estimatedMonthlyIncome,
      incomeCurrency,
      targetRentBudget,
      budgetCurrency,
      savingsAvailable,
      targetMoveDate,
      priorities: selectedPriorities,
    }

    saveWizardAnswers(answers)
    const seed = generateSeedData(answers)
    saveSeedData(seed)
    router.push("/")
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">ReloTracker Setup</h1>
          <p className="text-slate-400 mt-2">
            Step {step} of 4 — {step === 1 ? "Who's moving?" : step === 2 ? "Visa & Legal" : step === 3 ? "Budget & Timeline" : "Priorities"}
          </p>
          <div className="flex gap-2 justify-center mt-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-2 w-16 rounded-full transition-colors ${s <= step ? "bg-blue-500" : "bg-slate-700"}`}
              />
            ))}
          </div>
        </div>

        {step === 1 && (
          <Card className="border-slate-800 bg-slate-900 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white">Who is moving?</CardTitle>
              <CardDescription className="text-slate-400">Add up to 4 people</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-slate-300">People relocating</Label>
                {people.map((person, idx) => (
                  <div key={idx} className="flex gap-2">
                    <Input
                      placeholder={`Person ${idx + 1} name`}
                      value={person}
                      onChange={(e) => updatePerson(idx, e.target.value)}
                      className="bg-slate-800 border-slate-700 text-white"
                    />
                    {people.length > 1 && (
                      <Button variant="ghost" onClick={() => removePerson(idx)} className="text-slate-400 hover:text-red-400 shrink-0">
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
                {people.length < 4 && (
                  <Button variant="outline" onClick={addPerson} className="border-slate-700 text-slate-300">
                    + Add person
                  </Button>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Moving arrangement</Label>
                <div className="flex gap-2 flex-wrap">
                  {MOVING_OPTIONS.map((opt) => (
                    <Badge
                      key={opt.value}
                      variant={movingWith === opt.value ? "default" : "outline"}
                      className={`cursor-pointer px-4 py-2 text-sm ${movingWith === opt.value ? "bg-blue-600 text-white" : "border-slate-600 text-slate-300 hover:bg-slate-800"}`}
                      onClick={() => setMovingWith(opt.value)}
                    >
                      {opt.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Current country</Label>
                  <Input value={currentCountry} onChange={(e) => setCurrentCountry(e.target.value)} placeholder="e.g. United Kingdom" className="bg-slate-800 border-slate-700 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Current city</Label>
                  <Input value={currentCity} onChange={(e) => setCurrentCity(e.target.value)} placeholder="e.g. London" className="bg-slate-800 border-slate-700 text-white" />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-slate-300">Destination (or pick a popular route)</Label>
                <div className="flex gap-2 flex-wrap">
                  {POPULAR_ROUTES.map((route) => (
                    <Badge
                      key={route.label}
                      variant={destinationCountry === route.country && visaType === route.visa ? "default" : "outline"}
                      className={`cursor-pointer px-3 py-1.5 text-xs ${destinationCountry === route.country && visaType === route.visa ? "bg-blue-600 text-white" : "border-slate-600 text-slate-300 hover:bg-slate-800"}`}
                      onClick={() => selectRoute(route.country, route.visa)}
                    >
                      {route.label}
                    </Badge>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">Destination country</Label>
                    <Input value={destinationCountry} onChange={(e) => setDestinationCountry(e.target.value)} placeholder="e.g. Portugal" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Destination city</Label>
                    <Input value={destinationCity} onChange={(e) => setDestinationCity(e.target.value)} placeholder="e.g. Lisbon" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card className="border-slate-800 bg-slate-900 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white">Visa & Legal</CardTitle>
              <CardDescription className="text-slate-400">Tell us about your situation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-slate-300">Visa type (if known)</Label>
                <Input value={visaType} onChange={(e) => setVisaType(e.target.value)} placeholder='e.g. D8 Digital Nomad, or "not sure yet"' className="bg-slate-800 border-slate-700 text-white" />
              </div>

              <div className="space-y-3">
                <Label className="text-slate-300">Nationality/nationalities</Label>
                {nationalities.map((nat, idx) => (
                  <Input
                    key={idx}
                    placeholder={`Nationality ${idx + 1}`}
                    value={nat}
                    onChange={(e) => updateNationality(idx, e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                ))}
                {nationalities.length < 4 && (
                  <Button variant="outline" onClick={addNationality} className="border-slate-700 text-slate-300">
                    + Add nationality
                  </Button>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Employment type</Label>
                <div className="flex gap-2 flex-wrap">
                  {EMPLOYMENT_OPTIONS.map((opt) => (
                    <Badge
                      key={opt.value}
                      variant={employmentType === opt.value ? "default" : "outline"}
                      className={`cursor-pointer px-3 py-2 text-xs ${employmentType === opt.value ? "bg-blue-600 text-white" : "border-slate-600 text-slate-300 hover:bg-slate-800"}`}
                      onClick={() => setEmploymentType(opt.value)}
                    >
                      {opt.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Monthly income (estimate)</Label>
                  <Input type="number" value={estimatedMonthlyIncome || ""} onChange={(e) => setEstimatedMonthlyIncome(Number(e.target.value))} placeholder="0" className="bg-slate-800 border-slate-700 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Income currency</Label>
                  <Input value={incomeCurrency} onChange={(e) => setIncomeCurrency(e.target.value)} placeholder="USD" className="bg-slate-800 border-slate-700 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card className="border-slate-800 bg-slate-900 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white">Budget & Timeline</CardTitle>
              <CardDescription className="text-slate-400">Set your financial targets</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Target monthly rent</Label>
                  <Input type="number" value={targetRentBudget || ""} onChange={(e) => setTargetRentBudget(Number(e.target.value))} placeholder="1200" className="bg-slate-800 border-slate-700 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Budget currency</Label>
                  <Input value={budgetCurrency} onChange={(e) => setBudgetCurrency(e.target.value)} placeholder="EUR" className="bg-slate-800 border-slate-700 text-white" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Savings available for the move</Label>
                <Input type="number" value={savingsAvailable || ""} onChange={(e) => setSavingsAvailable(Number(e.target.value))} placeholder="10000" className="bg-slate-800 border-slate-700 text-white" />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Target move date</Label>
                <Input type="date" value={targetMoveDate} onChange={(e) => setTargetMoveDate(e.target.value)} className="bg-slate-800 border-slate-700 text-white" />
                <p className="text-xs text-slate-500">Leave empty if flexible</p>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 4 && (
          <Card className="border-slate-800 bg-slate-900 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white">What matters most?</CardTitle>
              <CardDescription className="text-slate-400">Select your top priorities (click to toggle)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 flex-wrap">
                {PRIORITIES.map((p) => (
                  <Badge
                    key={p}
                    variant={selectedPriorities.includes(p) ? "default" : "outline"}
                    className={`cursor-pointer px-4 py-2.5 text-sm ${selectedPriorities.includes(p) ? "bg-blue-600 text-white" : "border-slate-600 text-slate-300 hover:bg-slate-800"}`}
                    onClick={() => togglePriority(p)}
                  >
                    {selectedPriorities.includes(p) && (
                      <span className="mr-1.5 font-bold">{selectedPriorities.indexOf(p) + 1}.</span>
                    )}
                    {p}
                  </Badge>
                ))}
              </div>
              {selectedPriorities.length > 0 && (
                <p className="text-xs text-slate-500 mt-4">
                  Order: {selectedPriorities.join(" > ")}
                </p>
              )}
            </CardContent>
          </Card>
        )}

        <div className="flex justify-between mt-6">
          <Button
            variant="ghost"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="text-slate-300"
          >
            Back
          </Button>
          {step < 4 ? (
            <Button onClick={() => setStep(step + 1)} className="bg-blue-600 hover:bg-blue-500 text-white">
              Next
            </Button>
          ) : (
            <Button onClick={handleFinish} className="bg-green-600 hover:bg-green-500 text-white">
              Generate Dashboard
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
