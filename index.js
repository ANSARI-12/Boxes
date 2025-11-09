const Box = props => {
  //  Write your code here.
  const {className, name} = props
  return (
    <div className={className}>
      <h1>{name}</h1>
    </div>
  )
}

const element = (
  //  Write your code here.
  //  Write your code here.
  <div>
    <h1 className='heading'>Boxes</h1>
    <div className='container'>
      <Box className='Yellow' name='Small' />
      <Box className='Blue' name='Medium' />
      <Box className='Pink' name='Large' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
