import "./App.css";

import Counter from "./components/Counter";
import ShowHide from "./components/ShowHide";
import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  return (
    <div className="container">
      <h1>React useState Assignment</h1>

      <Counter />

      <ShowHide />

      <ThemeSwitcher />
    </div>
  );
}

export default App;