import Number from './Number'
import Button from './Button'
import Description from './Description'
import {useState} from 'react'


const info = [
  {
    id:1,
    tittle: 'React is the library for web and native user interfaces.', 
    description: 'React components receive data and return what should appear on the screen. You can pass them new data in response to an interaction, like when the user types into an input. React will then update the screen to match the new data.'
  },
  {
    id:2,
    tittle: 'React can use standard web APIs to keep your UI responsive even in the middle of rendering.', 
    description: 'Frameworks that implement it let you fetch data in asynchronous components that run on the server or even during the build. Read data from a file or a database, and pass it down to your interactive components.'
  },
  {
    id:3,
    tittle: 'React is also an architecture.', 
    description: 'React lets you build both web apps and native apps using the same skills. It leans upon each platform’s unique strengths to let your interfaces feel just right on every platform.'
  }
]

function PreviousNext() {

  const [isStep, setIsStep] = useState(0);

  const handleNext = ()=>{
    setIsStep((prev)=>{
      return prev >=info.length-1 ? 0 : prev +1;
      })
  }

  const handlePrevious=()=>{
    setIsStep((prev)=> {
      return prev <1 ? info.length-1 : prev -1
    })
  }


  return (
    <div className='content'>
        <div className='nums'>
          {info.map((_, index)=>{
            return <Number className='num' key={index} num={index} isStep={isStep} setIsStep={setIsStep} />
          })}
        </div>
        <div className='description'>
          <Description info = {info.at(isStep)}/>
         
        </div>
        <div className='btns'>
            <Button onClick={handlePrevious} className='btn-prev'>Previous</Button>
            <Button onClick= {handleNext} className='btn-next'>Next</Button>
        </div>
    </div>
  )
}

export default PreviousNext
