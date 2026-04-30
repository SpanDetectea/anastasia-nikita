import "./Calendar.scss";

const Calendar = () => {
  return (
    <div className="calendar">
      <div className="container">
        <div className="Month">сентябрь</div>
        <div className="year">2026</div>
        <div className="time stripes">14:40</div>
        <div className="number">12</div>
        <div className="dayOfWeek stripes">Суббота</div>
      </div>
    </div>
  );
};

export default Calendar;
