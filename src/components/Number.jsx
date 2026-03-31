

function Number({num, isStep, setIsStep, className}) {
  return (
    <div className = {`${isStep === num ? 'active' : ''} ${className}`}
          onClick = {()=> setIsStep(num)}>{num+1}</div>
  )
}

export default Number