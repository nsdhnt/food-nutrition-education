const foodNames = [
  // 炭水化物
  "めし", "食パン", "うどん",
  "じゃがいも", "さつまいも", "もち",

  // 脂質
  "バター", "アボカド", "アーモンド",
  "マヨネーズ", "くるみ", "オリーブ油",

  // たんぱく質
  "鶏卵", "にわとり", "ぶた",
  "うし", "さけ", "豆腐", "納豆",

  // ビタミン
  "バナナ", "りんご", "みかん", "トマト",
  "にんじん", "ブロッコリー", "いちご", "ピーマン",

  // ミネラル
  "ヨーグルト", "牛乳", "チーズ",
  "しらす", "わかめ", "こまつな"
];

fetch("https://food-ingredients.pons-llc.com/index.json")
  .then(response => response.json())
  .then(data => {
    foodNames.forEach(name => {
      const results = data.filter(food =>
        food.name.includes(name)
      );

      console.log(`\n【${name}】`);

      results.forEach(food => {
        console.log(food.code, food.name);
      });
    });
  });