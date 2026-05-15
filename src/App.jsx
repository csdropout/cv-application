import Page from "./Page.jsx";
import Header from "./Header.jsx";
import "./App.css";
import Sidebar from "./Sidebar.jsx";

export default App;

function App() {
  return (
    <div>
      <Header />
      <div className="main-content">
        <Sidebar />
        <Page />
      </div>
    </div>
  );
}
