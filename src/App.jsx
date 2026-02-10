import './App.css'

function Header({surname}){
  return (
    <header className="App-header">
      <h1>{surname}</h1>
    </header>
  );
}

function Box({subjectCode}){
  return (
    <div className="box">{subjectCode}</div>
  );
}

function App() {
  return (
    <div className="App">
      <Header surname="ALEJOS"/>
      <Box subjectCode="CPEITEL"/>
    </div>
  );
}

export default App