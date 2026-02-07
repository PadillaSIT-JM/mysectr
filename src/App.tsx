import './App.css'
import Header from './Header'
import Student from './Student'
import Footer from './Footer'
import Button from './Button'

function App() {
  const handleSave=() => alert ("Saved!")
  const handleCancel = () => alert ("Cancelled!")
 
  return (
    <>
    <Header/>
    <Student name = "Ash" course="BSIT - 1" age={15}/>
    <Student name = "Sushi" course="BSIT - 2" age={17}/>
    <Student name = "Love" course="BSIT - 3" age={28}/>
    <Button label = "Save" onClick = {handleSave}/>
    <Button label = "Cancel" onClick = {handleCancel}/>
    <Footer/>
    </>
  )
}

export default App
