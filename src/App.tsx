import { useState, useEffect } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const appWindow = getCurrentWindow();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const daysInMonth = (date: Date): number => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date: Date): number => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day: number) => {
    setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
  };

  const renderCalendar = () => {
    const totalDays = daysInMonth(currentDate);
    const startDay = firstDayOfMonth(currentDate);
    const calendarDays = [];

    for (let i = 0; i < startDay; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    for (let day = 1; day <= totalDays; day++) {
      const isSelected = selectedDate.getDate() === day && selectedDate.getMonth() === currentDate.getMonth() && selectedDate.getFullYear() === currentDate.getFullYear();
      calendarDays.push(
        <div key={day} className={`calendar-day ${isSelected ? "selected" : ""}`} onClick={() => handleDateClick(day)}>
          {day}
        </div>
      );
    }

    return calendarDays;
  };

  return (
    <div className={`app ${theme}`}>
      <div data-tauri-drag-region className="header">
        <div className="header-left">
          <button onClick={handlePrevMonth}>&lt;</button>
          <h2>{currentDate.toLocaleString("default", { month: "long", year: "numeric" })}</h2>
          <button onClick={handleNextMonth}>&gt;</button>
        </div>
        <div className="header-right">
          <div className="theme-toggle" onClick={toggleTheme}>
            <div className={`toggle-button ${theme}`}></div>
          </div>
          <div className="window-controls">
            <button onClick={() => appWindow.minimize()}>−</button>
            <button onClick={() => appWindow.toggleMaximize()}>◻</button>
            <button onClick={() => appWindow.close()}>×</button>
          </div>
        </div>
      </div>
      <div className="calendar-grid">
        <div className="calendar-day-name">Sun</div>
        <div className="calendar-day-name">Mon</div>
        <div className="calendar-day-name">Tue</div>
        <div className="calendar-day-name">Wed</div>
        <div className="calendar-day-name">Thu</div>
        <div className="calendar-day-name">Fri</div>
        <div className="calendar-day-name">Sat</div>
        {renderCalendar()}
      </div>
    </div>
  );
}

export default App;