import Products from './nav/Products'
import Cards from './cards/Cards.jsx'
import './App.css'

const App = () => {
  return (
    <main className='main'>
      <Products />
      {Cards()}
    </main>
  )
}

export default App