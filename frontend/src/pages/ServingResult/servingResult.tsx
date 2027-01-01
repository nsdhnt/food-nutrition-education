import styles from "./servingResult.module.css";

import { Link } from "react-router";
import { useLocation } from "react-router";

import surprisedBear from "../../assets/surprisedBear.png";
import calciumIcon from "../../assets/calciumIcon.png";
// import playBtnArrow from "../../assets/playBtnArrow.png";
import star from "../../assets/servingResult/star.svg";
import starBig from "../../assets/servingResult/starBig.svg";
import starEmpty from "../../assets/servingResult/starEmpty.svg";
import starEmptyBig from "../../assets/servingResult/starEmptyBig.svg";

type SelectedFood = {
  id: number;
  name: string;
  image: string;
  nutrition: {
    calcium: number;
    vitaminC: number;
  };
};

type Nutrition = {
  name: string;
  icon: string;
  total: number;
  color: string;
};

type ResultState = {
  selectedFoods: SelectedFood[];
  nutritions: Nutrition[];
  rating: number;
};


function ServingResult() {
  const location = useLocation();

  const {
    selectedFoods,
    nutritions,
    rating
  }: ResultState = location.state;

  console.log(selectedFoods);

  const stars = [1, 3, 2];
  

  return (
    <>
    <div className={styles.requestArea}>
      <div className={styles.customerWrap}>
        <p className={styles.charaWrap}>
          <img src={surprisedBear} alt="くま" />
        </p>
        <div className={styles.tray}>
          {selectedFoods.map((food: SelectedFood) => (
            <img 
              key={food.id}
              src={food.image} 
              alt={food.name} 
            />
          ))}
        </div>
      </div>
      <div className={styles.orderList}>
        <div className={styles.evaluation}>
          <div className={styles.stars}>
            {stars.map((num) => (
              <img 
                key={num} 
                src={num === 3 ? 
                      num <= rating ? starBig : starEmptyBig : 
                      num <= rating ? star : starEmpty
                    } 
                alt="" 
              />
            ))}
          </div>
          {rating === 1 && (
            <p>もういちど...！！</p>
          )}
          {rating === 2 && (
            <p>もうすこし...！！</p>
          )}
          {rating === 3 && (
            <p>よくできました！</p>
          )}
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

            {nutritions.map((nutrition) => (
              <div className={styles.gaugeBox}>
                <div className={styles.gaugeLabel}>
                  <p className={styles.nutriName}>
                    <span style={{backgroundColor: nutrition.color}}>
                      <img src={calciumIcon} alt={nutrition.name} />
                    </span>
                    {nutrition.name}
                  </p>
                  <p className={`
                    ${styles.clearLabel} 
                    ${nutrition.total < 4 || 9 < nutrition.total ? styles.notClear : ""}
                    `}
                  >
                    {nutrition.total < 4 && (
                      <>すくない</>
                    )}
                    {4 <= nutrition.total && nutrition.total <= 9 && (
                      <>ぴったり！</>
                    )}
                    {9 < nutrition.total && (
                      <>おおい</>
                    )}
                  </p>
                </div>
                <div className={styles.gauge}>
                  <div
                    className={`
                      ${styles.gaugeFill}
                      ${nutrition.total < 4 || 9 < nutrition.total ? styles.notClear : ""}
                    `}
                    style={{
                      width: `${(nutrition.total / 14) * 100}%`,
                      backgroundColor: nutrition.color
                    }}>
                  </div>
                </div>
              </div>
            ))}
            {/* <div className={styles.gaugeBox}>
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
                  style={{width: `${(totalCalcium / 14) * 100}%`}}>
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
                  style={{width: `${(totalVitaminC / 14) * 100}%`}}>
                </div>
              </div>
            </div> */}

            {/* <div className={styles.gaugeBox}>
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
            </div> */}

            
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