import Card from '../components/ui/Card'
import { useAppStore } from '../hooks/useAppStore'

export default function AdminPage() {
  const { courses, role, language, preferences, moduleProgress } = useAppStore()

  return (
    <div className="space-y-5">
      <Card title="Administrator Control Center" subtitle="Manage platform-level visibility and operational insights">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl bg-slate-900/40 p-3">
            <p className="text-xs text-slate-300">Active role</p>
            <p className="text-lg font-semibold text-white">{role}</p>
          </div>
          <div className="rounded-xl bg-slate-900/40 p-3">
            <p className="text-xs text-slate-300">UI language</p>
            <p className="text-lg font-semibold text-white">{language}</p>
          </div>
          <div className="rounded-xl bg-slate-900/40 p-3">
            <p className="text-xs text-slate-300">Courses published</p>
            <p className="text-lg font-semibold text-white">{courses.length}</p>
          </div>
        </div>
      </Card>

      <Card title="Academic Preferences Snapshot">
        <ul className="space-y-2 text-sm text-slate-200">
          <li className="rounded-lg bg-slate-900/40 p-2">Native Language: {preferences.nativeLanguage}</li>
          <li className="rounded-lg bg-slate-900/40 p-2">Target Language: {preferences.targetLanguage}</li>
          <li className="rounded-lg bg-slate-900/40 p-2">Academic Level: {preferences.academicLevel}</li>
          <li className="rounded-lg bg-slate-900/40 p-2">Accessibility: {preferences.accessibilityNeeds}</li>
        </ul>
      </Card>

      <Card title="Module Completion Audit">
        <div className="space-y-2">
          {moduleProgress.map((module) => (
            <div key={module.id} className="rounded-lg bg-slate-900/40 p-3 text-sm text-slate-100">
              {module.title}: {module.completed ? 'Completed' : 'Pending'}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
