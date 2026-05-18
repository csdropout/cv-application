import Page from "./Page.jsx";
import Header from "./Header.jsx";
import "./App.css";
import FormSidebar from "./FormSidebar.jsx";

export default App;

function App() {
  return (
    <div>
      <Header />
      <div className="main-content">
        <FormSidebar />
        <Page />
      </div>
    </div>
  );
}
