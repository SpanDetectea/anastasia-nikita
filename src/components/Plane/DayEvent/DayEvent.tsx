import "./DayEvent.scss";
import rings from "../../../assets/images/rings.png";
import church from "../../../assets/images/church.png";
const event = [
  {
    image: church,
    desc: "Сбор в ЗАГСе",
    time: "14:20",
  },
  {
    image: rings,
    desc: "Начало церемонии",
    time: "14:40",
  }
];
const DayEvent = () => {
  return (
    <div className="dayEvent">
      {event.map((item, index) => (
        <div className="dayEvent__event" key={index}>
          <img src={item.image} alt="" className="dayEvent__event__image" />
          <div className="dayEvent__event__description">
            <div>{item.desc}</div>
            <div>{item.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DayEvent;
