import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css';
import App from './App';

import StarRating from './StarRating'
import { useState } from 'react'

function Test() {
  const [movieRating, setMovieRating] = useState(0)
  return (
    <div>
      <StarRating color="blue" onSetRating={setMovieRating}/>
      <p>This movies was rated {movieRating} stars</p>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating maxRating={5} messages={['Terrible', 'Poor', 'Okay', 'Good', 'Excellent']} />
    <StarRating size={30} color="red" className="test" defaultRating={3} />
    <Test /> */}
  </React.StrictMode>
)
