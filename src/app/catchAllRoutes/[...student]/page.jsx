

const page = ({params}) => {
  return (
    <div>
        Student name=first name:{params.student[0]} Lastname:{params.student[1]}
    </div>
  )
}

export default page