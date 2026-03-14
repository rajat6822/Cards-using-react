import './Cards.css'
import Card1 from '../card1/Card1'
import Card2 from '../card2/Card2'
import Card3 from '../card3/Card3'

const cards = () => {
  return (
    <div className='cards'>
        <Card1 />
        <Card2 />
        <Card3 />
    </div>
  )
}

export default cards