type StudentProps = {
    name: string;
    course: string;
    age: number;
};

function Student({name, course, age}: StudentProps) {
    
 
  return (
    <>
    <p className="student-card">{name} - {course} - {age}</p>
    </>
  )
}

export default Student
