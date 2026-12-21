
// ==================================
// 1. 画面の設定
// ==================================

const profileScreen = document.getElementById("profileScreen");
const profileButton = document.getElementById("profileButton");

const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");

const questionScreen = document.getElementById("questionScreen");

// プロフィールを保存する変数
let profile = {};


// ==================================
// 2. 30問の質問
// ==================================

const questions = [
  "将来、結婚してみたいと思いますか？",
  "結婚している自分の姿を想像すると、楽しみな気持ちになりますか？",
  "好きな人と人生を一緒に歩んでいくことに憧れますか？",
  "結婚という選択肢を、自分の将来に残しておきたいと思いますか？",
  "結婚について考えたり、話を聞いたりすることに興味がありますか？",
  "いつか信頼できるパートナーと家庭を築くことに魅力を感じますか？",

  "パートナーと日々の出来事を共有する暮らしに魅力を感じますか？",
  "家事や生活のことを話し合い、協力し合う生活をしてみたいですか？",
  "パートナーと旅行や趣味などを一緒に楽しみたいですか？",
  "うれしいことや大変なことを、パートナーと分かち合える暮らしに憧れますか？",
  "一緒に食事をしたり、何気ない会話をしたりする日常を楽しそうだと思いますか？",
  "お互いを支え合いながら年齢を重ねていくことに魅力を感じますか？",

  "結婚するなら、お互いの考え方や価値観を尊重し合いたいですか？",
  "結婚しても、自分の時間や趣味を大切にできる関係が理想ですか？",
  "意見が違うときも、話し合って解決できる関係を築きたいですか？",
  "結婚相手とは、対等な立場で協力し合うことが大切だと思いますか？",
  "結婚するかどうかは、周囲ではなく自分の意思で決めたいですか？",
  "結婚しても、お互いの友人関係や個人の活動を尊重したいですか？",

  "結婚生活に不安があっても、相手と話し合いながら解決していけると思いますか？",
  "お金や家事の分担について、パートナーと相談して決めていけると思いますか？",
  "結婚後に生活が変わることにも、二人で工夫しながら対応できると思いますか？",
  "結婚に関する心配ごとは、信頼できる相手と話すことで軽くできると思いますか？",
  "理想どおりでないことがあっても、互いに歩み寄る関係を築きたいですか？",
  "結婚について分からないことがあれば、調べたり人の話を聞いたりしてみたいですか？",

  "将来どんなパートナーや関係を築きたいか、考えたことがありますか？",
  "結婚するなら、どのような暮らしをしたいか想像したことがありますか？",
  "結婚について、家族や友人など身近な人の考えを聞いてみたいですか？",
  "将来の自分にとって、結婚がどんな意味を持つのか考えてみたいですか？",
  "結婚する・しないにかかわらず、自分に合った幸せな暮らしを考えていきたいですか？",
  "今後、考え方が変わる可能性も含めて、自分の気持ちを大切にしたいですか？"
];


// ==================================
// 3. 点数の設定
// ==================================

const scores = [100, 75, 50, 25, 0];

let currentQuestion = 0;
let totalScore = 0;
let answers = [];


// ==================================
// 4. プロフィール入力
// ==================================

profileButton.addEventListener("click", function() {

  profile = {
    job: document.getElementById("job").value,
    age: document.getElementById("age").value,
    hobby: document.getElementById("hobby").value,
    gender: document.getElementById("gender").value
  };

  // 必須項目の確認
  if (!profile.job || !profile.age || !profile.gender) {
    alert("職業・年齢・性別を入力してください！");
    return;
  }

  // 年齢の確認
  const ageNumber = Number(profile.age);

  if (!Number.isInteger(ageNumber) || ageNumber < 1 || ageNumber > 120) {
    alert("年齢は1〜120の数字で入力してください！");
    return;
  }

  // プロフィール画面からスタート画面へ
  profileScreen.style.display = "none";
  startScreen.style.display = "block";

});


// ==================================
// 5. 診断スタート
// ==================================

startButton.addEventListener("click", function() {

  currentQuestion = 0;
  totalScore = 0;

  startScreen.style.display = "none";
  questionScreen.style.display = "block";

  showQuestion();

});


// ==================================
// 6. 質問を表示する
// ==================================

function showQuestion() {

  document.getElementById("questionNumber").textContent =
    "質問 " + (currentQuestion + 1) + " / " + questions.length;

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  document.getElementById("progressBar").style.setProperty("width", progress + "%", "important");

  document.getElementById("questionText").textContent =
    questions[currentQuestion];

}


// ==================================
// 7. 回答ボタンの設定
// ==================================

const answerButtons = document.querySelectorAll(".answerButton");

answerButtons.forEach(function(button, index) {

  button.addEventListener("click", function() {

    answers[currentQuestion] = scores[index];
    
    totalScore += scores[index];
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
      
      showQuestion();
      if (currentQuestion === 0) {
        backButton.style.display = "none";
      } else {
        backButton.style.display = "inline-block";
      }
    } else {
      
      // 30問終了後に結果を計算
      showResult();
      
    }

  });

});


// ==================================
// 8. 診断結果を表示する
// ==================================


function showResult() {

  const result = Math.round(totalScore / questions.length);
  
  // 結婚したい度によってタイプを決める
  let type = "";

  if (result >= 80) {
    type = "💍 結婚に前向きタイプ";
  } else if (result >= 60) {
    type = "🌸 ゆっくり結婚タイプ";
  } else if (result >= 40) {
    type = "🍀 自分の時間も大切タイプ";
  } else if (result >= 20) {
    type = "🌱 まだまだ自由タイプ";
  } else {
    type = "🕊️ 結婚にこだわらないタイプ";
  }

  // ランダムな4桁の番号を作る
  const randomNumber = Math.floor(Math.random() * 9000) + 1000;

  // ① 4桁の番号を表示
  questionScreen.innerHTML =
    "<h2>💍 診断終了！</h2>" +
    "<p>あなたの4桁の番号は...</p>" +
    "<h1 style='font-size: 45px; color: #d989ad;'>" + randomNumber + "</h1>" +
    "<p>この番号を覚えておいてください。</p>" +
    "<button id='nextButton'>次へ</button>";

  // ② 次へボタンを押したら入力画面へ
  document.getElementById("nextButton").addEventListener("click", function() {

    questionScreen.innerHTML =
      "<h2>番号を入力してください</h2>" +
      "<p>先ほど表示された4桁の番号を入力してください。</p>" +
      "<input type='text' id='numberInput' maxlength='4' inputmode='numeric' placeholder='4桁の番号'>" +
      "<br><br>" +
      "<button id='checkButton'>結果を見る</button>" +
      "<p id='errorMessage' style='color: red;'></p>";

    // ③ 入力された番号を確認
    document.getElementById("checkButton").addEventListener("click", function() {

      const inputNumber = document.getElementById("numberInput").value;

      if (inputNumber === String(randomNumber)) {

        // ④ 正しい番号なら診断結果を表示
        questionScreen.innerHTML =
          "<h2>💍 診断結果！</h2>" +
          "<p>あなたの結婚したい度は...</p>" +
          "<h1>" + result + "%</h1>" +
          "<h2>" + type + "</h2>" +
          "<hr>" +
          "<h2>あなたのプロフィール</h2>" +
          "<p>職業：" + escapeHTML(profile.job) + "</p>" +
          "<p>年齢：" + escapeHTML(profile.age) + "歳</p>" +
          "<p>趣味：" + escapeHTML(profile.hobby || "未入力") + "</p>" +
          "<p>性別：" + escapeHTML(profile.gender) + "</p>";

      } else {

        // 番号が違う場合
        document.getElementById("errorMessage").textContent =
          "番号が違います。もう一度確認してください。";

      }

    });

  });

}


// ==================================
// 9. 表示する文字の安全処理
// ==================================

function escapeHTML(value) {

  return String(value).replace(/[&<>"']/g, function(char) {

    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];

  });

}

// ==================================
// 10. 前の質問に戻る
// ==================================

const backButton = document.getElementById("backButton");

backButton.addEventListener("click", function() {

  if (currentQuestion > 0) {

    currentQuestion--;

    // 前の回答を取り消す
    totalScore -= answers[currentQuestion];

    // 回答記録を消す
    answers[currentQuestion] = undefined;

    showQuestion();

  }

});
