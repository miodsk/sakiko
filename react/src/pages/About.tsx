export default function About() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-gray-900">About</h1>
      <p className="text-gray-600">This project was scaffolded with:</p>
      <ul className="list-disc list-inside text-gray-600 space-y-1">
        <li>Vite + React 19 + TypeScript</li>
        <li>Tailwind CSS v4</li>
        <li>Zustand v5</li>
        <li>React Router v7</li>
      </ul>
    </div>
  )
}
