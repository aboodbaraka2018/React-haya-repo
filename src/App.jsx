import { useState } from "react";
import Header from "./components/Header";
import SkillCard from "./components/SkillCard";
import "./App.css";

// Part 6: إنشاء الـ Dataset الخاصة بالمشروع
const initialSkills = [
  { id: 1, name: "React JS", category: "Frontend", level: "Advanced", status: "Active" },
  { id: 2, name: "Python", category: "Backend", level: "Intermediate", status: "Active" },
  { id: 3, name: "PostgreSQL", category: "Database", level: "Intermediate", status: "Completed" },
  { id: 4, name: "FastAPI / Flask", category: "Backend", level: "Intermediate", status: "Active" },
  { id: 5, name: "CSS & Responsive Design", category: "Frontend", level: "Advanced", status: "Completed" }
];

function App() {
  // Part 9: استخدام State لتحديد التصنيف الحالي
  const [selectedCategory, setSelectedCategory] = useState("All");

  // تصفية البيانات بناءً على الـ State
  const filteredSkills = selectedCategory === "All"
    ? initialSkills
    : initialSkills.filter(skill => skill.category === selectedCategory);

  return (
    <div className="container">
      {/* تمرير Props لمكون الـ Header */}
      <Header title="Skills Dashboard" totalSkills={filteredSkills.length} />

      {/* Part 10: أزرار الأحداث والتفاعل (User Interaction) */}
      <div className="filter-buttons">
        <button 
          className={selectedCategory === "All" ? "active" : ""} 
          onClick={() => setSelectedCategory("All")}
        >
          All
        </button>
        <button 
          className={selectedCategory === "Frontend" ? "active" : ""} 
          onClick={() => setSelectedCategory("Frontend")}
        >
          Frontend
        </button>
        <button 
          className={selectedCategory === "Backend" ? "active" : ""} 
          onClick={() => setSelectedCategory("Backend")}
        >
          Backend
        </button>
        <button 
          className={selectedCategory === "Database" ? "active" : ""} 
          onClick={() => setSelectedCategory("Database")}
        >
          Database
        </button>
      </div>

      {/* Part 8: عرض البيانات ديناميكياً باستخدام .map() وتمرير الـ Props */}
      <div className="skills-grid">
        {filteredSkills.map((skill) => (
          <SkillCard
            key={skill.id}
            name={skill.name}
            category={skill.category}
            level={skill.level}
            status={skill.status}
          />
        ))}
      </div>
    </div>
  );
}

export default App;