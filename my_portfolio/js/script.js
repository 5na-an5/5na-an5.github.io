
const worksData = [
 {
    title: "MY PORTFOLIO｜側",
    image: "img/portfolio.webp",
    compLabel: "AI設計カンプ・自作グラフィック詳細(Figmaで作成）",
    subImages: [
      {
        src: "img/portfolio_figma_comp_card.webp",
        caption: "Figma AIで作成したデザインカンプと、作成過程・指示設計のまとめ（方向性・余白設計のベース）"
      },
      {
        src: "img/portfolio_hero_art_card.webp",
        caption: "手書き書道「想」のIllustratorレイヤー構造とSVGアニメーション実装の流れ"
      }
    ],
    role: "Planning / UI Design / Graphic / Coding",
    period: "5 days",
    tools: "Figma / GitHub Copilot / Gemini / Illustrator / HTML / CSS / JavaScript",
    target: [
      "見る人に制作者の経歴・強み・制作姿勢を短時間で把握してもらうこと",
      "AI（バイブコーディング）を活用しつつもテンプレート感を排し、『私自身のアイデンティティ』と『読む人にとっての可読性・保守性』を両立すること"
    ],
    design: [
      "【アイデンティティを軸にした和モダン世界観】中高で習得した毛筆（指導可能な段位）や約4年間の振袖スタイリスト経験、日本文化・ダークトーンへの愛着から『ダークネイビー×ゴールド×和紙』の和モダンコンセプトを設計。色数を絞り和紙テクスチャを透過させることで、ファーストビューの書道『想』（Illustratorでベクター化・パス分割し筆順通り描画するSVGアニメーション）が最も映える画面を構成",
      "【情報設計とカンプ作成】他の訓練校卒業生や公開ポートフォリオを研究し、情報過多で可読性が落ちないよう全体を4セクションに整理・詳細はモーダルで展開する構造を採用。セクション内の配置（Aboutでの左右分割と同一section内での経歴・強み展開など）まで自ら定義した上でFigma AIに落とし込み、デザインの叩き台（カンプ）を作成",
      "【AI指示設計と反復ブラッシュアップ】Geminiと壁打ちして要件や設計ルールを言語化した『指示書（.md）』を作成し、Figmaカンプと合わせてGitHub Copilotへ投入。実装後もレスポンシブ・SP余白調整や不要コード削減の指示書を繰り返し作成して精度を高め、細部は自らの手で直接修正"
    ],
    learning: [
      "【上流設計の重要性とAI活用の順序】AIを使うことで短期間でも緻密な表現が可能になる一方、自分の中で世界観・構成・要件定義の土台を固めてから指示を出さなければ意図通りにならずクレジットも浪費してしまうため、『設計→言語化（指示書）→生成』の順序立てが不可欠であると実感",
      "【保守性を見据えたコード精査力】AIは見た目を素早く形にする反面、不要なラッパー要素や過剰なクラス名を生成しがちで後の手直しが困難になるため、生成コードを随時チェックして冗長な記述を削ぎ落とし、修正しやすい構造へブラッシュアップし続ける重要性を習得"
    ]
  },
 {
  title: "エシカルブランド架空ECサイト『Lienature』",
  image: "img/lienature.webp",
  compLabel: "Gemini生成モックアップ・グラフィック詳細（Figmaで作成）",
  subImages: [
    {
      src: "img/lienature_mu_card.webp",
      caption: "企画のきっかけとGeminiで生成した初期モックアップ設計（トーン＆マナー・セクション構成の叩き台）"
    }
  ],
  role: "Planning / Branding / UI Design / Coding",
  period: "3 weeks",
  tools: "Figma / Gemini / Adobe Firefly / HTML / CSS / JavaScript",
  url: "../lienature",
  specUrl: "docs/lienature_spec.pdf",
  target: [
    "大学時代のサステナブル研究を着想源に、20代後半〜40代のウェルネス関心層（「自己犠牲のないサステナビリティ」に共感する層）へ向けたライフスタイルブランドを企画",
    "ECサイトの本質である「購買意欲を損なわない導線と可読性」を最優先し、理念への共感から商品比較・購入完了まで迷わず進める体験の実現"
  ],
  design: [
    "自然由来の柔らかい配色（ベージュ・ブラウン・グリーン）やブランド世界観を自ら設計した上でGeminiと壁打ちしてモックアップを作成し、見本カンプとしてゼロから実装",
    "職業訓練校の半年間で学んだ技術（レスポンシブ、fixedヘッダー、Grid / Flexbox / subgrid、アコーディオン、CSSによるカテゴリ絞り込み、スニペット活用の購入・問い合わせ完了画面）を総動員",
    "不明点だったカートドロワーは調べつつlocalStorageで全ページ同期を実装し、複雑化したJSの重複・競合はAIレビューを活用して整理・改善しながらXSS対策（textContent制御）も徹底"
  ],
  learning: [
    "頭の中のイメージを形にする難しさと向き合い、購入画面の左右配置やヘッダー・カード配色をユーザー視点で何度も作り直してUIの精度を高める粘り強さ",
    "コードのミスや命令の衝突を乗り越え、AIによるコードレビューを適切に取り入れながら不要な記述を削ぎ落とし、保守性・安全性の高い設計へ整える力",
    "ゼロからのEC構築を通して痛感した「設計スピードと緻密さの重要性」を糧に、今後は多様なECサイトのレイアウト・配色・購買動線を分析しデザイン知識をさらに深めていく課題意識"
  ]
},
  {
    title: "clog | ファッションアーカイブアプリ",
    image: "img/clog.webp",
    compLabel: "UI・機能構成プレビュー",
    role: "Planning / Concept / UI Design / Frontend & Backend / Server Deploy",
    period: "4 days",
    tools: "PHP / MariaDB / Tailwind CSS / JavaScript / XREA / WinSCP / Gemini・GitHub Copilot",
    url: "https://x5nn5x.shop/recipe/index.php",
    linkType: "site",
    target: [
      "「毎日のコーディネートやお気に入りアイテムを写真と配色で手軽に記録・振り返りできるアプリが欲しい」という自身の原体験から企画した個人向けファッションアーカイブWebアプリ",
      "デザイン実装にはバイブコーディング（AI活用）を取り入れつつ、企画・ネーミング・世界観・機能要件・画面構成のすべてを自ら設計し、レンタルサーバー（XREA）へ実際に公開・運用検証すること"
    ],
    design: [
      "【コンセプト・独自世界観の設計】Pinterestや海外ファッション誌（ルックブック）のような余白とタイポグラフィ（Playfair Display × DM Sans）を軸に、服（Cloth）の記録（Log）を意味するアプリ名『clog』を考案",
      "【4種の気分別カラーテーマ】可愛い系2種（Chocolat：ピンク＆ブラウン／Sage：グリーン＆ベージュ）と綺麗め・モード系2種（Noir：ゴールド＆ブラック／Bordeaux：ネイビー＆ボルドー）を自ら配色設計し、CSSカスタムプロパティで瞬時に着せ替えられるUIを実装",
      "【PC・SP両対応の快適UX】PCでの一覧性に加え、SP表示時はヘッダーのアイコン化・アコーディオン検索・2列グリッドを採用し、外出先でも片手で直感的に登録・検索できるレスポンシブ設計を構築",
      "【実用機能の作り込み】全身コーデとアイテム単体の記録、15系統・季節・ブランドサジェスト検索、日本語色名入力（「ゴールド」等）や未指定にも対応したカラーパレットなど、日常使いに寄り添う機能を盛り込み"
    ],
    learning: [
      "【AIを乗りこなす上流設計力】バイブコーディングに丸投げするのではなく、機能・配色・PC/SPレイアウトの要件を自ら言語化し、Geminiと壁打ちして作成した指示書（.md）をもとにGitHub Copilotへ的確に指示を出すことで、意図通りのUIを4日間で形にするディレクション力を習得",
      "【サーバー公開とセキュリティ意識】既存のPHP＋MariaDBベースを応用し、XREAのサーバー契約・DB構築・WinSCPを用いた本番デプロイまでを一貫して経験。また、ポートフォリオ公開後の不正アクセスや情報漏洩リスクを考慮し、.envによる認証分離と数ヶ月限定の公開期間を設けるなど、実運用を見据えたセキュリティ管理を徹底"
    ]
  },
{
    title: "clog｜アプリリリース告知SNSバナー＆ブランドロゴ",
    image: "img/clog_banner.webp",
    compLabel: "レイヤー構造・ロゴ＆ファビコン設計詳細(Figmaで作成)",
    subImages: [
      {
        src: "img/clog_graphic.webp",
        caption: "「Cloth × Log」を象徴するハンガーモチーフのロゴ＆ファビコンデザイン（Illustrator）"
      },
      {
        src: "img/clog_layer.webp",
        caption: "役割ごとのグループ階層・クリッピングマスクを活用したレイヤー構造＆データ管理（Photoshop / Illustrator）"
      }
    ],
    role: "Branding / Graphic Design",
    period: "2 hours",
    tools: "Illustrator / Photoshop / Figma",
    url: "img/clog_banner.webp",
    linkType: "banner",
    target: [
      "自作Webアプリ『clog』の正式リリースに向けたSNS告知バナー（Instagram / X 向け正方形フォーマット）およびブランドロゴ・ファビコン",
      "グラフィック未経験から基礎を学ぶ中で、外部の既存素材に頼らず一からビジュアルを構築し、アプリの世界観と機能性をターゲットへ直感的に伝えること"
    ],
    design: [
      "【基本レイアウトパターンの応用】「左に視線誘導コピー・右にUIビジュアル」の王道2分割構図をベースに、左要素は左揃えラインに統一して余白の強弱で情報の優先度を整理",
      "【初めてのロゴ＆ファビコン作図】アプリ名『clog（Cloth＋Log）』に掛け、セリフ体の「l」の先端をペンツールでハンガーのフック曲線へアレンジ。可読性とブランドらしい洗練さを両立したオリジナルロゴ（SVG）とファビコンをIllustratorで一から作成",
      "【素材ゼロからのUIモックアップ合成】フリー素材を使わず、自作アプリの実際のUI画面をシェイプ枠へクリッピングマスクで合成。さらに4種のテーマカラーを表す丸ドットを添えてアプリの世界観（Chocolatテーマ）を一貫表現",
      "【保守性を意識したデータ整理】Photoshop上で「テキスト・ロゴ」「カラーパレット」「スマホモックアップ」「背景」の役割ごとにフォルダを階層化し、後から文言や画面を差し替えやすい構造に整理"
    ],
    learning: [
      "【基礎構造の重要性と手を動かす実践力】基本図形とパス造形（Illustrator）やシェイプ＋クリッピングマスク（Photoshop）を組み合わせ、素材がない状態からでも構造を組み立てて形にするグラフィック制作の基礎を習得",
      "【余白と文字組みの難しさと今後の課題】頭の中で描いたイメージを「繊細な余白比率や文字組みのバランス」として再現する難しさを実感。今後は「Webデザインでよく見るバナーレイアウトのパターン」を見本として数多く制作・検証し、自身のアイデアと掛け合わせて基礎スキルを着実にアップデートし続ける必要性を学びました"
    ]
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
    tools: "Figma / Illustrator / Photoshop / Gemini / Adobe Firefly / HTML / CSS / JavaScript / CodePen",
    url: "../christmas_event",
    specUrl: "docs/christmas_spec.pdf",
    target: [
      "Web業界のトレンド先取りを意識し、これから始まるシーズナルイベントを想定して企画・設計した架空イベントLP",
      "外出先や移動中にスマートフォンで、開催概要・タイムテーブル・アクセスを片手で短時間に確認したい来場者",
      "PC閲覧時にもモバイル特化レイアウトが間延びせず、イベントの特別感を保てる画面構成"
    ],
    design: [
      "複数のクリスマスマーケットサイトから着想を得た世界観をベースに、深紅ボルドー×アンティークゴールド×羊皮紙ホワイトで非現実的なクリスマス空間を設計",
      "SP特化ギャラリーサイト『SANKOU!』を参考に、SPの1カラム構成を崩さずPC閲覧時は左右余白にタイトル・開催概要とナビゲーションを固定配置",
      "CodePenで見つけたコードをベースにGeminiと対話を重ねて理想のキラキラマウスストーカーへ改良し、再利用できるよう自身のCodePenにも公開・保存",
      "幕開けカーテン演出・降雪パーティクル・ラジオボタン制御の軽量ギャラリー絞り込みを実装したほか、既製の絵文字（📍や⌛）による世界観の崩れを防ぐため、コンパス・砂時計・アップルタッチアイコンをすべて一から自作"
    ],
    learning: [
      "限られた画面幅での情報優先度設計と、装飾・配色・アニメーション全体の統一感を破綻させないバランス調整（AIレビューを活用した客観的なブラッシュアップ）",
      "既存コードの構造を読み解き、自分の表現したい動き（速度に応じた軌跡や発光）へカスタマイズして資産化する実装プロセス",
      "既製アイコンや絵文字に頼らず、Illustrator・Photoshopで自作したグラフィックをWeb向けに最適化・レイヤー管理する一貫制作の重要性"
    ]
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
  period: "1 day",
  tools: "Photoshop / Adobe Firefly / Gemini",
  url: "img/lienature_banner.webp",
  linkType: "banner",
  target: [
    "『Lienature』のブランドオープンに向けたSNS告知バナー",
    "半年間の学習成果を出し切るため、SNSフィード上でターゲットの目を惹き、キャンペーン応募やブランドサイト遷移につなげること"
  ],
  design: [
    "バナーライブラリーから選定した参考デザインの模写を通して構図や情報設計を学び、不明点はAIに操作手順を確認しながらLienatureの柔らかいアースカラーと世界観へ独自アレンジ",
    "サイト構築用に生成した商品画像を切り出し、「ブランド名の明記」「パッケージ形状の維持」「左側のテキスト配置スペースの確保」を条件にGeminiでプロンプトを設計しAdobe Fireflyで背景統合・生成",
    "AI生成素材特有の「陰影や遠近感の乏しさ（平面的な印象）」を補うため、Photoshopのトーンカーブや光表現で立体感を演出し、「バッジ」「キャンペーン情報」「キャッチコピー」「ロゴ」をグループ分けした非破壊レイヤー構造で管理"
  ],
  reference: {
    before: "参考デザイン：バナーライブラリー「",
    linkText: "BOTANIST SANTAL",
    url: "https://design-library.jp/26850",
    after: "」のレイアウト構成（上部ビジュアルと下部キャンペーン帯の2分割構図・右下円形バッジのジャンプ率）を参考に制作しました。"
  },
  learning: [
    "知識が少ない中でも模写と実践を通して向き合った「美しい余白のバランス」や「応募期間バッジを目立たせる配色・視認性設計」の難しさと重要性",
    "実写ではないAI生成素材にPhotoshopで奥行きや説得力を持たせる表現技術と、後から文言やサイズ修正がしやすいグループ化・調整レイヤー管理の実務的価値"
  ]
}
];

/* ========================================
   ギャラリー作品データ（モーダル表示用）
   ======================================== */
const galleryData = [
  {
    title: "SUMMER SALE",
    image: "img/summer_sale.webp",
    role: "Graphic",
    period: "1h",
    tools: "Photoshop / Illustrator",
    url: "img/summer_sale",
    linkType: "banner",
    target: "SNSやWeb広告を通じて夏物ファッションや雑貨のお得なセール情報をキャッチし、気軽にお買い物をしたい若年層・女性層をターゲットとしました。",
    design: "カラフルなボタニカル柄の背景と白枠フレームで夏らしい開放感を演出し、人物写真とドロップシャドウ付きの白文字を重ねることで立体感と高い視認性を確保しました。",
    learning: "情報量の多いイラスト背景の上でもメインコピーと「MAX50%OFF」の赤いバッジを際立たせる、レイヤー重なり・配色・コントラスト設計の技術を学びました。"
  },
  {
    title: "BBQキャンペーン",
    image: "img/bbq.webp",
    role: "Graphic",
    period: "5h",
    tools: "Photoshop",
    url: "img/bbq.webp",
    linkType: "banner",
    target: "SNSやWeb広告を通じて季節のBBQキャンペーン情報を素早く認知し、詳細を確認したいファミリー・若年層を想定しました。",
    design: "屋外イベントらしい開放感とシズル感を出すため、食材写真の明度・彩度を調整し、キャッチコピーと特典情報がひと目で伝わるジャンプ率を設計しました。",
    learning: "切り抜き・合成・レイヤースタイルを用いた視線誘導と、媒体サイズの中で訴求要素を絞る判断力を学びました。"
  },
  {
    title: "Bakery Festa",
    image: "img/bakery.webp",
    role: "Graphic",
    period: "4h",
    tools: "Photoshop / Illustrator",
    url: "img/bakery.webp",
    linkType: "banner",
    target: "パン好きの来場者に向けて、人気ベーカリーが集まるフェスタの開催情報とワクワク感を伝える告知ビジュアルとして制作しました。",
    design: "焼き立てパンの香ばしさが伝わる写真補正をPhotoshopで行い、Illustratorで作成した装飾パーツや見出しタイポグラフィを組み合わせて構成しました。",
    learning: "写真加工（Photoshop）とベクター装飾・文字組み（Illustrator）それぞれの強みを活かした連携ワークフローを習得しました。"
  },
  {
    title: "CHRISTMAS",
    image: "img/christmas.jpg",
    role: "Graphic",
    period: "8h",
    tools: "Illustrator",
    url: "img/christmas.jpg",
    linkType: "banner",
    target: "冬のホリデーシーズンに向けたプロモーションとして、季節の特別感と祝福ムードを印象づけたいターゲットを想定しました。",
    design: "パスとグラデーションを活用したベクターイラストと繊細なセリフ体を組み合わせ、余白を活かしながら冬の高級感と温かみを表現しました。",
    learning: "ベジェ曲線によるオブジェクト描画、配色バランス、カーニング調整などIllustratorの基礎造形力を養いました。"
  },
  {
    title: "LOWSON",
    image: "img/lowson.webp",
    role: "Graphic",
    period: "2h",
    tools: "Photoshop",
    url: "img/lowson.webp",
    linkType: "banner",
    target: "コンビニエンスストアの期間限定商品・キャンペーンを店頭やSNSで即座に認知させ、購買行動につなげるプロモーションを想定しました。",
    design: "ブランドカラーの視認性を保ちつつ、商品の魅力が直感的に伝わるよう背景処理と光彩エフェクトを調整し、限られた面積でも情報が整理されたレイアウトに仕上げました。",
    learning: "既存ブランドのトーン＆マナーを踏襲しながら訴求力を高める表現手法と、レタッチによる質感向上のテクニックを学びました。"
  },
  {
    title: "本日、自由美。FUKUOKA",
    image: "img/fukuoka.webp",
    role: "Graphic",
    period: "5h",
    tools: "Photoshop / Illustrator",
    url: "img/fukuoka.webp",
    linkType: "banner",
    target: "自分らしい旅を楽しみたい大人世代に向けて、福岡の洗練された観光魅力と非日常感を伝えるキャンペーンビジュアルとして制作しました。",
    design: "「自由美」のコンセプトに合わせ、写真のトリミングと大胆な余白設計、縦組み・横組みを織り交ぜたタイポグラフィで雑誌の1ページのような空気感を演出しました。",
    learning: "写真の世界観を損なわないコピー配置と、余白そのものにメッセージを持たせるエディトリアル発想のレイアウトを学びました。"
  },
  {
    title: "ANAで行く人気ツアー",
    image: "img/travel.jpg",
    role: "Graphic",
    period: "5h",
    tools: "Photoshop / Illustrator",
    url: "img/travel.jpg",
    linkType: "banner",
    target: "複数のツアー候補や特典条件を比較しながら、安心して旅行プランを選びたい検討層をターゲットとしました。",
    design: "航空会社の信頼感を表すブルーを基調に、ツアー名・価格・特典・日程といった情報量の多い要素をグループ化し、迷わず比較できる階層構造へ整理しました。",
    learning: "情報量が多い広告クリエイティブにおいて、グリッド線に沿った整列と強弱のコントラストによって可読性を担保する設計力を身につけました。"
  },
  {
    title: "MORE SALE",
    image: "img/more_sale.webp",
    role: "Graphic",
    period: "2h",
    tools: "Photoshop",
    url: "img/more_sale.webp",
    linkType: "banner",
    target: "上品で落ち着いたブランドの世界観を好む層へ、セール開催と最大割引率をスマートに伝えることを課題としました。",
    design: "グレージュの背景にレッドの袋文字を組み合わせ、セールの高揚感と洗練された印象を両立しました。斜めに配置したタイポグラフィと大きな余白で視線を中央へ誘導しています。",
    learning: "写真や装飾に頼らず、タイポグラフィの角度・線幅・余白のバランスだけで訴求力とブランドらしさを表現するミニマルな構成力を身につけました。"
  },
   {
    title: "IKEBUKURO COFFEE FESTIVAL",
    image: "img/coffee.webp",
    role: "Coding",
    period: "3 day",
    tools: "HTML / CSS / JavaScript / Gemini",
    url: "coffee_fes",
    specUrl: "docs/coffee_spec.pdf",
    target: "週末に池袋で開催されるコーヒー＆音楽イベント向けに、出店ショップ・アクセス・雰囲気をスマホやPCから手軽に確認したい来場者を想定しました。",
    design: [
      "焙煎コーヒーをイメージしたアースカラーを基調に、PCでは左固定ナビ＋右コンテンツのスプリットレイアウトを採用",
      "横スクロールスナップの店舗紹介や、ラジオボタン（:checked）のみで切り替えるギャラリーフィルターを実装",
      "WordPress化を行いサーバーにアップし、CMS構築の流れも検証",
      "WP化URL: https://x5nn5x.shop/coffee-festival/"
    ],
    learning: [
      "スマホ特化設計によるメディアクエリ最小化の工夫と、PC/SPそれぞれの閲覧体験に合わせたレイアウト切替",
      "box-shadowを活用したアイコン描画や、CSSのみで実現するインタラクティブな絞り込みの基礎"
    ]
  },
  {
    title: "Felica Donut&Salad",
    image: "img/donutsshop.webp",
    role: "coding / Graphic",
    period: "30h",
    tools: "HTML / CSS / jQuery / Photoshop",
    url: "donutshop",
    specUrl: "docs/donuts_spec.pdf",
    reference: "参考デザイン：『Racines Bread & Salad』",
    target: "オーガニックドーナツとサラダを扱う架空ショップの雰囲気・お知らせ・アクセスを事前に確認し、来店や問い合わせをしたいユーザーを想定しました。",
    design: [
      "グレージュと明朝体・筆記体を組み合わせ、ナチュラルで上質な世界観を表現",
      "bxSlider・AOS・Lightbox2に加え、外部テキスト（news.txt）をAjaxで読み込むお知らせ欄や非同期フォームを実装",
      "アップルタッチアイコンを作成し、スマートフォンのホーム画面に追加しても可愛い仕様"
    ],
    learning: [
      "複数のjQueryプラグインを競合なく組み合わせる実装方法",
      "Ajaxによる更新性の高いコンテンツ管理や、プラグイン活用による制作効率の向上"
    ]
  },
    {
    title: "家庭犬と職業犬",
    image: "img/dogs.webp",
    role: "Coding",
    period: "1 week",
    tools: "HTML / CSS / JavaScript",
    url: "house_working_dog",
    target: "家庭犬と盲導犬・介助犬などの職業犬について、役割や特徴の違いをわかりやすく知りたい読者を想定しました。",
    design: "解説量が多くても読み疲れしないよう、テーマごとに比較しやすいカード構成と優しい配色を採用しました。",
    learning: "長文コンテンツを見出しとセクション構造に整理する力と、行間・文字組みによる可読性向上の基本を学びました。"
  },
  {
    title: "ガチャアプリ",
    image: "img/gacha_sp.webp",
    role: "Coding / AI",
    period: "3 day",
    tools: "HTML / CSS / JavaScript / Photoshop / AI",
    url: "gacha",
    target: "スマートフォンブラウザ上で、ゲーム感覚のスロット・ガチャ体験を手軽に楽しみたいユーザーを想定しました。",
    design: ["片手でも押しやすい大きめの操作ボタンと、回転から結果判定までのテンポ感を意識したUIを設計。AIも活用しながら演出バリエーションを検証しました。",
      "背景、ガチャはゲームセンターのイメージを固めGeminiにて画像生成を行い、ガチャ内の画像は『ランク』『キャラクター』『背景』をPhotoshopで重ね、書き出ししました。"
    ],
    learning: "タイマー制御・条件分岐・DOMの動的書き換えといったインタラクティブ実装と、AIを壁打ち相手にしたロジック改善の流れを学びました。"
  },
  {
    title: "サイコロアプリ",
    image: "img/saikoro_sp.webp",
    role: "Coding",
    period: "3 day",
    tools: "JavaScript / HTML / CSS",
    url: "saikoro",
    target: "ボードゲームや日常のちょっとした場面で、ブラウザからすぐにサイコロを振りたいユーザーを想定しました。",
    design: "ワンクリックで操作できるようシンプルにまとめ、出目の変化が直感的にわかる画面構成にしました。",
    learning: "Math.random()による乱数生成、イベントリスナーによる操作検知、状態に応じた表示切り替えの基礎を習得しました。"
  },
  {
    title: "旅行の簡易しおり",
    image: "img/travel_sp.webp",
    role: "Coding",
    period: "1h",
    tools: "HTML / CSS / Gemini",
    url: "travel",
    target: "友人が一泊二日のスケジュールと持ち物リストを事前に携帯で確認できる事を想定しました。",
    design: "今回の旅行テーマである『奥四万湖』に合わせ鮮やかなブルーカラーにし、片手で操作＋一目見て内容がわかる画面構成にしました。",
    // learning: "簡易的な私用サイトの為、基礎的なコーディングとSPにのみ対応したレイアウトにしたがシンプル"
  },
   {
    title: "TouList_log.app",
    image: "img/toulist_log_app.webp",
    role: "Coding",
    period: "3 day",
    tools: "HTML / CSS / JavaScript / Gemini",
    url: "toulist_log.app",
    // target: "週末に池袋で開催されるコーヒー＆音楽イベント向けに、出店ショップ・アクセス・雰囲気をスマホやPCから手軽に確認したい来場者を想定しました。",
    design: [
      // "焙煎コーヒーをイメージしたアースカラーを基調に、PCでは左固定ナビ＋右コンテンツのスプリットレイアウトを採用",
      // "横スクロールスナップの店舗紹介や、ラジオボタン（:checked）のみで切り替えるギャラリーフィルターを実装",
      // "WordPress化にも取り組み、CMS構築の流れも検証"
    ],
    learning: [
      // "スマホ特化設計によるメディアクエリ最小化の工夫と、PC/SPそれぞれの閲覧体験に合わせたレイアウト切替",
      // "box-shadowを活用したアイコン描画や、CSSのみで実現するインタラクティブな絞り込みの基礎"
    ]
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

  const setNavOpen = (open) => {
    nav?.classList.toggle("is-open", open);
    navToggle?.setAttribute("aria-expanded", String(open));
    if (navToggle) navToggle.textContent = open ? "×" : "☰";
  };

  navToggle?.addEventListener("click", () => {
    const nextOpen = !nav?.classList.contains("is-open");
    setNavOpen(Boolean(nextOpen));
  });

  navLinks.forEach((link) => link.addEventListener("click", () => setNavOpen(false)));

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

  /* 配列＝箇条書き（<ul><li>）、文字列＝改行（\n → <br>）で安全に描画 */
  const renderRichText = (container, value) => {
    if (!container) return;
    container.replaceChildren();

    if (value == null || value === "") {
      container.textContent = "";
      return;
    }

    if (Array.isArray(value)) {
      const ul = document.createElement("ul");
      ul.className = "modal-bullet-list";
      value.forEach((entry) => {
        if (!entry) return;
        const li = document.createElement("li");
        li.textContent = String(entry);
        ul.appendChild(li);
      });
      container.appendChild(ul);
      return;
    }

    const lines = String(value).split("\n");
    lines.forEach((line, idx) => {
      container.appendChild(document.createTextNode(line));
      if (idx < lines.length - 1) {
        container.appendChild(document.createElement("br"));
      }
    });
  };

  const renderReference = (referenceEl, refData) => {
    if (!referenceEl) return;
    referenceEl.replaceChildren();

    if (typeof refData === "string" && refData.trim()) {
      referenceEl.textContent = refData.trim();
      referenceEl.hidden = false;
    } else if (refData?.url && refData.linkText) {
      referenceEl.appendChild(document.createTextNode(refData.before ?? ""));
      const link = document.createElement("a");
      link.href = refData.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = refData.linkText;
      referenceEl.append(link, document.createTextNode(refData.after ?? ""));
      referenceEl.hidden = false;
    } else {
      referenceEl.hidden = true;
    }
  };

  const renderSubMedia = (item) => {
    const compWrap = modal?.querySelector("#modalCompWrap");
    const compFrame = modal?.querySelector(".modal-comp-frame");
    const compLabel = modal?.querySelector("#modalCompLabel");
    if (!compWrap || !compFrame) return;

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
  };

  const fillModal = (item) => {
    if (!modal || !item) return;

    const modalImg = modal.querySelector(".modal-image");
    if (modalImg) {
      modalImg.src = item.image;
      modalImg.alt = item.title;
    }

    modal.querySelector("#modalTitle").textContent = item.title ?? "";
    modal.querySelector(".modal-role").textContent = item.role ?? "";
    modal.querySelector(".modal-period").textContent = item.period ?? "";
    modal.querySelector(".modal-tools").textContent = item.tools ?? "";

    renderRichText(modal.querySelector(".modal-target"), item.target);
    renderRichText(modal.querySelector(".modal-design"), item.design);
    renderReference(modal.querySelector(".modal-reference"), item.reference);
    renderRichText(modal.querySelector(".modal-learning"), item.learning);

    const siteLink = modal.querySelector(".modal-open-link:not(.modal-spec-link)");
    if (siteLink) {
      const url = item.url?.trim();
      if (url && url !== "#") {
        const isBanner = item.linkType === "banner" || /バナー|banner/i.test(item.title || "");
        siteLink.href = url;
        siteLink.textContent = isBanner ? "別タブでバナーを開く ↗" : "別タブでサイトを開く ↗";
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

    renderSubMedia(item);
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

  const stepModal = (delta) => {
    if (!modalItems.length || !modalDialog) return;
    modalIndex = (modalIndex + delta + modalItems.length) % modalItems.length;
    fillModal(modalItems[modalIndex]);
    modalDialog.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* Works / Gallery 共通セットアップ（HTMLの並び順で自動紐づけ） */
  const bindCardEvents = (selector, dataList) => {
    document.querySelectorAll(selector).forEach((card, index) => {
      const item = dataList[index];
      const link = card.querySelector(".arrow-link");

      if (!item) {
        link?.remove();
        return;
      }

      if (link) {
        const htmlUrl = link.getAttribute("href")?.trim() || "";
        const dataUrl = item.url?.trim() || "";
        const url = htmlUrl && htmlUrl !== "#" ? htmlUrl : dataUrl;
        if (!url) {
          link.remove();
        } else {
          link.href = url;
          item.url = url;

          const isBanner = item.linkType === "banner" || /バナー|banner/i.test(item.title || "");
          const labelText = item.linkLabel?.trim() || (isBanner ? "BANNER" : "SITE");
          const ariaText = item.linkAriaLabel?.trim() ||
            (isBanner ? "別タブで実際のバナーを開く" : "別タブで実際のサイトを開く");

          const labelSpan = link.querySelector("span:not(.arrow)");
          if (labelSpan) labelSpan.textContent = labelText;
          link.setAttribute("aria-label", ariaText);

          link.addEventListener("click", (event) => event.stopPropagation());
        }
      }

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
  modal?.querySelector(".modal-prev")?.addEventListener("click", () => stepModal(-1));
  modal?.querySelector(".modal-next")?.addEventListener("click", () => stepModal(1));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeModal();
      document.querySelectorAll(".skill-badge.is-open").forEach((badge) => {
        badge.classList.remove("is-open");
      });
    }
  });

  /* スキルバッジのタップ表示 */
  document.querySelectorAll(".skill-badge").forEach((badge) => {
    badge.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 768px)").matches && !badge.querySelector(".skill-link")) {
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

  /* PDF印刷時：WORKS（4作品）詳細横並び＆GALLERY（15作品）コンパクト一覧の自動生成 */
  const printDetailsEl = document.querySelector("#printDetails");

  const toPlainLines = (val) => {
    if (!val) return [];
    if (Array.isArray(val)) return val.filter(Boolean).map(String);
    return String(val)
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  };

  const buildPrintDetails = () => {
    if (!printDetailsEl || typeof worksData === "undefined" || typeof galleryData === "undefined") return;

    printDetailsEl.replaceChildren();

    /* --- WORKS 4作品：詳細横並び（1作品＝横長1行で左に画像+基本情報、右にターゲット・工夫・学んだこと3列） --- */
    const worksSec = document.createElement("div");
    worksSec.className = "print-block print-works-detail";

    const worksHeading = document.createElement("h2");
    worksHeading.className = "print-section-title";
    worksHeading.textContent = "WORKS DETAIL — 制作詳細（4作品）";
    worksSec.appendChild(worksHeading);

    worksData.forEach((item, idx) => {
      const row = document.createElement("article");
      row.className = "print-work-row";

      // 左カラム：サムネイル＋基本メタ情報
      const metaCol = document.createElement("div");
      metaCol.className = "print-work-meta";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;
      img.className = "print-work-thumb";
      metaCol.appendChild(img);

      const num = document.createElement("div");
      num.className = "print-work-num";
      num.textContent = `0${idx + 1} / WORK`;
      metaCol.appendChild(num);

      const title = document.createElement("h3");
      title.className = "print-work-title";
      title.textContent = item.title;
      metaCol.appendChild(title);

      const specList = document.createElement("p");
      specList.className = "print-work-specs";
      specList.textContent = `${item.role || ""} ｜ ${item.period || ""} ｜ ${item.tools || ""}`;
      metaCol.appendChild(specList);

      row.appendChild(metaCol);

      // 右3カラム横並び：ターゲット・工夫・学んだこと
      const storyGrid = document.createElement("div");
      storyGrid.className = "print-work-story-grid";

      const cols = [
        { label: "ターゲット・課題", lines: toPlainLines(item.target) },
        { label: "デザインの意図・工夫", lines: toPlainLines(item.design) },
        { label: "制作を通して学んだこと", lines: toPlainLines(item.learning) }
      ];

      cols.forEach((c) => {
        const box = document.createElement("div");
        box.className = "print-story-col";

        const h4 = document.createElement("h4");
        h4.textContent = c.label;
        box.appendChild(h4);

        if (c.lines.length) {
          const ul = document.createElement("ul");
          c.lines.forEach((line) => {
            const li = document.createElement("li");
            li.textContent = line;
            ul.appendChild(li);
          });
          box.appendChild(ul);
        } else {
          const p = document.createElement("p");
          p.className = "print-empty-note";
          p.textContent = "—";
          box.appendChild(p);
        }

        storyGrid.appendChild(box);
      });

      row.appendChild(storyGrid);
      worksSec.appendChild(row);
    });

    printDetailsEl.appendChild(worksSec);

    /* --- GALLERY 15作品：コンパクト一覧 --- */
    const gallerySec = document.createElement("div");
    gallerySec.className = "print-block print-gallery-compact";

    const galleryHeading = document.createElement("h2");
    galleryHeading.className = "print-section-title";
    galleryHeading.textContent = "GALLERY COMPACT LIST — ギャラリー詳細一覧（15作品）";
    gallerySec.appendChild(galleryHeading);

    const listWrap = document.createElement("div");
    listWrap.className = "print-gallery-list";

    galleryData.forEach((g, idx) => {
      const card = document.createElement("article");
      card.className = "print-gallery-item";

      const head = document.createElement("div");
      head.className = "print-gallery-head";

      const thumb = document.createElement("img");
      thumb.src = g.image;
      thumb.alt = g.title;
      thumb.className = "print-gallery-thumb";
      head.appendChild(thumb);

      const headText = document.createElement("div");
      headText.className = "print-gallery-head-text";

      const gTitle = document.createElement("h3");
      gTitle.textContent = `${String(idx + 1).padStart(2, "0")}. ${g.title}`;
      headText.appendChild(gTitle);

      const gMeta = document.createElement("div");
      gMeta.className = "print-gallery-meta";
      gMeta.textContent = `${g.role || ""} (${g.period || ""}) / ${g.tools || ""}`;
      headText.appendChild(gMeta);

      head.appendChild(headText);
      card.appendChild(head);

      const body = document.createElement("div");
      body.className = "print-gallery-body";

      const tLines = toPlainLines(g.target);
      const dLines = toPlainLines(g.design);
      const lLines = toPlainLines(g.learning);

      const addLine = (label, arr) => {
        if (!arr.length) return;
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `${label}：`;
        p.append(strong, document.createTextNode(arr.join(" / ")));
        body.appendChild(p);
      };

      addLine("ターゲット", tLines);
      addLine("工夫", dLines);
      addLine("学び", lLines);

      card.appendChild(body);
      listWrap.appendChild(card);
    });

    gallerySec.appendChild(listWrap);
    printDetailsEl.appendChild(gallerySec);
  };

 window.addEventListener("beforeprint", buildPrintDetails);
});
