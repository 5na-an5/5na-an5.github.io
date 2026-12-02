
const worksData = [
  {
    title: "MY PORTFOLIO｜側",
    image: "img/portfolio.webp",
    compLabel: "AI設計カンプ・自作グラフィック詳細",
    subImages: [
      {
        src: "img/portfolio_figma_comp.webp",
        caption: "Figma AIで作成したデザインカンプ全体図（方向性・余白設計のベース）"
      },
      {
        src: "img/portfolio_hero_art.webp",
        caption: "手書き書道「想」のベクター化＆9画筆順アニメーション用レイヤー構造（Illustrator）"
      }
    ],
    role: "Planning / UI Design / Graphic / Coding",
    period: "5 days",
    tools: "Figma / VS Code / GitHub Copilot / Illustrator / HTML / CSS / JavaScript",
    // url は HTML 側の .arrow-link[href] で管理
    specUrl: "",
    target: "採用担当者に経歴・強み・制作姿勢を短時間で把握してもらうこと。テンプレート感の強いAI生成サイトではなく、「私自身の個性」と「実務レベルの保守性・安全性」を両立させた構成を課題としました。",
    design: "まずFigma AIで「ネイビー×ゴールド×和紙」の世界観を探るカンプを作成し、構造・余白・設計ルールを指示書として整理した上でGitHub Copilotによるバイブコーディングで構築しました。さらに、ファーストビューの象徴となる書道「想」は自ら筆で書いた文字をIllustratorでベクター化・パス分割し、筆順通りに描画されるSVGアニメーションとして実装することで、AIの効率性と手仕事の温かみを融合させています。",
    learning: "AIに丸投げするのではなく、カンプと要件を言語化して指示を出すディレクション力と、生成されたコードのアクセシビリティや保守性を自らレビューする重要性を学びました。また、アナログの書道をWeb上の軽量なSVGアニメーションへ落とし込むワークフローも習得しました。"
  },
  {
    title: "エシカルブランド架空ECサイト『Lienature』",
    image: "img/lienature.webp",
    compLabel: "AI生成モックアップ（Gemini）",
    subImages: [
      {
        src: "img/lienature_mu.webp",
        caption: "Geminiで生成した初期モックアップ全体図（トーン＆マナー・セクション構成の叩き台）"
      }
    ],
    role: "Planning / Branding / UI Design / Coding",
    period: "6 weeks",
    tools: "Gemini / Figma / Photoshop / Illustrator / Adobe Firefly / HTML / CSS / JavaScript",
    url: "../lienature",
    specUrl: "docs/lienature_spec.pdf",
    target: "20代後半〜40代のウェルネス関心層をターゲットに、「自己犠牲のないサステナビリティ」をコンセプトに設定。理念への共感だけでなく、商品スペック・サイズ別価格・ストーリーを比較しながらストレスなく購入導線へ進めるEC体験の構築を課題としました。",
    design: "初期段階でGeminiにモックアップを生成してもらい全体の方向性を可視化した上で、授業で習得したセマンティックHTML、CSS Grid/subgridによる余白設計、Vanilla JSとlocalStorageを用いたカート状態同期・サイズ別価格連動・非同期カテゴリ絞り込みを実装しました。また、公開ポートフォリオとしての安全性を考慮し、バックエンド脆弱性を排したフロントエンド完結型構成とXSS対策（textContent制御）を採用しています。",
    learning: "AIによるモックアップで完成像を早期に共有しつつ、UIパーツやレスポンシブ挙動、状態管理ロジックを基礎知識をもとに自分の手で組み上げることで、制作スピードと実務品質を高い水準で両立できることを実感しました。上流の要件定義から実装まで一貫して設計する力も身につきました。"
  },
  {
    title: "Christmas Holiday Event｜SP特化イベントLP",
    image: "img/christmas_event.webp",
    compLabel: "グラフィック詳細（Figmaで作成）",
    subImages: [
      {
        src: "img/christmas_assets.webp",
        caption: "自作アセット一覧（アップルタッチアイコン・コンパス・砂時計）"
      },
      {
        src: "img/christmas_layers.webp",
        caption: "アセットごとのレイヤー構造"
      }
    ],
    role: "Planning / UI Design / Graphic / Coding",
    period: "1.5 weeks",
    tools: "VS Code / Illustrator / Photoshop / HTML / CSS / JavaScript",
    url: "christmas_event/",
    specUrl: "docs/christmas_spec.pdf",
    target: "スマートフォンで移動中や外出先に、クリスマスマーケットの開催概要・タイムテーブル・アクセスを短時間で確認したい来場者をターゲットとしました。PC閲覧時にもモバイル特化の縦長レイアウトが間延びせず、イベントの特別感を損なわない画面構成を課題としました。",
    design: "深紅ボルドー×アンティークゴールド×羊皮紙ホワイトの配色で、幻想的なホリデーの世界観を表現しました。SP特化の1カラム構成を軸にしつつ、PCでは左右の余白に開催概要とナビゲーションを固定配置し、どのデバイスでも迷わず情報へ到達できる導線を設計しています。また、幕開けのカーテン演出やCanvasによる魔法のマウスストーカー、ラジオボタン制御による軽量なギャラリー絞り込みなど、CSSとVanilla JSを組み合わせて没入感と軽快な動作を両立しました。コンパス・砂時計のSVGアイコンやアップルタッチアイコンも世界観に合わせて一から自作しています。",
    learning: "モバイルファーストの限られた画面幅の中で、情報の優先順位を整理し、タイムラインや横スクロールカードで直感的に閲覧できるUI設計の重要性を学びました。また、Illustrator・Photoshopで自作したアイコンをWeb上で美しく表示するためのSVGアウトライン処理や表示サイズ最適化、パーツ単位でレイヤーを整理するデータ管理など、グラフィック制作からフロントエンド実装まで一貫して検証する力を身につけました。"
  },
  {
    title: "Lienature SNS用バナー",
    image: "img/lienature_banner.webp",
    compLabel: "Photoshop レイヤー構造詳細",
    subImages: [
      {
        src: "img/lienature_banner_layer.webp",
        caption: "グループ整理・調整レイヤー（トーンカーブ）・マスクを活用したレイヤー構造"
      }
    ],
    role: "Graphic Design",
    period: "1 week",
    tools: "Photoshop / Illustrator / Adobe Firefly",
    url: "img/lienature_banner.webp",
    linkType: "banner",
    target: "エシカルブランド『Lienature』のブランドオープンにあたり、SNSフィード上でターゲット層の目を引き、キャンペーン応募やブランドサイト遷移へつなげるSNS用告知バナーを制作しました。",
    design: "ボタニカル系ブランドのSNSキャンペーンバナー（光と影を活かした商品配置・視線誘導・キャンペーン情報の帯構成）を参考に、Lienatureの世界観に合わせて再構築しました。Photoshopでは、Adobe Fireflyで生成した商品・森のビジュアルに自然光の描写やトーンカーブによる色調補正を加え、「バッジ」「キャンペーン情報」「キャッチコピー」「ロゴ」のフォルダ単位で非破壊編集しやすいレイヤー構造を設計しています。",
    reference: {
      before: "参考デザイン：バナーライブラリー「",
      linkText: "BOTANIST SANTAL",
      url: "https://design-library.jp/26850",
      after: "」のレイアウト構成（上部ビジュアルと下部キャンペーン帯の2分割構図・右下円形バッジのジャンプ率）を参考に制作しました。"
    },
    learning: "優れた参考デザインから「なぜ見やすいのか（余白比率・明度差・情報の優先順位）」を分解して取り入れる分析力と、後から文言やサイズ修正がしやすいグループ分け・調整レイヤー管理の重要性を身につけました。"
  }
];

/* ========================================
   ギャラリー作品データ（モーダル表示用）
   ======================================== */
const galleryData = [
  {
    title: "COFFEE FESTIVALサイト",
    image: "img/coffee.webp",
    role: "Coding",
    period: "School work",
    tools: "HTML / CSS / JavaScript",
    url: "coffee_fes",
    specUrl: "",
    target: "架空の週末に池袋で開催されるコーヒー＆音楽イベント開催に伴い、出店ショップや会場アクセス、イベントの雰囲気をスマホ・PCから手軽にチェックしたい来場者をターゲットとしました。",
    design: "焙煎コーヒーの温かみを感じるアースカラーを基調に、PCでは左にメインビジュアルとナビを固定・右にコンテンツを配置するスプリットレイアウトを採用しました。横スクロールスナップの店舗紹介や、JavaScriptを使わずラジオボタン（:checked）のみで切り替える写真ギャラリーフィルターを実装しています。またこちらには載せておりませんが、実際にWordpress化も行いました。",
    learning: "スマホ特化サイトの存在を今まで知りませんでしたが、今回授業で学びスマホ特化という事でメディアクエリが最小限に抑えられるデザインに面白さを感じました。また実装していくにつれPC・スマホそれぞれの閲覧体験に合わせたレイアウト切り替えや、box-shadowを活用した弁当メニューアイコンの描画、CSSのみで実現するインタラクティブな絞り込み実装の基礎を習得しました。"
  },
 {
    title: "Donutshop サイト",
    image: "img/donutsshop.webp",
    role: "Coding",
    period: "School work",
    tools: "HTML / CSS / jQuery",
    url: "donutshop",
    specUrl: "",
    reference: "参考デザイン：『Racines Bread & Salad』",
    target: "オーガニック素材にこだわったドーナツとサラダを扱う架空ショップの雰囲気や最新のお知らせ、店舗アクセスを事前に確認し、来店や問い合わせを行いたいユーザーをターゲットとしました。",
    design: "温かみのあるグレージュと明朝体・筆記体を組み合わせ、ナチュラルで上質な店舗の世界観を表現しました。bxSliderによるフェード切り替えのメインビジュアルやAOSのスクロール演出、Lightbox2の商品拡大表示、さらに外部テキスト（news.txt）をAjaxで読み込むお知らせ欄やGoogleフォームと連携した非同期お問い合わせフォームを実装しています。",
    learning: "複数のjQueryプラグインを競合なく組み合わせる実装方法や、Ajaxを用いた更新性の高いコンテンツ管理・フォーム送信後の独自完了画面への遷移制御を実践的に習得しました。vanilla jsだけでなくプラグインがある事やプラグインを使用する事により、サイト構築時間が大幅に削減できる点に感動しました。"
  },
  {
    title: "ガチャアプリ",
    image: "img/gacha_sp.webp",
    role: "Coding / AI",
    period: "School work",
    tools: "HTML / CSS / JavaScript / AI",
    url: "gacha",
    specUrl: "",
    target: "スマートフォンブラウザ上で手軽にゲーム感覚のスロット・ガチャ体験を楽しみたいユーザーを想定しました。",
    design: "片手でも押しやすい大きめの操作ボタンと、リール回転から結果判定までのテンポ感を重視したUIを設計しました。AIを活用して演出のバリエーションを検証しています。",
    learning: "JavaScriptによるタイマー制御・条件分岐・DOMの動的書き換えといったインタラクティブ実装と、AIを壁打ち相手にしたロジック改善の流れを学びました。"
  },
  {
    title: "サイコロアプリ",
    image: "img/saikoro_sp.webp",
    role: "Coding",
    period: "School work",
    tools: "JavaScript / HTML / CSS",
    url: "saikoro",
    specUrl: "",
    target: "ボードゲームや日常のちょっとした場面で、ブラウザからすぐにサイコロを振りたいユーザーを想定しました。",
    design: "説明不要で使えるよう操作をワンクリックに集約し、出目の変化が視覚的に直感でわかるシンプルな画面構成にまとめました。",
    learning: "Math.random()を用いた乱数生成、イベントリスナーによるユーザー操作の検知、状態に応じた画像・テキスト切り替えの基礎を習得しました。"
  },
  {
    title: "旅行の簡易しおり",
    image: "img/travel_sp.webp",
    role: "private",
    period: "1day",
    tools: "HTML / CSS",
    url: "travel",
    specUrl: "",
    target: "",
    learning: ""
  },
  {
    title: "家庭犬と職業犬",
    image: "img/dogs.webp",
    role: "Coding",
    period: "School work",
    tools: "HTML / CSS",
    url: "house_working_dog",
    specUrl: "",
    target: "家庭犬と盲導犬・介助犬などの職業犬について、それぞれの役割や特徴の違いをわかりやすく知りたい読者を対象としました。",
    design: "文章量が多い解説コンテンツでも読み疲れしないよう、テーマごとに比較しやすいカード構成と優しい配色を採用し、視認性を高めています。",
    learning: "長文コンテンツを適切な見出しとセクション構造に分割する情報整理力と、読みやすさを支える行間・文字組みの基本を学びました。"
  },
  {
    title: "BBQキャンペーン",
    image: "img/bbq.webp",
    role: "Graphic : Photoshop",
    period: "School work",
    tools: "Photoshop",
    url: "img/bbq.webp",
    specUrl: "",
    linkType: "banner",
    target: "SNSやWeb広告を通じて季節のBBQキャンペーン情報を瞬時に認知し、詳細確認へ進みたいファミリー・若年層を想定しました。",
    design: "屋外イベントらしい開放感とシズル感を伝えるため、食材写真の明度・彩度補正を行い、キャッチコピーと特典情報がひと目で飛び込むジャンプ率を設定しました。",
    learning: "切り抜き・合成・レイヤースタイルを用いた視線誘導の作り方と、媒体サイズの中で訴求要素の優先順位を絞り込むデザイン判断を学びました。"
  },
  {
    title: "Bakery Festa",
    image: "img/bakery.webp",
    role: "Graphic : Photoshop / Illustrator",
    period: "School work",
    tools: "Photoshop / Illustrator",
    url: "img/bakery.webp",
    specUrl: "",
    linkType: "banner",
    target: "パン好きの来場者に向けて、人気ベーカリーが集まるフェスタの開催情報とワクワク感を伝える告知ビジュアルとして制作しました。",
    design: "焼き立てパンの香ばしさが伝わる写真補正をPhotoshopで行い、Illustratorで作成した装飾パーツや見出しタイポグラフィを組み合わせて華やかに構成しました。",
    learning: "写真加工（Photoshop）とベクター装飾・文字組み（Illustrator）それぞれの強みを活かしたアプリケーション連携ワークフローを習得しました。"
  },
  {
    title: "CHRISTMAS",
    image: "img/christmas.jpg",
    role: "Graphic : Illustrator",
    period: "School work",
    tools: "Illustrator",
    url: "img/christmas.jpg",
    specUrl: "",
    linkType: "banner",
    target: "冬のホリデーシーズンに向けたプロモーションとして、季節の特別感と祝福ムードを印象づけたいターゲットを想定しました。",
    design: "パスとグラデーションを活用したベクターイラストと繊細なセリフ体を組み合わせ、余白を活かしながら冬の高級感と温かみを表現しました。",
    learning: "ベジェ曲線による精密なオブジェクト描画、配色バランス、タイポグラフィのカーニング調整などIllustratorの基礎造形力を養いました。"
  },
  {
    title: "LOWSON",
    image: "img/lowson.webp",
    role: "Graphic : Photoshop",
    period: "School work",
    tools: "Photoshop",
    url: "img/lowson.webp",
    specUrl: "",
    linkType: "banner",
    target: "コンビニエンスストアの期間限定商品・キャンペーンを店頭やSNSで即座に認知させ、購買行動へつなげるプロモーションを想定しました。",
    design: "ブランドカラーの視認性を保ちつつ、商品の魅力が直感的に伝わるよう背景処理と光彩エフェクトを調整し、限られた面積でも情報が整理されたレイアウトに仕上げました。",
    learning: "既存ブランドのトーン＆マナーを踏襲しながら訴求力を高める表現手法と、レタッチによる質感向上のテクニックを学びました。"
  },
  {
    title: "本日、自由美。FUKUOKA",
    image: "img/fukuoka.webp",
    role: "Graphic : Photoshop / Illustrator",
    period: "School work",
    tools: "Photoshop / Illustrator",
    url: "img/fukuoka.webp",
    specUrl: "",
    linkType: "banner",
    target: "自分らしい旅を楽しみたい大人世代に向けて、福岡の洗練された観光魅力と非日常感を伝えるキャンペーンビジュアルとして制作しました。",
    design: "「自由美」のコンセプトに合わせ、写真のトリミングと大胆な余白設計、縦組み・横組みを織り交ぜたタイポグラフィで雑誌の1ページのような空気感を演出しました。",
    learning: "写真の世界観を損なわないコピー配置と、余白そのものにメッセージを持たせるエディトリアル発想のレイアウトを学びました。"
  },
  {
    title: "ANAで行く人気ツアー",
    image: "img/travel.jpg",
    role: "Graphic : Photoshop / Illustrator",
    period: "School work",
    tools: "Photoshop / Illustrator",
    url: "img/travel.jpg",
    specUrl: "",
    linkType: "banner",
    target: "複数のツアー候補や特典条件を比較しながら、安心して旅行プランを選びたい検討層をターゲットとしました。",
    design: "航空会社の信頼感を表すブルーを基調に、ツアー名・価格・特典・日程といった情報量の多い要素をグループ化し、迷わず比較できる階層構造へ整理しました。",
    learning: "情報量が多い広告クリエイティブにおいて、グリッド線に沿った整列と強弱のコントラストによって可読性を担保する設計力を身につけました。"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  /* 筆文字SVGアニメーション（パスの実際の長さを計測して空走をなくす） */
  const brushSvg = document.querySelector(".brush-svg");
  if (brushSvg) {
    brushSvg.querySelectorAll("g path").forEach((path) => {
      const length = Math.ceil(path.getTotalLength());
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
    });

    requestAnimationFrame(() => {
      brushSvg.classList.add("is-ready");
    });
  }

  /* スクロール連動アニメーション */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: "0px 0px -10px 0px" });

  document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

  /* ナビゲーション連動 */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  navToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "×" : "☰";
  });

  navLinks.forEach((link) => link.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    if (navToggle) navToggle.textContent = "☰";
  }));

  const setActiveLink = () => {
    const headerHeight = document.querySelector(".site-header")?.offsetHeight ?? 78;
    let currentId = "hero";
    document.querySelectorAll("#hero, #about, #works, #gallery").forEach((section) => {
      if (section.getBoundingClientRect().top <= headerHeight + 120) currentId = section.id;
    });
    navLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${currentId}`));
  };
  setActiveLink();
  window.addEventListener("scroll", setActiveLink, { passive: true });

  /* モーダル */
  const modal = document.querySelector(".modal");
  const modalDialog = document.querySelector(".modal-dialog");
  let modalItems = [];
  let modalIndex = 0;
  let modalTrigger = null;

  const fillModal = (item) => {
    if (!modal) return;
    modal.querySelector(".modal-image").src = item.image;
    modal.querySelector(".modal-image").alt = item.title;
    modal.querySelector("#modalTitle").textContent = item.title;
    modal.querySelector(".modal-role").textContent = item.role;
    modal.querySelector(".modal-period").textContent = item.period;
    modal.querySelector(".modal-tools").textContent = item.tools;
    modal.querySelector(".modal-target").textContent = item.target;
    modal.querySelector(".modal-design").textContent = item.design;
   const reference = modal.querySelector(".modal-reference");
    if (reference) {
      reference.textContent = "";
      if (typeof item.reference === "string" && item.reference.trim()) {
        reference.textContent = item.reference.trim();
        reference.hidden = false;
      } else if (item.reference?.url && item.reference.linkText) {
        reference.textContent = item.reference.before ?? "";
        const link = document.createElement("a");
        link.href = item.reference.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = item.reference.linkText;
        reference.append(link, document.createTextNode(item.reference.after ?? ""));
        reference.hidden = false;
      } else {
        reference.hidden = true;
      }
    }
    modal.querySelector(".modal-learning").textContent = item.learning;
    const siteLink = modal.querySelector(".modal-open-link:not(.modal-spec-link)");
    if (siteLink) {
      const url = item.url?.trim();
      if (url && url !== "#") {
        const isBanner =
          item.linkType === "banner" ||
          /バナー|banner/i.test(item.title || "");

        siteLink.href = url;
        siteLink.textContent = isBanner
          ? "別タブでバナーを開く ↗"
          : "別タブでサイトを開く ↗";
        siteLink.hidden = false;
      } else {
        siteLink.removeAttribute("href");
        siteLink.hidden = true;
      }
    }

    const specLink = modal.querySelector(".modal-spec-link");
    if (specLink) {
      const specUrl = item.specUrl?.trim();
      if (specUrl && specUrl !== "#") {
        specLink.href = specUrl;
        specLink.hidden = false;
      } else {
        specLink.removeAttribute("href");
        specLink.hidden = true;
      }
    }

    const compWrap = modal.querySelector("#modalCompWrap");
    const compFrame = modal.querySelector(".modal-comp-frame");
    const compLabel = modal.querySelector("#modalCompLabel");
    if (compWrap && compFrame) {
      compFrame.replaceChildren();

      if (Array.isArray(item.subImages) && item.subImages.length > 0) {
        if (compLabel) compLabel.textContent = item.compLabel || "設計・制作アセット";
        item.subImages.forEach((sub) => {
          const figure = document.createElement("figure");
          figure.className = "modal-comp-item";

          const img = document.createElement("img");
          img.src = sub.src;
          img.alt = sub.caption || item.title;
          img.onerror = () => {
            figure.remove();
            if (!compFrame.children.length) compWrap.hidden = true;
          };

          figure.appendChild(img);

          if (sub.caption) {
            const cap = document.createElement("figcaption");
            cap.textContent = sub.caption;
            figure.appendChild(cap);
          }

          compFrame.appendChild(figure);
        });
        compWrap.hidden = false;
      } else if (item.compImage) {
        if (compLabel) compLabel.textContent = item.compLabel || "設計・デザインカンプ";
        const img = document.createElement("img");
        img.src = item.compImage;
        img.alt = `${item.title} のデザインカンプ`;
        img.onerror = () => {
          compWrap.hidden = true;
        };
        compFrame.appendChild(img);
        compWrap.hidden = false;
      } else {
        compWrap.hidden = true;
      }
    }
  };

  const openModal = (items, index) => {
    if (!modal || !modalDialog) return;
    modalItems = items;
    modalIndex = index;
    modalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    fillModal(modalItems[modalIndex]);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalDialog.scrollTo({ top: 0, behavior: "smooth" });
    modal.querySelector(".modal-close")?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalTrigger instanceof HTMLElement) modalTrigger.focus();
  };

  /* Works / Gallery 共通セットアップ（HTMLの並び順で自動紐づけ） */
  const bindCardEvents = (selector, dataList) => {
    document.querySelectorAll(selector).forEach((card, index) => {
      const item = dataList[index];
      const link = card.querySelector(".arrow-link");

      // データが未定義の場合は安全にスキップ
      if (!item) {
        link?.remove();
        return;
      }

      // 1. 右下「↗」リンクの自動設定（URLが空ならDOMから削除）
      if (link) {
        const htmlUrl = link.getAttribute("href")?.trim() || "";
        const dataUrl = item.url?.trim() || "";
        const url = htmlUrl && htmlUrl !== "#" ? htmlUrl : dataUrl;
        if (!url) {
          link.remove();
        } else {
          link.href = url;
          item.url = url;

          const isBanner =
            item.linkType === "banner" ||
            /バナー|banner/i.test(item.title || "");

          const labelText =
            item.linkLabel?.trim() || (isBanner ? "BANNER" : "SITE");
          const ariaText =
            item.linkAriaLabel?.trim() ||
            (isBanner ? "別タブで実際のバナーを開く" : "別タブで実際のサイトを開く");

          const labelSpan = link.querySelector("span:not(.arrow)");
          if (labelSpan) labelSpan.textContent = labelText;
          link.setAttribute("aria-label", ariaText);

          link.addEventListener("click", (event) => event.stopPropagation());
        }
      }

      // 2. カードクリック・キーボード操作時のモーダル表示
      card.addEventListener("click", () => openModal(dataList, index));
      card.addEventListener("keydown", (event) => {
        if (event.target instanceof HTMLElement && event.target.closest(".arrow-link")) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openModal(dataList, index);
        }
      });
    });
  };

  bindCardEvents(".work-card", worksData);
  bindCardEvents(".gallery-item", galleryData);

  /* Gallery もっと見る開閉 */
  const galleryGrid = document.querySelector(".gallery-grid");
  const galleryMoreBtn = document.querySelector("#galleryMoreBtn");

  if (galleryGrid && galleryMoreBtn) {
    const totalItems = galleryGrid.querySelectorAll(".gallery-item").length;
    if (totalItems <= 4) {
      galleryMoreBtn.parentElement.style.display = "none";
    } else {
      galleryGrid.classList.add("is-collapsed");
      galleryMoreBtn.addEventListener("click", () => {
        const isCollapsed = galleryGrid.classList.toggle("is-collapsed");
        const expanded = !isCollapsed;
        galleryMoreBtn.setAttribute("aria-expanded", String(expanded));
        galleryMoreBtn.querySelector("span").textContent = expanded ? "閉じる" : "もっと見る";
      });
    }
  }

  modal?.querySelector(".modal-close")?.addEventListener("click", closeModal);
  modal?.querySelector(".modal-bottom-close")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeModal();
      document.querySelectorAll(".skill-badge.is-open").forEach((badge) => {
        badge.classList.remove("is-open");
      });
    }
  });

  modal?.querySelector(".modal-prev")?.addEventListener("click", () => {
    if (!modalItems.length) return;
    modalIndex = (modalIndex - 1 + modalItems.length) % modalItems.length;
    fillModal(modalItems[modalIndex]);
    modalDialog.scrollTo({ top: 0, behavior: "smooth" });
  });
  modal?.querySelector(".modal-next")?.addEventListener("click", () => {
    if (!modalItems.length) return;
    modalIndex = (modalIndex + 1) % modalItems.length;
    fillModal(modalItems[modalIndex]);
    modalDialog.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* スキルバッジのタップ表示 */
  document.querySelectorAll(".skill-badge").forEach((badge) => {
    badge.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 768px)").matches &&
          !badge.querySelector(".skill-link")) {
        event.preventDefault();
        document.querySelectorAll(".skill-badge.is-open").forEach((openBadge) => {
          if (openBadge !== badge) openBadge.classList.remove("is-open");
        });
        badge.classList.toggle("is-open");
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 768px)").matches &&
        event.target instanceof HTMLElement &&
        !event.target.closest(".skill-badge")) {
      document.querySelectorAll(".skill-badge.is-open").forEach((badge) => {
        badge.classList.remove("is-open");
      });
    }
  });

  /* フッター */
  document.querySelector(".to-top")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

});
