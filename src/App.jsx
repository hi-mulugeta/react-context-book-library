// In your App.js
import React from "react";
import { BookProvider } from "./context/BookProvider";
import { ThemeProvider } from "./context/ThemeProvider";
import Layout from "./components/layout/Layout";
import BookStats from "./components/books/BookStats";
import BookForm from "./components/books/BookForm";
import BookList from "./components/books/BookList";

function App() {
  return (
    <ThemeProvider>
      <BookProvider>
        <Layout>
          <div className="space-y-12">
            {/* Theme Demo Section */}

            {/* Stats Section */}
            <section>
              <BookStats />
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form Section */}
              <section className="lg:col-span-1">
                <BookForm />
              </section>

              {/* Book List Section */}
              <section className="lg:col-span-2">
                <BookList />
              </section>
            </div>
          </div>
        </Layout>
      </BookProvider>
    </ThemeProvider>
  );
}

export default App;
