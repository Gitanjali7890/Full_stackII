import PostComposer from './components/PostComposer.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <span className="app-mark">◎</span>
          <div>
            <h1>Composer</h1>
            <p>One message, tuned for every feed.</p>
          </div>
        </div>
      </header>
      <main className="app-main">
        <PostComposer />
      </main>
    </div>
  )
}