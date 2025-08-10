import { useState } from 'react'
import Header from './components/Header';
import Greeting from './components/Greeting';
import DisplayLike from './components/DisplayLike';
import SimpleCounter from './components/SimpleCounter';

// Main component
function HomePage() {
  // Menampilkan data seperti foreach
  const Hewans = ['Babi', 'Cicak', 'Kecoa'];
  const [likes, setLikes] = useState(0);

  function handleClick() {
    setLikes(likes + 1);
  }

  return (
    <>
      <Header name="Pa Dharma" />
      <Greeting />
      <Greeting name="Bakti" />
      <Greeting name="Situmorang" />
      <ul>
        {Hewans.map((hewan, i) => (
          <li key={i}>{hewan}</li>
        ))}
      </ul>
      <DisplayLike like={likes} />
      <button onClick={handleClick}>Like</button>

      <SimpleCounter />
    </>
  );
}

function App() {

  return(
    <HomePage/>
  )
  
}

export default App
