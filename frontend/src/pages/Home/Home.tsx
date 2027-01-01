import styles from "../Home/Home.module.css";
import playIcon from "../../assets/playIcon.png";
import Bear from "../../assets/Art/Bear.png";
import bookIcon from "../../assets/bookIcon.png";
import homeBtn from "../../assets/homeBtn.png";
import settingBtn from "../../assets/settingBtn.png";
import apple from "../../assets/Illust/apple.svg";
import tamagoyaki from "../../assets/Illust/tamagoyaki.svg";
import rice from "../../assets/Illust/rice.svg";
import counter from "../../assets/counter.png";

function Home() {
  return(
    <>
    <div className={styles.pageWrap}>
      <div className={styles.btn}>
        <div className={styles.home}><img src={homeBtn} alt="" /></div>
        <div className={styles.setting}><img src={settingBtn} alt="" /></div>
      </div>
      <div className={styles.choose}>
        <div className={styles.bearSpace}>
          <div className={styles.bear}><img src={Bear} alt="" /></div>
          {/* <div className={styles.apple}><img src={apple} alt="" /></div>
          <div className={styles.egg}><img src={tamagoyaki} alt="" /></div>
          <div className={styles.rice}><img src={rice} alt="" /></div> */}
        </div>
        <div className={styles.playDisplay}>
          <div className={styles.logo}>こぐまのキッチン</div>
          <div className={styles.play}>
            <section className={styles.give}>
              <h2><span><img src={playIcon} alt="" /></span>わたす</h2>
              <p>おきゃくさんに<br />
              たべもの「 3つ 」で、<br />
              えいようピッタリな<br />
              ごはんをわたそう！</p>
            </section>
            <section className={styles.cooking}>
              <h2><span><img src={playIcon} alt="" /></span>つくる</h2>
              <p>りょうりをつくると<br />
              レストランでだせる<br />
              たべものがふえるよ！</p>
            </section>
          </div>
          <section className={styles.illustratedBook}>
            <h2><span><img src={bookIcon} alt="" /></span>ずかん</h2>
          </section>
        </div>
      </div>
      <div className={styles.counterWrap}>
        <img src={counter} className={styles.counter} alt="" />
        <img src={apple} className={styles.apple} alt="" />
        <img src={tamagoyaki} className={styles.tamagoyaki} alt="" />
        <img src={rice} className={styles.rice} alt="" />
      </div>
    </div>
    </>
  )
}

export default Home;