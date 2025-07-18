type Props = {
  text: string
  done: boolean
  onToggle: () => void
  onDelete: () => void
}

function TodoItem({ text, done, onToggle, onDelete }: Props) {
  return (
    <li className={done ? 'done' : ''}>
      <input type="checkbox" checked={done} onChange={onToggle} />
      <span>{text}</span>
      <button className="del" onClick={onDelete}>x</button>
    </li>
  )
}

export default TodoItem
