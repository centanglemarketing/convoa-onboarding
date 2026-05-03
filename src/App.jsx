import { useState } from 'react'
import OnboardingWizard from './components/onboarding/OnboardingWizard'
import Dashboard from './components/dashboard/Dashboard'

export default function App() {
  const [screen, setScreen] = useState('onboarding')
  const [wizardState, setWizardState] = useState(null)

  function handleDashboard(state) {
    setWizardState(state)
    setScreen('dashboard')
  }

  if (screen === 'dashboard') return <Dashboard state={wizardState} />
  return <OnboardingWizard onDashboard={handleDashboard} />
}
