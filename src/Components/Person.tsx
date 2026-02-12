interface Props{
    name:string
    age:number
}

const Person = (props:Props) => {
  return (
    <div>
      {props.name}  
  
    </div>
  )
}

export default Person
