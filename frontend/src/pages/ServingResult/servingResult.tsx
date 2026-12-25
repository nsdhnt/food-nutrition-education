import styles from "./servingResult.module.css";

import { Link } from "react-router";

import surprisedBear from "../../assets/surprisedBear.png";
import calciumIcon from "../../assets/calciumIcon.png";
// import playBtnArrow from "../../assets/playBtnArrow.png";

function ServingResult() {
  return (
    <>
    <div className={styles.requestArea}>
      <p className={styles.charaWrap}>
        <img src={surprisedBear} alt="くま" />
      </p>
      <div className={styles.orderList}>
        <div className={styles.evaluation}>
          <p>よくできました！</p>
        </div>
        <div className={styles.serifCard}>
          <p className={styles.name}>じがこ</p>
          <p className={styles.serif}>
            ありがとう！さっぱりしてておいしい！<br></br>これであしたも がんばれそう！
          </p>
        </div>
        <div className={styles.orderMemo}>
          <h2>ちゅうもんメモ</h2>
          <div className={styles.nutrition}>

            <div className={styles.gaugeBox}>
              <div className={styles.gaugeLabel}>
                <p className={styles.nutriName}>
                  <span><img src={calciumIcon} alt="カルシウム" /></span>
                  カルシウム
                </p>
                <p className={`
                  ${styles.clearLabel} 
                  `}>ぴったり！</p>
              </div>
              <div className={styles.gauge}>
                <div
                  className={styles.gaugeFill}
                  style={{width: `${(14 / 14) * 100}%`}}>
                </div>
              </div>
            </div>

            <div className={styles.gaugeBox}>
              <div className={styles.gaugeLabel}>
                <p className={styles.nutriName}>
                  <span><img src={calciumIcon} alt="カルシウム" /></span>
                  カルシウム
                </p>
                <p className={`
                  ${styles.clearLabel} 
                  `}>ぴったり！</p>
              </div>
              <div className={styles.gauge}>
                <div
                  className={styles.gaugeFill}
                  style={{width: `${(14 / 14) * 100}%`}}>
                </div>
              </div>
            </div>

            <div className={styles.gaugeBox}>
              <div className={styles.gaugeLabel}>
                <p className={styles.nutriName}>
                  <span><img src={calciumIcon} alt="カルシウム" /></span>
                  カルシウム
                </p>
                <p className={`
                  ${styles.clearLabel} 
                  `}>ぴったり！</p>
              </div>
              <div className={styles.gauge}>
                <div
                  className={styles.gaugeFill}
                  style={{width: `${(14 / 14) * 100}%`}}>
                </div>
              </div>
            </div>

            
          </div>
        </div>
        <div className={styles.playBtn}>
          <Link to="/takeOrder" className={styles.link}>
            <button>
              もういちど
            </button>
          </Link>
          <Link to="/takeOrder" className={styles.link}>
            <button>
              つぎにすすむ
            </button>
          </Link>
        </div>
      </div>
    </div>
    <div className={styles.tableArea}>
    </div>
    </>
  );
}

export default ServingResult;