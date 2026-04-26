import { useTranslation, Trans } from "react-i18next";
import style from "./home.module.css";
import logo from "../../assets/iasd-porto-logo.jpg"

function Home() {
  const { t } = useTranslation();
  return (
    <main>
      <section id="spacer"></section>
      <div className="ticks"></div>
      <section id="spacer"></section>
      <section id="center" className={style.cover}>
        <div className={style.hero}>
          <img src={logo} className={style.logo} alt="" />
        </div>
        <div>
          <h2 className={style.welcome_message}>
            <Trans t={t} i18nKey="welcome_message" />
          </h2>
        </div>
      </section>
      <section id="spacer"></section>
    </main>
  );
}

export default Home;