import React from "react";
import BookProvider from "./context/BookProvider";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import BookStats from "./components/BookStats";
import "./App.css";

function App() {
  return (
    // Wrap the entire app with BookProvider
    // Now all child components can access the book context
    <BookProvider>
      <div className="App">
        <header className="App-header">
          <h1>📚 My Book Library</h1>
          <p>Using React Context with Hooks</p>
        </header>

        <main className="main-content">
          <div className="left-panel">
            <BookStats />
            <BookForm />
          </div>

          <div className="right-panel">
            <BookList />
          </div>
        </main>

        <footer className="App-footer">
          <p>Context makes state management easy across components!</p>
        </footer>
      </div>
    </BookProvider>
  );
}

export default App;
