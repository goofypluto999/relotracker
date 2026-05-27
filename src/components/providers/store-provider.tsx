"use client"

import React from "react"
import {
  StoreContext,
  loadFromStorage,
  saveToStorage,
  loadSeedData,
  loadWizardAnswers,
  DEFAULT_STATE,
  type TrackerState,
} from "@/lib/store"
import type { SeedData, WizardAnswers } from "@/types/database"

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<TrackerState>(DEFAULT_STATE)
  const [seed, setSeed] = React.useState<SeedData | null>(null)
  const [wizard, setWizard] = React.useState<WizardAnswers | null>(null)
  const hydrated = React.useRef(false)

  React.useEffect(() => {
    if (hydrated.current) return
    hydrated.current = true
    setState(loadFromStorage())
    setSeed(loadSeedData())
    setWizard(loadWizardAnswers())
  }, [])

  React.useEffect(() => {
    if (!hydrated.current) return
    saveToStorage(state)
  }, [state])

  const setTaskStatus = React.useCallback(
    (id: string, completed: boolean, status: string) => {
      setState((prev) => ({
        ...prev,
        taskStatus: { ...prev.taskStatus, [id]: { completed, status } },
        lastUpdated: new Date().toISOString(),
      }))
    },
    []
  )

  const setSavingsAmount = React.useCallback(
    (id: string, amount: number) => {
      setState((prev) => ({
        ...prev,
        savingsAmounts: { ...prev.savingsAmounts, [id]: amount },
        lastUpdated: new Date().toISOString(),
      }))
    },
    []
  )

  const setDocStatus = React.useCallback(
    (id: string, status: string) => {
      setState((prev) => ({
        ...prev,
        docStatus: { ...prev.docStatus, [id]: status },
        lastUpdated: new Date().toISOString(),
      }))
    },
    []
  )

  const setNote = React.useCallback(
    (id: string, note: string) => {
      setState((prev) => ({
        ...prev,
        notes: { ...prev.notes, [id]: note },
        lastUpdated: new Date().toISOString(),
      }))
    },
    []
  )

  const clearAll = React.useCallback(() => {
    setState({ ...DEFAULT_STATE, lastUpdated: new Date().toISOString() })
  }, [])

  const value = React.useMemo(
    () => ({ state, seed, wizard, setTaskStatus, setSavingsAmount, setDocStatus, setNote, clearAll }),
    [state, seed, wizard, setTaskStatus, setSavingsAmount, setDocStatus, setNote, clearAll]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
