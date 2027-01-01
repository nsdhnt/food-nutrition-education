import styles from "../Serving/serving.module.css";
import { useState } from "react";

import guideIcon from "../../assets/guideIcon.svg";
import chara from "../../assets/chara.png";
// import tray from "../../assets/tray.png";
import serifArrow from "../../assets/serifArrow.png";
import calciumIcon from "../../assets/calciumIcon.png";

// 食材のアイコン
import bananaIcon from "../../assets/banana.png";
import appleIcon from "../../assets/apple.png";
import orangeIcon from "../../assets/orange.png";
import yogurtIcon from "../../assets/yogurt.png";
import milkIcon from "../../assets/milk.png";
import cheeseIcon from "../../assets/cheese.png";
import tomatoIcon from "../../assets/tomato.png";
import { useNavigate } from "react-router";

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

function TakeOrder() {
  const navigate = useNavigate();

  const [selectedFoods, setSelectedFoods] = useState<SelectedFood[]>([]);
  console.log(selectedFoods);
  
  // お皿の配列
  const plates = [0, 1, 2];

  // 食材のデータ
  const foods = [
    {
      id: 1, 
      name: "バナナ",
      image: bananaIcon,
      nutrition: {
        calcium: 0,
        vitaminC: 1
      }
    },
    {
      id: 2, 
      name: "りんご",
      image: appleIcon,
      nutrition: {
        calcium: 0,
        vitaminC: 2
      }
    },
    {
      id: 3, 
      name: "みかん",
      image: orangeIcon,
      nutrition: {
        calcium: 0,
        vitaminC: 5
      }
    },
    {
      id: 4, 
      name: "ヨーグルト",
      image: yogurtIcon,
      nutrition: {
        calcium: 4,
        vitaminC: 0
      }
    },
    {
      id: 5, 
      name: "牛乳",
      image: milkIcon,
      nutrition: {
        calcium: 5,
        vitaminC: 0
      }
    },
    {
      id: 6, 
      name: "チーズ",
      image: cheeseIcon,
      nutrition: {
        calcium: 5,
        vitaminC: 0
      }
    },
    {
      id: 7, 
      name: "トマト",
      image: tomatoIcon,
      nutrition: {
        calcium: 0,
        vitaminC: 3
      }
    },
    // {
    //   id: 8, 
    //   name: "トマト",
    //   nutrition: {
    //     calcium: 0,
    //     vitaminC: 3
    //   }
    // },
    // {
    //   id: 9, 
    //   name: "トマト",
    //   nutrition: {
    //     calcium: 0,
    //     vitaminC: 3
    //   }
    // },
  ];
  // console.log(foods);

  
  // カルシウムの栄養値
  const totalCalcium = selectedFoods.reduce(
    (sum, food) => sum + food.nutrition.calcium,
    0
  );
  
  // ビタミンCの栄養値
  const totalVitaminC = selectedFoods.reduce(
    (sum, food) => sum + food.nutrition.vitaminC,
    0
  );

  // 栄養のデータ
  const nutritions: Array<Nutrition> = [
    {
      name: "カルシウム",
      icon: calciumIcon,
      total: totalCalcium,
      color: "#66B0E2",
    },
    {
      name: "ビタミンC",
      icon: calciumIcon,
      total: totalVitaminC,
      color: "#F2AD1D",
    },
  ];

  // 食材を追加
  function addFood(food: SelectedFood) {
    if (selectedFoods.length < 3 && !selectedFoods.some((item) => item.id === food.id)) {
      setSelectedFoods((prev) => [...prev, food]);
    }
  }

  // 食材を削除
  function removeFood(id: number) {
    setSelectedFoods((prev) => 
      prev.filter((food) => food.id !== id)
    );
  }

  function toggleFood(food: SelectedFood) {
    // console.log(foods);
    if(selectedFoods.some((selectedFood) => selectedFood.id === food.id)) {
      // console.log(food);
      removeFood(food.id);
    } else {
      addFood(food);
    }
  }


  function handleTake() {
    if(selectedFoods.length !== 3) {
      console.log("3つ選んでね!");
      return;
    }

    // 選択された食材の栄養値
    // const nutritionTotals = [
    //   totalCalcium,
    //   totalVitaminC
    // ];
    const nutritionTotals = nutritions.map(
      (nutrition) => nutrition.total
    );

    const clearedNutrition = nutritionTotals.filter(
      (value) => 4 <= value && value <= 9
    )

    let rating = 1;

    if(clearedNutrition.length === nutritionTotals.length) {
      rating = 3;
    } else if(clearedNutrition.length > 0) {
      rating = 2;
    }

    console.log(rating);

    navigate("/servingResult", {
      state: {
        selectedFoods: selectedFoods,
        nutritions: nutritions,
        rating: rating
      }
    });
  }


  const [activeTab, setActivetab] = useState<string>("food");

  function changeTab(tabName: string) {
    setActivetab(tabName);
    console.log(activeTab);
    
  }

  const [showGuide, setShowGuide] = useState<boolean>(true);

  function hideGuide() {
    setShowGuide(false);
  }
  
  return (
    <>
      {showGuide === true && (
        <div 
          className={`${styles.guide}`}
          onClick={hideGuide}
        >
          <div>
            <p><img src={guideIcon} alt="ガイドアイコン" /></p>
            <p>たべものをえらんで<br></br>トレーまでもっていこう！</p>
          </div>
          <p>画面タップでスタート</p>
        </div>
      )}
      <div className={styles.customerArea}>
        <p className={styles.charaWrap}>
          <img src={chara} alt="くま" />
        </p>
        {/* <p className={styles.haveTray}>
          <img src={tray} alt="トレー" />
        </p> */}
        <div className={styles.serifWrap}>
          <p className={styles.serifArrow}>
            <img src={serifArrow} alt="左矢印" />
          </p>
          <div className={styles.serifCard}>
            <div className={styles.profile}>
              <p className={styles.name}>じがこ</p>
              <p className={styles.goodFood}><span>とくい</span>さっぱりしたもの</p>
              <p className={styles.badFood}><span>にがて</span>やさい</p>
            </div>
            <p className={styles.serif}>チーズもばっちりだね！<br></br>はやくたべたいなぁ〜！！</p>
          </div>
        </div>
      </div>
      <div className={styles.servingArea}>
        <div className={styles.showResult}>
          <div className={styles.nutrition}>
            
            {nutritions.map((nutrition) => (
              <div className={styles.gaugeBox} key={nutrition.name}>
                <div className={styles.gaugeLabel}>
                  <p className={styles.nutriName}>
                    <span style={{backgroundColor: nutrition.color}}>
                      <img src={nutrition.icon} alt={nutrition.name} />
                    </span>
                    {nutrition.name}
                  </p>
                  {nutrition.total > 0 && (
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
                  )}
                </div>
                <div className={styles.gauge}>
                  <div
                    className={`
                      ${styles.gaugeFill}
                      ${nutrition.total < 4 || 9 < nutrition.total ? styles.notClear : ""}
                    `}
                    style={{
                      width: `${Math.min((nutrition.total / 14) * 100, 100)}%`, 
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
                {totalCalcium > 0 && (
                  <p className={styles.clearLabel}
                  >
                    {totalCalcium < 4 && (
                      <>すくない</>
                    )}
                    {4 <= totalCalcium && totalCalcium <= 9 && (
                      <>ぴったり！</>
                    )}
                    {9 < totalCalcium && (
                      <>おおい</>
                    )}
                  </p>
                )}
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
                  ビタミンC
                </p>
                <p className={`
                  ${styles.clearLabel} 
                  ${4 <= totalVitaminC && totalVitaminC <= 9 ? "" : styles.hidden}
                  `}>ぴったり！</p>
              </div>
              <div className={styles.gauge}>
                <div
                  className={styles.gaugeFill}
                  style={{width: `${(totalVitaminC / 14) * 100}%`}}>
                </div>
              </div>
            </div> */}

          </div>
          <div className={styles.trayWrap}>
            <div className={styles.tray}>
              {plates.map((index) => (
                <p 
                  key={index}
                  onClick={() => removeFood(selectedFoods[index]?.id)} 
                  className={`${styles.plate} ${selectedFoods.length >= index + 1 ? styles.active : ""}`}
                >
                  {selectedFoods[index] && (
                    <img src={selectedFoods[index].image} alt="" />
                  )}
                  {selectedFoods[index]?.name ?? "たべものを\nえらんでね"}
                </p>
              ))}
              {/* <p 
                onClick={() => removeFood(selectedFoods[0]?.id)} 
                className={`${styles.plate} ${selectedFoods.length >= 1 ? styles.active : ""}`}
              >
                {selectedFoods[0] && (
                  <img src={selectedFoods[0].image} alt="" />
                )}
                {selectedFoods[0]?.name ?? "たべものを\nえらんでね"}
              </p>
              <p 
                onClick={() => removeFood(selectedFoods[1]?.id)} 
                className={`${styles.plate} ${selectedFoods.length >= 2 ? styles.active : ""}`}
              >
                {selectedFoods[1] && (
                  <img src={selectedFoods[1].image} alt="" />
                )}
                {selectedFoods[1]?.name ?? "たべものを\nえらんでね"}
              </p>
              <p 
                onClick={() => removeFood(selectedFoods[2]?.id)} 
                className={`${styles.plate} ${selectedFoods.length >= 3 ? styles.active : ""}`}
              >
                {selectedFoods[2] && (
                  <img src={selectedFoods[2].image} alt="" />
                )}
                {selectedFoods[2]?.name ?? "たべものを\nえらんでね"}
              </p> */}
            </div>
            <div className={styles.complete}>
              <button 
                onClick={handleTake}
                className={selectedFoods.length === 3 ? styles.active : ""}
              >
                かんせい！
              </button>
            </div>
          </div>
        </div>
        <div className={styles.foodListWrap}>
          <div className={styles.tab}>
            <button 
              onClick={() => changeTab("food")} 
              className={activeTab === "food" ? styles.active : ""}
            >
              しょくひん
            </button>
            <button 
              onClick={() => changeTab("dish")} 
              className={activeTab === "dish" ? styles.active : ""}
            >
              りょうり
            </button>
          </div>
          <div className={styles.foodList}>
            <div className={styles.content}>
              {activeTab === "food" &&
                foods.map((food) => (
                  <button
                    onClick={() => {
                      // addFood(food);
                      toggleFood(food);
                    }}
                    className={`
                      ${styles.foodCard} 
                      ${selectedFoods.some((selectedFood) => selectedFood.id === food.id) ? styles.selected : ""}
                      `}
                    key={food.id}
                    draggable={true}
                  >
                    <img src={food.image} alt={food.name} />
                    <p>{food.name}</p>
                    <span><img src={calciumIcon} alt="カルシウム" /></span>
                  </button>
                ))
              }
              {activeTab === "dish" &&
                ""
              }
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TakeOrder