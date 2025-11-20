import './App.css'
import Screen from '../Screen/Screen.jsx';

const data = [
    {movie: 'The Matrix'           , rating: 8.9 ,actors: ['Neo', 'Trinity', 'Morpheus']},
    {movie: 'The Dark Knight'      , rating: 9.0 ,actors: ['ליאו', 'זרובבל', 'יששכר']},
    {movie: 'The Lord of the Rings', rating: 9.2 ,actors: ['גולום', 'הוביט','גנדלף','ברומור']},
    {movie: 'Harry Poter' , rating: 9.7, actors: ['daniel', 'ema' , 'ron']}
];

function App() {

  return (
    <>
        <div>
             <Screen data={data}></Screen>
        </div>

    </>
  )
}

export default App
