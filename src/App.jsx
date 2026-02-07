import './App.css'

function Header({surname}){
  return <h1>{surname}</h1>
}

function Box({subjectCode}){
  return <div id="rectangle">{subjectCode}</div>
}

function App() {
  const surname = "Theeanna Jether Alejos"
  const subjectCode = "CPEITEL"
  return (
    <div>
      <Header surname={surname}/>
      <Box subjectCode={subjectCode}/>
    </div>
  )
}

export default App