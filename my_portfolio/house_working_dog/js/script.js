//---------------------------------------------------------------
//▼ヒーロービジュアルの切り替え
//配列でファイルパスを用意する
const mainImages = [
  'img/hero_visual_01.webp',
  'img/hero_visual_02.webp',
  'img/hero_visual_03.webp',
  'img/hero_visual_04.webp',
];

//要素を取得する
const topImage = document.querySelector('.hero_visual img');
//インデックス番号を変数として用意する・中身を数秒ごとに切り替えていく為letを使用（インデックス番号がマックスから超えようとしたら元に戻るように）
let imageIndex = 0;
//関数を用意する
function updateImage() {
  //（関数の中での行動パターン1）要素にclass（is_fadeOut）を与える
  topImage.classList.add('is_fadeOut');
  //指定した時間（ミリ秒単位）が経過した後に、一度だけ関数やコードを実行するためのメソッ（以下の処理内容を何秒待ってスタートするのか）

  setTimeout(() => {
    //（関数の中での行動パターン2）インデックス番号を１増やす
    imageIndex++;
    //（関数の中での行動パターン3）if文（インデックス番号が最大値を超えようとしたら、ゼロにもどす）
    if (imageIndex >= mainImages.length) {
      imageIndex = 0;
    }
    //（関数の中での行動パターン4）画像のファイルパスを差し替える
    topImage.src = mainImages[imageIndex];
    //（関数の中での行動パターン5）要素からclass（is_fadeOut）を削除する
    topImage.classList.remove('is_fadeOut');
  }, 800);
}

//指定した時間（ミリ秒）の間隔で関数やコードを繰り返し実行するためのメソッド（インターバルが何秒必要か）
setInterval(() => {
  updateImage();
}, 4000);

//---------------------------------------------------------------
//▼タブの切り替え

//要素を取得する
const tabs = document.querySelectorAll('.tab_wrapper .tab');
const tabLine = document.querySelector('.tab_wrapper .tab_line');
const tabContents = document.querySelectorAll('.about_dog .tab_content');

//ループ処理（for文）：命令文が重複するのを防ぐ
//i:0か1（クリックされたタブのみ）しか入っていない
for (let i = 0; i < tabs.length; i++) {

  //クリックイベント
  tabs[i].addEventListener('click', () => {

    //全てのtabからclass（.current）を削除する
    //classを与えるだけだと両方表示されてしまう為、classを与える前にclassを削除するという命令を事前にかけておく。
    //j,k:0.1両方入っている
    for (let j = 0; j < tabs.length; j++) {
      tabs[j].classList.remove('current');
    }

    //全てのtabContentからclass（show）を削除する
    for (let k = 0; k < tabContents.length; k++) {
      tabContents[k].classList.remove('show');
    }

    //class（.current）(.show)を与える
    tabs[i].classList.add('current');
    tabContents[i].classList.add('show');

    //タブラインを移動させる(.styleを行えばcssを書かなくてもJSでコントロールできる)
    tabLine.style.transform = `translateX(${350 * i}px)`;
  });
}

//---------------------------------------------------------------
//▼フェードアップ

//1⃣要素を取得する
const element = document.querySelector('.about_important');
//2⃣スクロールイベント（scrollするのはブラウザの為『window』オブジェクトで記入する
window.addEventListener('scroll', () => {
  //3⃣要素の位置情報を取得する
  const rect = element.getBoundingClientRect();
  //4⃣要素の上端の情報を取り出す
  const top = rect.top;
  //5⃣要素の下端の情報を取り出す
  const bottom = rect.bottom;
  //6⃣if文で判定する
  //要素の上端がモニターの下端に入った時(window.innerHeight:自分が今使っているモニターの高さを自動的に取得してくれる)
  //要素の下端がモニターの上端に入った時
  if (top < window.innerHeight - 300 && bottom > 0) {
    //7⃣要素にclassを与える
    element.classList.add('fadeUp');
  }
});

//---------------------------------------------------------------
//▼ギャラリー

//▼サムネイルのどれかを選択したら、メインに画像が変わる仕様
//配列データを用意する
const images = [
  'img/gallery_01_m.webp',
  'img/gallery_02_m.webp',
  'img/gallery_03_m.webp',
  'img/gallery_04_m.webp',
  'img/gallery_05_m.webp'
];
//要素を取得する・複数ある時は『querySelectorAll』
const mainImage = document.querySelector('.gallery_main_image img');
const thumbs = document.querySelectorAll('.gallery_thumbs li');

//インデックス番号を変数に設定する
let galleryIndex = 0;

//サムネイルのループ処理（for文）：どれをクリックしても動くように
//i:慣習的にインデックスのiを使っているだけで自身で使いやすい変数名があれば何でもOK
for (let i = 0; i < thumbs.length; i++) {
  //クリックイベントを追加する
  thumbs[i].addEventListener('click', () => {
    galleryIndex = i;
    changeImage();
  });
};

//関数を作る（重複する命令をまとめる為に関数が必要かつ最適）
function changeImage() {
  //if文（インデックス番号が最大値を超えようとしたら、ゼロに戻す）
  //if文（インデックス番号がゼロより小さくなろうとしたら、最大値に戻す）・lengthだけだと値が１大きくなってしまう為、-1をする。そうすることでインデックス番号がどれだけ増えても勝手にlength番号との差である１を引いてくれる。
  if (galleryIndex >= images.length) {
    galleryIndex = 0;
  } else if (galleryIndex < 0) {
    galleryIndex = images.length - 1;
  }

  //リセット処理(全ての要素からclassカレントをとる)
  for (let i = 0; i < thumbs.length; i++) {
    thumbs[i].classList.remove('current');
  }

  //配列からインデックス番目の画像を表示する・サムネイルのi番目にclassを与える
  mainImage.src = images[galleryIndex];
  thumbs[galleryIndex].classList.add('current');
}


//「次に進む」ボタン
const nextBtn = document.querySelector('.next_btn');
//クリックイベントを追加
nextBtn.addEventListener('click', () => {
  //インデックス番号を１増やす
  galleryIndex++;
  changeImage();
});

//「前に戻る」ボタン
const preBtn = document.querySelector('.pre_btn');
//クリックイベントを追加
preBtn.addEventListener('click', () => {
  //インデックス番号を１減らす
  galleryIndex--;
  changeImage();
});

//----------------------------------------------------------------
//▼よくあるお問い合わせ｜アコーディオンメニュー

//要素を取得する
const quesTexts = document.querySelectorAll('.ques_text');
const spins = document.querySelectorAll('.ques_text dd span');
const ansTexts = document.querySelectorAll('.ans_text');

//ループ処理（for文）
for (let i = 0; i < quesTexts.length; i++) {

  //クリックイベントを追加
  quesTexts[i].addEventListener('click', () => {

    //開閉状態を確認する(true/false)
    const isOpen = ansTexts[i].classList.contains('open');

    //リセット処理・全ての質問文からclass（spin）を削除する
    for (let j = 0; j < quesTexts.length; j++) {
      spins[j].classList.remove('spin');
    }
    //リセット処理・全ての回答文の高さをゼロに戻す
    for (let k = 0; k < ansTexts.length; k++) {
      ansTexts[k].style.height = 0;
      ansTexts[k].style.paddingTop = 0;
      ansTexts[k].style.paddingBottom = 0;
      ansTexts[k].classList.remove('open');
    }

    //isOpenがfalse（！）の状態であったら・・・
    if (!isOpen) {
    //クリックされた質問文に対してclass（spin）を与える
    spins[i].classList.add('spin');

      //開いた状態を示すclass（open）をansTextに与える
      ansTexts[i].classList.add('open');

      //ansTextの高さを測定する(cssを動かす)・scrollHeight：クリックした対象の高さを図る
      const ansHeight = ansTexts[i].scrollHeight;
      //ansTextsに対して測定した高さを代入する＝高さを0から文字分の広さ(ansHeight)に戻す・${}:式展開
      ansTexts[i].style.height = `${ansHeight + 16}px`;
      ansTexts[i].style.paddingTop = `16px`;
      ansTexts[i].style.paddingBottom = `16px`;
    }
  });
}








  //----------------------------------------------------------------
  //▼最新の西暦を表示する

  //1⃣要素を取得する
  const thisYear = document.querySelector('#thisYear');
  //2⃣最新の日時情報を取得する(newDate関数)
  const now = new Date();
  //3⃣その中から西暦年を取り出す(newDate関数は時差まで細かく書き出される為、『getFullYear』で年だけを取得する)
  const year = now.getFullYear();
  //もしyear（今年）が2026と等しかったら
  if (year === 2026) {
    thisYear.textContent = year;  //true:要素に西暦年を出力する
  }
  //もしyear（今年）が2026より大きかったら（来年以降だったら）
  else if (year > 2026) {
    thisYear.textContent = `2026-${year}`;
    //``(バッククォート):テンプレートリテラル
  }
  //4⃣要素に西暦年を出力する(変数yearの内容を変数thisYearに書き込んでくださいという命令)thisYear.textContent = year;

  //---------------------------------------------------------------
