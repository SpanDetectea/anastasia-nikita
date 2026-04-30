import "./Contacs.scss";
import we from '../../assets/images/we.png'

const Contacs = () => {
  return (
    <div className="contacs">
      <h2>Контакты</h2>
      <p>
        Если у вас возникнут вопросы, вы всегда сможете позвонить одному из нас
      </p>
      <div className="contacs__wrapper">
        <div className="contacs__wrapper__info">
          <div className="contacs__wrapper__info__number">
            <div>Никита:</div>
            <div>+79114143493</div>
          </div>
        </div>
        {/* <div className="contacs__wrapper__we">
          <img src={we} alt="" className="contacs__wrapper__we__photo"/>
        </div> */}
        <div className="contacs__wrapper__info">
          <div className="contacs__wrapper__info__number">
            <div>Настя:</div>
            <div>+79814053879</div>
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Contacs;
