function AboutPage() {
  return (
    <div>
      <h1>About this Todo App</h1>
      <section>
        <h2>Features</h2>
        <ul>
          <li>Create, view, and manage todos</li>
          <li>Mark todos as completed</li>
          <li>Filter todos using URL search parameters</li>
          <li>Protected routes for authenticated users</li>
          <li>Login-based access control</li>
        </ul>
      </section>
      <section>
        <h2>Technologies Used</h2>
        <ul>
          <lli>React</lli>
          <li>React Router</li>
          <li>Vite</li>
          <li>Context API</li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;
