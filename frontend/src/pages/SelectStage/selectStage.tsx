import styles from "./selectStage.module.css";

import selectStageBtn from "../../assets/selectStageBtn.svg";
import tamagoyaki from "../../assets/tamagoyaki.svg";
import playBtn from "../../assets/playBtnArrow.svg";
import star from "../../assets/selectStage/star.svg";
import starEmpty from "../../assets/selectStage/starEmpty.svg";

function SelectStage() {
  return (
    <>
    <div className={styles.pageWrap}>

      <div className={styles.stageHeader}>
        <button className={styles.selectArrow}>
          <img src={selectStageBtn} alt="" />
        </button>
        <p className={styles.stageName}>
          ステージ２ 初めての料理
        </p>
        <button className={styles.selectArrow}>
          <img src={selectStageBtn} alt="" />
        </button>
      </div>

      <div className={styles.stageCard}>
        <div className={styles.stageItemWrap}>
          <div className={styles.stageItem}>
            <div>
              <p className={styles.new}>NEW!</p>
              <button>
                <img src={tamagoyaki} alt="卵焼き" />
              </button>
            </div>
            <p className={styles.stageNumber}>96</p>
            <div className={styles.stars}>
              <img src={star} alt="" />
              <img src={star} alt="" />
              <img src={starEmpty} alt="" />
            </div>
          </div>
        </div>
        <button className={styles.nextBtn}>
          <p>わたす</p>
          <img src={playBtn} alt="わたす" />
        </button>
      </div>

    </div>
    </>
  )
}

export default SelectStage;