function Header({ title, totalSkills }) {
  return (
    <header className="app-header">
      <h1>{title}</h1>
      <p>Total Skills Available: {totalSkills}</p>
    </header>
  );
}

export default Header;