import RandomJoke from "./ui/randomJoke";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src="/Logo.webp" alt="Carambar Project Logo" className="logo" />
        <h1>Carambar Project</h1>
      </header>
      <main>
        <RandomJoke />
      </main>
    </div>
  );
}

export default App;
