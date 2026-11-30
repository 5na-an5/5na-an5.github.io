//----------------------
//表示する画像ランクをランダムに抽出する
//----------------------

//配列を用意する
const ssrImages = [
    'img/ssr_01.webp',
    'img/ssr_02.webp',
    'img/ssr_03.webp'
];

const srImages = [
    'img/sr_01.webp',
    'img/sr_02.webp',
    'img/sr_03.webp',
    'img/sr_04.webp',
    'img/sr_05.webp',
    'img/sr_06.webp'
];

const rImages = [
    'img/r_01.webp',
    'img/r_02.webp',
    'img/r_03.webp',
    'img/r_04.webp',
    'img/r_05.webp',
    'img/r_06.webp',
    'img/r_07.webp',
    'img/r_08.webp',
    'img/r_09.webp'
];

//要素を取得する・どこからでも読めるグローバル変数
const reelStrips = document.querySelectorAll('.reel_strip');
const showImages = document.querySelectorAll('.reel_strip img');
const btn = document.querySelector('#button');
const showCount = document.querySelector('#showCount');
const showScore = document.querySelector('#showScore');

//残り回数を変数にする（初期値は10回）・毎回変わる為let：裏側
let count = 1;
//残り回数を表示する：ユーザー側
showCount.textContent = count;

//スコア合計を変数にする（初期値は0）：裏側
let score = 0;
//スコア合計を表示する：ユーザー側
showScore.textContent = score;


//クリックイベントを追加する
btn.addEventListener('click', () => {

    //クリックされた瞬間ボタン機能を一時停止する
    btn.disabled = true;

    //残り回数を1回減らす・count -= 1;でも同じ意味
    showCount.classList.add('anime');
    count--;
    //残り回数を表示する
    showCount.textContent = count;


    //if文（ボタンの表記が『リトライ』だったら
    if (btn.textContent === 'リトライ') {

        //関数を呼び出す
        resetGame();

        //ここでJSの処理を一旦終了させる
        return;
    };


    //----------------------
    //リールを元の位置に戻す
    //---------------------
    for (let i = 0; i < reelStrips.length; i++) {
        //リールのtransitionを解除する
        reelStrips[i].style.transition = 'none';

        //リールの位置をtransform:translateY(0)に戻す
        reelStrips[i].style.transform = 'translateY(0)';
    }

    //-------------------------------------
    //ガチャランクをランダムに抽出する
    //-------------------------------------
    resultImage = selectGacha();

    //-------------------------------------
    //リール用のダミー画像を作成する
    //-------------------------------------
    createDummy(resultImage);

    //ボタン停止状態を解除
    setTimeout(() => {

        showCount.classList.remove('anime');

        //スコア合計を表示する・toLocaleString()は数字を3桁ごとにカンマ区切りにするメソッド
        showScore.textContent = score.toLocaleString();

        //残り回数がゼロになったら
        //ボタンの表記を『リトライ』に変更
        if (count === 0) {
            btn.textContent = 'リトライ';
            btn.classList.add('retry');
        }

        btn.disabled = false;
    }, 1000);

});

// btn.classList.add(retry);

//----------------------
//最新の西暦年を表示する
//----------------------
//要素を取得する
const thisYear = document.querySelector('#thisYear');

//パソコンから最新の日時情報を取得する
const date = new Date();

//最新の西暦年を取り出す
const now = date.getFullYear();

//要素に西暦年を反映させる
thisYear.textContent = now;



//----------------------
//関数｜リトライだった時の処理
//----------------------
function resetGame() {
    //残り回数を10回に戻す（上が裏、下がユーザー側）
    count = 10;
    showCount.textContent = count;
    //スコア合計を0点に戻す（上が裏、下がユーザー側）
    score = 0;
    showScore.textContent = score;

    //ループ処理（for文）
    for (let i = 0; i < showImages.length; i++) {
        //画像を初期画像（ガチャガチャbox）に戻す
        // showImages[i].src = 'img/gacha.webp';
        reelStrips[i].innerHTML = '<img src = "img/gacha.webp" alt = ガチャガチャ画像 >';
        reelStrips[i].style.transition = 'none';
        reelStrips[i].style.transform = 'translateY(0)';
    }

    //ボタンの表記を『ガチャを引く』に戻す
    btn.textContent = 'ガチャを引く';

    //classretryを削除する
    btn.classList.remove('retry');

    //ボタン停止状態を解除
    btn.disabled = false;
}

//----------------------
//関数｜ガチャランクの抽出
//----------------------
function selectGacha() {

    //ガチャ画像を保存するグローバル変数を用意
    let resultImage = [];

    //ループ処理をする（画像3つ分）
    for (let i = 0; i < showImages.length; i++) {

        //ランダム値（1~100）まで生成する.数字を扱う為Mathは必須
        const random = Math.floor(Math.random() * 100 + 1);

        //if文で画像ランクを判定する
        //1~20までだったらSSRを表示する
        if (random <= 20) {
            //表示する画像をランダムに抽出/* ssrImages.length=3でも同じ意味（将来的に数の変更があった場合に手直ししなければいけない為、柔軟に対応できるlengthが最適
            const ssrIndex = Math.floor(Math.random() * ssrImages.length)
            //画像を表示する・直上にあるグローバル変数にプッシュして入れる
            resultImage.push(ssrImages[ssrIndex]);
            //スコア合計に加算する(⁼だと意味が『代入する』なので加点されない・また++だと1ずつ加算になる為、今回は不向き)
            score += 1000;

            //21~50だったらSRを表示する
        } else if (random <= 50) {
            //表示する画像をランダムに抽出
            const srIndex = Math.floor(Math.random() * srImages.length)
            //画像を表示する
            resultImage.push(srImages[srIndex]);
            score += 100;

            //51~100だったらRを表示する,1~50以外のものは全てRの為、ifは不要
        } else {
            //表示する画像をランダムに抽出
            const rIndex = Math.floor(Math.random() * rImages.length);
            //画像を表示する
            resultImage.push(rImages[rIndex]);
            score += 10;
        }
    }
    return resultImage;
}

//----------------------
//関数｜ダミー画像の作成
//----------------------
function createDummy(resultImage) {
    //3つある配列を１つにまとめる・配列の中に配列を入れる場合は中身のみを取得する為に...を入れる必要がある
    const allImages = [...ssrImages, ...srImages, ...rImages];

    //ループ処理する（３つの画像分）
    for (let i = 0; i < reelStrips.length; i++) {

        //リセット処理（ダミー画像を一旦削除）・.textContentと働きが似ているが、テキストは文字列として働いてしまう為、今回は適さない。
        reelStrips[i].innerHTML = '';

        //ループ処理（画像を作る×10回)・｛｝内は10回繰り返してほしい作業
        for (let j = 0; j < 10; j++) {
            //ダミー画像をランダムに抽出する・random()x18と書いても結果は同じだが、将来的に画像が増えた時に自動的に取得できるように数字で記入せず変数を入れる。
            const dummyRandom = Math.floor(Math.random() * allImages.length);

            //imgタグを新規に作成する（creatElement（））
            const dummyImg = document.createElement('img');

            //imgタグyのsrc属性にダミー画像のファイルパスを書き込む
            dummyImg.src = allImages[dummyRandom];

            //imgタグをHTML構造の中に差し込む
            reelStrips[i].appendChild(dummyImg);
        }


        //-----------------------------
        //最終決定用のガチャ画像を表示する
        //-----------------------------
        //imgタグを新規に作成する
        const finalImg = document.createElement('img');

        //imgタグのsrc属性に最終決定用のガチャ画像のファイルパスを書き込む
        finalImg.src = resultImage[i];

        //imgタグをHTML構造の中に差し込む
        reelStrips[i].appendChild(finalImg);


        //----------------------------
        //リールを巻きあげる
        //---------------------------
        //リセット処理と衝突しないように、巻き上げ処理を0.05秒遅延させる
        setTimeout(() => {
            //JSで該当の要素にtransitionを付加する（アニメーション・どのくらいの速度でリールの動かすのか）・cubic-bizier()：ブレーキがかかったような動き、easeとは逆の動き
            reelStrips[i].style.transition = 'transform 1s cubic-bezier(0.1,0.8,0.2,1)';
            //JSで該当の要素にtransformを付加する（アニメーション・リールの長さをドンピシャで動かす）
            reelStrips[i].style.transform = 'translateY(-90.9%)';
        }, 50);

    }
}

