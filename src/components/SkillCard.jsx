function SkillCard({ name, category, level, status }) {
  return (
    <div className="skill-card">
      <h3>{name}</h3>
      <p><strong>Category:</strong> {category}</p>
      <p><strong>Level:</strong> {level}</p>
      <p className={`status-badge ${status.toLowerCase()}`}>
        {status}
      </p>
    </div>
  );
}

export default SkillCard;