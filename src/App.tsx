import { useState } from 'react'

type Todo = {
  id: number
  text: string
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')

  function addTodo() {
    if (!text.trim()) return
    setTodos([...todos, { id: Date.now(), text: text.trim() }])
    setText('')
  }

  return (
    <div className="app">
      <h1>todos</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="what needs doing?"
      />
      <button onClick={addTodo}>add</button>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>{t.text}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
