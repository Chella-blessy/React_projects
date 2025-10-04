import React, { useState } from "react";

// Sample data for the accordion
const accordionData = [
  { id: 1, title: "Section 1", content: "This is the content of Section 1." },
  { id: 2, title: "Section 2", content: "This is the content of Section 2." },
  { id: 3, title: "Section 3", content: "This is the content of Section 3." },
];

// Accordion Item Component
function AccordionItem({ item, isActive, onToggle }) {
  return (
    <div className="accordion-item">
      <div
        className="accordion-title"
        style={{ cursor: "pointer", padding: "10px", background: "#eee", borderBottom: "1px solid #ccc" }}
        onClick={() => onToggle(item.id)}
      >
        {item.title}
      </div>
      {isActive && (
        <div
          className="accordion-content"
          style={{ padding: "10px", background: "#f9f9f9", borderBottom: "1px solid #ccc" }}
        >
          {item.content}
        </div>
      )}
    </div>
  );
}

// Accordion Component
function Accordion() {
  const [activeId, setActiveId] = useState(null);

  const handleToggle = (id) => {
    setActiveId(prevId => (prevId === id ? null : id));
  };

  return (
    <div style={{ width: "400px", margin: "50px auto", border: "1px solid #ccc", borderRadius: "5px" }}>
      {accordionData.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isActive={item.id === activeId}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
}

export default Accordion;
