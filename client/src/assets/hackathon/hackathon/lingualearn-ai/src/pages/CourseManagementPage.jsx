import { useState } from 'react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { useAppStore } from '../hooks/useAppStore'

export default function CourseManagementPage() {
  const { courses, addCourse } = useAppStore()
  const [form, setForm] = useState({
    title: '',
    level: 'Beginner',
    modules: 1,
    videos: 0,
    readings: 0,
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return
    addCourse({
      ...form,
      modules: Number(form.modules),
      videos: Number(form.videos),
      readings: Number(form.readings),
    })
    setForm({ title: '', level: 'Beginner', modules: 1, videos: 0, readings: 0 })
  }

  return (
    <div className="space-y-5">
      <Card title="Course Management" subtitle="Upload syllabus, modules, videos, and readings">
        <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-2">
          <input
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-sm"
            placeholder="Course title"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          />
          <select
            value={form.level}
            onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-sm"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <input
            type="number"
            min="1"
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-sm"
            placeholder="Modules"
            value={form.modules}
            onChange={(e) => setForm((p) => ({ ...p, modules: e.target.value }))}
          />
          <input
            type="number"
            min="0"
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-sm"
            placeholder="Videos"
            value={form.videos}
            onChange={(e) => setForm((p) => ({ ...p, videos: e.target.value }))}
          />
          <input
            type="number"
            min="0"
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-sm"
            placeholder="Readings"
            value={form.readings}
            onChange={(e) => setForm((p) => ({ ...p, readings: e.target.value }))}
          />
          <label className="rounded-xl border border-dashed border-white/30 bg-slate-900/40 px-3 py-2 text-sm text-slate-200">
            Upload syllabus/media (placeholder)
            <input type="file" className="mt-2 block w-full text-xs" />
          </label>
          <div className="md:col-span-2">
            <Button type="submit">Create Course</Button>
          </div>
        </form>
      </Card>

      <Card title="Published Courses">
        <div className="space-y-3">
          {courses.map((course) => (
            <div key={course.id} className="rounded-xl bg-slate-900/40 p-4">
              <p className="font-semibold text-white">{course.title}</p>
              <p className="text-sm text-slate-300">
                {course.level} · {course.modules} modules · {course.videos} videos · {course.readings} readings
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
