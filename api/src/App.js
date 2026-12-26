import UserList from "./UserList";
import "./App.css";

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>User Directory</h1>
        <p>Fetched with Axios and React hooks</p>
      </header>
      <UserList />
    </main>
  );
}

export default App;