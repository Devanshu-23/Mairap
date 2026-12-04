import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"

function App() {
  return (
    <div className="flex">
      {/* <h1>MAIRAP</h1>
      <p>Your music. Your story.</p> */}
      <Sidebar />
      <main className="flex-1">
        <Header title="MAIRAP" description="Your music. Your story."></Header>
        <Dashboard />
      </main>
    </div>
  )
}

export default App