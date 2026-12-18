export function States({ items }) {
  if (!items.length) {
    return <p className="stats">Your list is empty. Start adding some items!</p>
  }
  const numItems = items.length
  const numPacked = items.filter((item) => item.packed).length
  const percentage = Math.round((numPacked / numItems) * 100)

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? 'You have packed all your items!'
          : `You have ${numItems} item on your list, and you already packed 
        ${numPacked} (${percentage}%)`}
      </em>
    </footer>
  )
}
