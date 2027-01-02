// fetch("https://food-ingredients.pons-llc.com/data/07107.json")
//   .then(response => response.json())
//   .then(data => {
//     // console.log(data.general);
//     // console.log(data.general["CHOCDF-"].value);
//     // console.log(data.general["FAT-"].value);
//     // console.log(data.general["PROT-"].value);

//     console.log(data.general["VITA_RAE"].value);
//     console.log(data.general["THIA"].value);
//     console.log(data.general["RIBF"].value);
//     console.log(data.general["VITC"].value);
//     console.log(data.general["VITD"].value);
//     console.log(data.general["CA"].value);
//     console.log(data.general["FE"].value);
//     console.log(data.general["K"].value);
//     console.log(data.general["MG"].value);
//   });


const foods = [
  { name: "ごはん", code: "01088" },
  { name: "食パン", code: "01026" },
  { name: "うどん", code: "01039" },
  { name: "じゃがいも", code: "02017" },
  { name: "さつまいも", code: "02006" },
  { name: "おもち", code: "01117" },
  { name: "バター", code: "14017" },
  { name: "アボカド", code: "07006" },
  { name: "アーモンド", code: "05040" },
  { name: "マヨネーズ", code: "17043" },
  { name: "くるみ", code: "05014" },
  { name: "オリーブオイル", code: "14001" },
  { name: "たまご", code: "12004" },
  { name: "鶏肉", code: "11220" },
  { name: "豚肉", code: "11127" },
  { name: "牛肉", code: "11077" },
  { name: "さけ", code: "10134" },
  { name: "豆腐", code: "04032" },
  { name: "納豆", code: "04046" },
  { name: "バナナ", code: "07107" },
  { name: "りんご", code: "07176" },
  { name: "みかん", code: "07027" },
  { name: "トマト", code: "06182" },
  { name: "にんじん", code: "06214" },
  { name: "ブロッコリー", code: "06263" },
  { name: "いちご", code: "07012" },
  { name: "ピーマン", code: "06245" },
  { name: "ヨーグルト", code: "13025" },
  { name: "牛乳", code: "13003" },
  { name: "チーズ", code: "13040" },
  { name: "しらす", code: "10445" },
  { name: "わかめ", code: "09041" },
  { name: "小松菜", code: "06086" },
];

async function getNutrition() {
  const results = [];

  for (const food of foods) {
    const response = await fetch(
      `https://food-ingredients.pons-llc.com/data/${food.code}.json`
    );

    if (!response.ok) {
      throw new Error(`${food.name}の取得に失敗しました`);
    }

    const data = await response.json();
    const g = data.general;

    results.push({
      ...food,
      nutrition: {
        carbohydrate: g["CHOCDF-"]?.value ?? null,
        fat: g["FAT-"]?.value ?? null,
        protein: g["PROT-"]?.value ?? null,
        vitamin: {
          vitaminA: g["VITA_RAE"]?.value ?? null,
          vitaminB1: g["THIA"]?.value ?? null,
          vitaminB2: g["RIBF"]?.value ?? null,
          vitaminC: g["VITC"]?.value ?? null,
          vitaminD: g["VITD"]?.value ?? null,
        },
        mineral: {
          calcium: g["CA"]?.value ?? null,
          iron: g["FE"]?.value ?? null,
          potassium: g["K"]?.value ?? null,
          magnesium: g["MG"]?.value ?? null,
        },
      },
    });

    console.log(`${food.name}：取得完了`);
  }

  return results;
}

getNutrition()
  .then(results => {
    console.log(JSON.stringify(results, null, 2));
  })
  .catch(console.error);