import logo from "./logo.svg";
import wix from "./wix.svg";
import tv from "./tv.svg";
import tel from "./tel.svg";
import img1 from "./img1.jpg";
import img2 from "./img2.jpg";
import icon from "./icon.png";
import iconspan from "./iconhamburger.png";
import "./App.css";

function App() {
  return (
    <div className="App">
      <section>
        <header>
          <img src={wix} alt="" />
          <div className="tv">
            <button className="btn1">
              <img width={"24px"} src={tv} alt="" />
            </button>
            <button>
              <img width={"14px"} src={tel} alt="" />
            </button>
          </div>
          <div className="text-container">
            <p>Нажмите Редактировать, чтобы создать свой сайт</p>
            <p>
              <a href="#">Подробнее</a>
            </p>
          </div>
          <button className="btn">Редактировать</button>
          <img className="span" width={"26px"} src={iconspan} alt="" />
        </header>
      </section>
      <section className="texcenter">
        <div className="container">
          <h1>Олег Марков</h1>
          <ul>
            <li>Главная</li>
            <li style={{ color: "rgb(157, 157, 158)" }}>Обо мне</li>
            <li style={{ color: "rgb(157, 157, 158)" }}>Связаться</li>
          </ul>
        </div>
      </section>
      <section className="images">
        <div className="container">
          <div className="left">
            <img src={img1} alt="" />
            <img src={img1} alt="" />
            <img src={img1} alt="" />
          </div>
          <div className="middle">
            <img src={img2} alt="" />
            <img src={img1} alt="" />
            <img src={img1} alt="" />
          </div>
          <div className="right">
            <img src={img1} alt="" />
            <img src={img1} alt="" />
            <img src={img1} alt="" />
          </div>
        </div>
      </section>
      <footer>
        <p>© 2035 Олег Марков. Сайт создан на <a href="#">Wix.com.</a></p>
        <div className="icons-container">
          <img src={icon} alt="" />
          <img src={icon} alt="" />
          <img src={icon} alt="" />
          <img src={icon} alt="" />
        </div>
      </footer>
    </div>
  );
}

export default App;
