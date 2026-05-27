"use client"

import React from "react"
import type { SeedData, WizardAnswers } from "@/types/database"

// ─── State Shape ─────────────────────────────────────────────────────────────

export interface TrackerState {
  taskStatus: Record<string, { completed: boolean; status: string }>
  savingsAmounts: Record<string, number>
  docStatus: Record<string, string>
  notes: Record<string, string>
  lastUpdated: string
}

export const STORAGE_KEY = "rt-state"
export const WIZARD_KEY = "rt-wizard"
export const SEED_KEY = "rt-seed"

export const DEFAULT_STATE: TrackerState = {
  taskStatus: {},
  savingsAmounts: {},
  docStatus: {},
  notes: {},
  lastUpdated: new Date().toISOString(),
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function loadFromStorage(): TrackerState {
  if (typeof window === "undefined") return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<TrackerState>
    return {
      taskStatus: parsed.taskStatus ?? {},
      savingsAmounts: parsed.savingsAmounts ?? {},
      docStatus: parsed.docStatus ?? {},
      notes: parsed.notes ?? {},
      lastUpdated: parsed.lastUpdated ?? new Date().toISOString(),
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function saveToStorage(state: TrackerState): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // quota exceeded or private browsing
  }
}

export function loadWizardAnswers(): WizardAnswers | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(WIZARD_KEY)
    if (!raw) return null
    return JSON.parse(raw) as WizardAnswers
  } catch {
    return null
  }
}

export function saveWizardAnswers(answers: WizardAnswers): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(WIZARD_KEY, JSON.stringify(answers))
  } catch {
    // quota exceeded
  }
}

export function loadSeedData(): SeedData | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(SEED_KEY)
    if (!raw) return null
    return JSON.parse(raw) as SeedData
  } catch {
    return null
  }
}

export function saveSeedData(seed: SeedData): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(SEED_KEY, JSON.stringify(seed))
  } catch {
    // quota exceeded
  }
}

export function hasCompletedSetup(): boolean {
  if (typeof window === "undefined") return false
  return window.localStorage.getItem(WIZARD_KEY) !== null && window.localStorage.getItem(SEED_KEY) !== null
}

// ─── Context ─────────────────────────────────────────────────────────────────

export interface StoreContextValue {
  state: TrackerState
  seed: SeedData | null
  wizard: WizardAnswers | null
  setTaskStatus: (id: string, completed: boolean, status: string) => void
  setSavingsAmount: (id: string, amount: number) => void
  setDocStatus: (id: string, status: string) => void
  setNote: (id: string, note: string) => void
  clearAll: () => void
}

export const StoreContext = React.createContext<StoreContextValue | null>(null)

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useStore(): StoreContextValue {
  const ctx = React.useContext(StoreContext)
  if (!ctx) {
    throw new Error("useStore must be used inside <StoreProvider>")
  }
  return ctx
}
