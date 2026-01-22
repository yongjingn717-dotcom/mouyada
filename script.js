const addBtn = document.getElementById('addBtn');
const titleInput = document.getElementById('inputTitle');
const descInput = document.getElementById('inputDesc');
const moneyInput = document.getElementById('inputMoney');
const importanceInput = document.getElementById('inputImportance');
const categorySelect = document.getElementById('categorySelect');
const cardContainer = document.getElementById('cardContainer');

// --- 文章生成用データ ---
const zodiacs = [
  { name: "牡羊座 ♈️", trait: "真っ直ぐな情熱大陸" },
  { name: "牡牛座 ♉️", trait: "丁寧なこっくりさん" },
  { name: "双子座 ♊️", trait: "傑作なリズム" },
  { name: "蟹座 ♋️", trait: "温かな思い槍衾ガイウス" },
  { name: "獅子座 ♌️", trait: "自信に満ちたキラキラワンダービームほーい" },
  { name: "乙女座 ♍️", trait: "鋭い鋭角力" },
  { name: "天秤座 ♎️", trait: "スマートなバラバラ解体ショー第６感" },
  { name: "蠍座 ♏️", trait: "底知れぬ課金の闇" },
  { name: "射手座 ♐️", trait: "自由な脱衣" },
  { name: "山羊座 ♑️", trait: "揺るぎない安部政権（故）" },
  { name: "水瓶座 ♒️", trait: "独創的なイデア" },
  { name: "魚座 ♓️", trait: "柔らかなっとう六法全書" }
];

const fortuneParts = {
  vibe: ["が運知を押し出します！", "を大切にすると道が粉砕骨折。", "が周囲に領域展開仙台エネルギー吸収観光するそうです。", "を信じて進むのが狂！", "が輝くタマタマ色違い（ポケモン）ゲットで素晴らしい一日になります。"],
  event: ["ふとした瞬間に幸運の女神様が体当たりしてきて、", "雷電将軍があなたの味方になってくれて、", "思わぬタイミングで天王星が自転し、", "過去の努力が実体をもって現れ始め、", "新しい発見があなたのイマジナリーフレンドを地雷化させて、"],
  result: ["すべてがスムージーに進むでしょう。", "予想以上の成果に繋がりますにょん！", "心がブニュッと軽くなるはずでした。", "大きなメガ進化への五十歩百歩になります。", "魔力と魅力があふるる結果になります。"],
  advice: ["ラッキーパワ～は「金のちから」です！", "ちょっと良いドラッグ(合法）をキメてみて。", "背筋を伸ばして取り外して歩くと運気better！", "水の呼吸一の型をして宇宙galaxcyを見下しましょう。", "今日のラッキーアイテムはてめぇの朝イチのくそです。"]
};

// 文章生成関数
function generateDynamicMsg(zodiac) {
  const p = fortuneParts;
  const get = (arr) => arr[Math.floor(Math.random() * arr.length)];
  return `<strong>${zodiac.trait}</strong>${get(p.vibe)}<br>${get(p.event)}${get(p.result)}<br><span style="color:#d35400; font-size:0.85rem;">💡 ${get(p.advice)}</span>`;
}

// カード作成関数
function createCard(title, desc, category, money, importance) {
  const card = document.createElement('div');
  card.className = 'card';
  card.setAttribute('data-category', category);

  const stars = '★'.repeat(importance) + '☆'.repeat(5 - importance);
  const formattedMoney = new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(money || 0);

  card.innerHTML = `
    <button class="delete-btn">&times;</button>
    <div class="card-header">
      <span class="tag">${category}</span>
      <span class="importance">${stars}</span>
    </div>
    <h3>${title}</h3>
    <p>${desc}</p>
    <div style="color:#888; font-size:0.8rem; margin-top:5px;">予算: ${formattedMoney}</div>
    <div class="fortune-area">
      <button class="fortune-btn">✨ 今日の運勢を占う</button>
      <div class="fortune-result" style="display:none; background:#fff9e6; padding:12px; border-radius:8px; border-left:4px solid #f1c40f;"></div>
    </div>
  `;

  const fBtn = card.querySelector('.fortune-btn');
  const fResult = card.querySelector('.fortune-result');
  
  fBtn.addEventListener('click', () => {
    fBtn.style.display = 'none';
    const lucky = zodiacs[Math.floor(Math.random() * zodiacs.length)];
    fResult.style.display = 'block';
    fResult.innerHTML = `<b style="color:#e67e22;">【${lucky.name}】</b><br>${generateDynamicMsg(lucky)}`;
  });

  card.querySelector('.delete-btn').addEventListener('click', () => card.remove());
  cardContainer.prepend(card);
}

// ボタンイベント
addBtn.addEventListener('click', () => {
  if (titleInput.value.trim() === '') return alert('タイトルを入力してね！');
  createCard(titleInput.value, descInput.value, categorySelect.value, moneyInput.value, importanceInput.value);
  titleInput.value = ''; descInput.value = ''; moneyInput.value = '';
});

// フィルター
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.card').forEach(c => {
      c.style.display = (filter === 'all' || c.dataset.category === filter) ? 'flex' : 'none';
    });
  });
});

// 初期データ
createCard('サンプルタスク', 'ここをクリックして占ってみてね！', 'play', 1000, 3);