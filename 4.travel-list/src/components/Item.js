export function Item({ item, onDeleteItem, onToggleItem }) {
  return (
    <li>
      <input type="checkbox" checked={item.packed} onChange={() => onToggleItem(item.id)} />
      <span style={{ textDecoration: item.packed ? 'line-through' : '' }}>
        {item.quantity} {item.description}
      </span>
      <button style={{ color: 'red' }} onClick={() => onDeleteItem(item.id)}>
        X
      </button>
    </li>
  )
}
