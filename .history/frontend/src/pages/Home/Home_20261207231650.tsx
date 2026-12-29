import styles from "../Home/Home.module.css";


function Home() {
  return(
    <>
    <div className={styles.btn}>
      <div className={styles.home}></div>
      <div className={styles.setting}></div>
    </div>
    <div className={styles.choose}>
      <div>
        <div className={styles.bear}></div>
        <div className={styles.bearItems}>
          <div className={styles.apple}></div>
          <div className={styles.egg}></div>
          <div className={styles.rice}></div>
        </div>
      </div>
      <div className={styles.playDisplay}>
        <h1>こぐまのキッチン</h1>
        <div className={styles.play}>
          
          <section className={styles.give}>
            <h2>わたす</h2>
            <p>おきゃくさんに<br />
            たべもの「 3つ 」で、<br />
            えいようピッタリな<br />
            ごはんをわたそう！</p>
          </section>
          <section className={styles.cooking}>
            <h2>つくる</h2>
            <p>りょうりをつくると<br />
            レストランでだせる<br />
            たべものがふえるよ！</p>
          </section>
        </div>
        <section className={styles.illustratedBook}>
          <h2>ずかん</h2>
        </section>
      </div>
    </div>
    </>
  )
}

export default Home;