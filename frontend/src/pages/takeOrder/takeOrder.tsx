import styles from "../takeOrder/takeOrder.module.css";
import { Link } from "react-router";

import surprisedBear from "../../assets/surprisedBear.png";
import calciumIcon from "../../assets/calciumIcon.png";
import playBtnArrow from "../../assets/playBtnArrow.png";

export default function TakeOrder() {
  return(
    <>
    <div className={styles.requestArea}>
      <div className={styles.customerWrap}>
        <p className={styles.charaWrap}>
          <img src={surprisedBear} alt="くま" />
        </p>
        <div className={styles.tray}>
        </div>
      </div>
      <div className={styles.orderList}>
        <div className={styles.serifCard}>
          <p className={styles.name}>じがこ</p>
          <p className={styles.serif}>
            部活のあとでおなかぺこぺこ！<br></br>お野菜は苦手、さっぱりしたものがいいなぁ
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
              </div>
              <div className={styles.gauge}>
              </div>
            </div>

            <div className={styles.gaugeBox}>
              <div className={styles.gaugeLabel}>
                <p className={styles.nutriName}>
                  <span><img src={calciumIcon} alt="カルシウム" /></span>
                  カルシウム
                </p>
              </div>
              <div className={styles.gauge}>
              </div>
            </div>

            <div className={styles.gaugeBox}>
              <div className={styles.gaugeLabel}>
                <p className={styles.nutriName}>
                  <span><img src={calciumIcon} alt="カルシウム" /></span>
                  カルシウム
                </p>
              </div>
              <div className={styles.gauge}>
              </div>
            </div>

            
          </div>
        </div>
        <div className={styles.playBtn}>
          <Link to="/serving" className={styles.link}>
            <button>
                わたす
                <span><img src={playBtnArrow} alt="右矢印" /></span>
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