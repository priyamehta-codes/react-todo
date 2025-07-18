import { useState } from 'react'
import TodoItem from './components/TodoItem'

type Todo = {
  id: number
  text: string
  done: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')

  function addTodo() {
    if (!text.trim()) return
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
  }

  function toggle(id: number) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function remove(id: number) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  return (
    <div className="app">
      <h1>todos</h1>
      <div className="input-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="what needs doing?"
        />
        <button onClick={addTodo}>add</button>
      </div>
      <ul>
        {todos.map((t) => (
          <TodoItem
            key={t.id}
            text={t.text}
            done={t.done}
            onToggle={() => toggle(t.id)}
            onDelete={() => remove(t.id)}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
