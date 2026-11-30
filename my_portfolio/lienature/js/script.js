
document.addEventListener('DOMContentLoaded', () => {
  // =====================================================
  // 0. 共通設定・ヘルパー関数
  // =====================================================
  const CART_KEY = 'lienature_cart_items';
  const isSubDir = document.body.classList.contains('purchase')|| document.body.classList.contains('form');

  const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];
  const saveCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

  // purchase/ 階層からの画像パスを自動補正するヘルパー
  const resolveImgPath = (src) => {
    if (!src) return '';
    if (isSubDir && !src.startsWith('../') && !src.startsWith('http')) {
      return `../${src}`;
    }
    return src;
  };

  // フッターの西暦自動出力（全ページ共通・1箇所に統合）
  const thisYearEl = document.getElementById('thisYear');
  if (thisYearEl) {
    const year = new Date().getFullYear();
    thisYearEl.textContent = year > 2026 ? `2026 - ${year}` : year;
  }


  // =====================================================
  // 1. カート機能 ＆ ショッピングバッグドロワー（全ページ共通）
  // =====================================================
  const headerCart = document.getElementById('headerCart');
  const cartCountBadge = document.getElementById('cartCount');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBody = document.getElementById('drawerBody');
  const drawerFooter = document.getElementById('drawerFooter');
  const drawerSubtotalPrice = document.getElementById('drawerSubtotalPrice');


// SPハンバーガーメニュー（全ページ共通）
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const spMenu = document.getElementById('spMenu');
  const spMenuClose = document.getElementById('spMenuClose');
  const spMenuOverlay = document.getElementById('spMenuOverlay'); // ★追加

  const toggleSpMenu = (forceClose = false) => {
    if (!hamburgerBtn || !spMenu) return;
    const isOpen = forceClose ? false : !spMenu.classList.contains('is-open');
    hamburgerBtn.classList.toggle('is-active', isOpen);
    spMenu.classList.toggle('is-open', isOpen);
    spMenuOverlay?.classList.toggle('is-open', isOpen); // ★追加
    spMenu.setAttribute('aria-hidden', String(!isOpen));
  };

  if (hamburgerBtn && spMenu) {
    hamburgerBtn.addEventListener('click', () => toggleSpMenu());
    spMenuClose?.addEventListener('click', () => toggleSpMenu(true));
    spMenuOverlay?.addEventListener('click', () => toggleSpMenu(true)); // ★追加（背景タップで閉じる）

    // メニュー内リンククリックで閉じる
    spMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        toggleSpMenu(true);
      }
    });
  }

  // カートの中身と「カートに追加」ボタンの表示を同期
  const syncAddButtons = () => {
    const cards = document.querySelectorAll('.product_card');
    if (cards.length === 0) return;

    const cartUids = new Set(getCart().map(item => item.uid));

    cards.forEach(card => {
      const btn = card.querySelector('.cart_btn');
      if (!btn) return;
      if (!btn.dataset.originalText) btn.dataset.originalText = btn.textContent.trim();

      const id = card.dataset.id;
      const selectedSize = card.querySelector('.size_btn.is-selected')?.dataset.size || '';
      const uid = selectedSize ? `${id}_${selectedSize}` : id;

      const isInCart = cartUids.has(uid);
      btn.textContent = isInCart ? '追加しました ✓' : btn.dataset.originalText;
      btn.classList.toggle('is-added', isInCart);
      btn.disabled = isInCart; // ★追加：カートに入っている間はボタンを押せなくする
    });

    const modalBtn = document.getElementById('modalCartBtn');
    if (modalBtn) {
      if (!modalBtn.dataset.originalText) modalBtn.dataset.originalText = modalBtn.textContent.trim();
      const modalUid = modalBtn.dataset.currentUid;
      const isInCart = modalUid
        ? (cartUids.has(modalUid) || [...cartUids].some(u => u.startsWith(`${modalUid}_`)))
        : false;

      modalBtn.textContent = isInCart ? 'ショッピングバックを見る →' : modalBtn.dataset.originalText;
      modalBtn.classList.toggle('is-added', isInCart);
      modalBtn.disabled = false; // モーダル側は押せる状態を維持する
    }
  };

  // ヘッダーバッジ更新
  const updateHeaderBadge = (isAdded = false) => {
    if (!cartCountBadge) return;
    const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);

    cartCountBadge.textContent = totalQty;
    cartCountBadge.classList.toggle('is-visible', totalQty > 0);

    if (isAdded && totalQty > 0) {
      cartCountBadge.classList.add('is-bump');
      setTimeout(() => cartCountBadge.classList.remove('is-bump'), 250);
    }
  };

  // ドロワー内の描画（トップ・決済ページ共通デザイン）
  const renderDrawer = () => {
    if (!drawerBody || !drawerFooter) return;
    const cart = getCart();
    const productsLink = isSubDir ? '../#products' : '#products';

    if (cart.length === 0) {
      drawerFooter.classList.add('is-hidden');
      drawerFooter.style.display = 'none';
      drawerBody.innerHTML = `
        <div class="drawer_empty">
          <div class="drawer_empty_icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <p class="drawer_empty_text">カートは空です</p>
          <a href="${productsLink}" class="drawer_empty_link" id="emptyFindBtn">商品を見つける</a>
        </div>
      `;
      return;
    }

    drawerFooter.classList.remove('is-hidden');
    drawerFooter.style.display = '';
    let subtotal = 0;

    drawerBody.innerHTML = cart.map((item, index) => {
      const itemTotal = item.price * item.qty;
      subtotal += itemTotal;

      return `
        <div class="drawer_item" data-index="${index}">
          <img src="${resolveImgPath(item.img)}" alt="${item.title}" class="drawer_item_img">
          <div class="drawer_item_info">
            <div class="drawer_item_top">
              <div>
                <span class="drawer_item_cat">${item.cat || 'ITEM'}</span>
                <h3 class="drawer_item_name">${item.title}</h3>
              </div>
              <span class="drawer_item_price">¥${itemTotal.toLocaleString()}</span>
            </div>
            <div class="drawer_qty_box">
              <button type="button" class="drawer_qty_btn js-minus" aria-label="数量を減らす">−</button>
              <span class="drawer_qty_num">${item.qty}</span>
              <button type="button" class="drawer_qty_btn js-plus" aria-label="数量を増やす">＋</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (drawerSubtotalPrice) {
      drawerSubtotalPrice.textContent = `¥${subtotal.toLocaleString()}`;
    }
  };

  // チェックアウトページの「ご注文内容」サマリー描画
  const renderCheckoutSummary = () => {
    const summaryList = document.getElementById('orderSummaryList');
    if (!summaryList) return;

    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = subtotal >= 8800 || subtotal === 0 ? 0 : 660;
    const total = subtotal + shipping;

    if (cart.length === 0) {
      summaryList.innerHTML = '<p style="font-size:14px; opacity:0.7;">現在カートに商品は入っていません。</p>';
      return;
    }

    const itemsHtml = cart.map(item => `
      <div class="order_item">
        <span>${item.title} × ${item.qty}</span>
        <span>¥${(item.price * item.qty).toLocaleString()}</span>
      </div>
    `).join('');

    summaryList.innerHTML = `
      ${itemsHtml}
      <div class="order_item" style="border:none; margin-bottom:0;">
        <span>送料（8,800円以上で無料）</span>
        <span>${shipping === 0 ? '無料' : '¥' + shipping.toLocaleString()}</span>
      </div>
      <div class="order_total">
        <span>お支払い合計（税込）</span>
        <strong>¥${total.toLocaleString()}</strong>
      </div>
    `;
  };

  // ドロワー開閉
  const openDrawer = () => {
    if (!cartDrawer || !cartOverlay) return;
    toggleSpMenu(true);
    renderDrawer();
    cartDrawer.classList.add('is-open');
    cartOverlay.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  };

  const closeDrawer = () => {
    if (!cartDrawer || !cartOverlay) return;
    cartDrawer.classList.remove('is-open');
    cartOverlay.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    renderCheckoutSummary();
  };

  // ドロワー内の数量増減（＋ / −）
  if (drawerBody) {
    drawerBody.addEventListener('click', (e) => {
      if (e.target.id === 'emptyFindBtn') {
        closeDrawer();
        return;
      }

      const itemEl = e.target.closest('.drawer_item');
      if (!itemEl) return;

      const cart = getCart();
      const idx = Number(itemEl.dataset.index);

      if (e.target.closest('.js-plus')) {
        cart[idx].qty += 1;
      } else if (e.target.closest('.js-minus')) {
        if (cart[idx].qty > 1) {
          cart[idx].qty -= 1;
        } else {
          cart.splice(idx, 1);
        }
      } else {
        return;
      }

      saveCart(cart);
      renderDrawer();
      updateHeaderBadge();
      syncAddButtons();
      renderCheckoutSummary();
    });
  }

  // 「カートに追加」ボタンクリック時の処理
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.cart_btn, #modalCartBtn');
    if (!addBtn) return;

    e.preventDefault();
    let itemData = null;

    const card = addBtn.closest('.product_card');
    if (card) {
      const id = card.dataset.id;
      const cat = (card.dataset.category || 'ITEM').toUpperCase();
      const title = card.querySelector('.card_title')?.textContent.trim() || '商品';
      const price = parseInt((card.querySelector('.card_price')?.textContent || '0').replace(/[^0-9]/g, ''), 10);
      const img = card.querySelector('img')?.getAttribute('src') || '';
      const selectedSize = card.querySelector('.size_btn.is-selected')?.dataset.size || '';

      itemData = {
        uid: selectedSize ? `${id}_${selectedSize}` : id,
        cat,
        title: selectedSize ? `${title}（${selectedSize}）` : title,
        price,
        img,
        qty: 1
      };
    } else if (addBtn.id === 'modalCartBtn') {
      if (addBtn.classList.contains('is-added')) {
        closeModal();
        openDrawer();
        return;
      }
      
      const id = addBtn.dataset.currentUid || '';
      const targetCard = document.querySelector(`.product_card[data-id="${id}"]`);
      const cat = document.getElementById('modalCat')?.textContent.trim() || 'ITEM';
      const baseTitle = document.getElementById('modalTitle')?.textContent.trim() || '商品';
      const selectedSize = targetCard?.querySelector('.size_btn.is-selected')?.dataset.size || '';
      const priceText = selectedSize
        ? (targetCard.querySelector('.card_price')?.textContent || '0')
        : (document.getElementById('modalPrice')?.textContent || '0');
      const price = parseInt(priceText.replace(/[^0-9]/g, ''), 10);
      const img = document.getElementById('modalImg')?.getAttribute('src') || '';

      itemData = {
        uid: selectedSize ? `${id}_${selectedSize}` : id,
        cat,
        title: selectedSize ? `${baseTitle}（${selectedSize}）` : baseTitle,
        price,
        img,
        qty: 1
      };
    }

    if (!itemData) return;

    const cart = getCart();
    const existing = cart.find(item => item.uid === itemData.uid);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push(itemData);
    }

    saveCart(cart);
    updateHeaderBadge(true);
    syncAddButtons();
  });

  // ドロワー関連トリガー登録（重複を排除）
  headerCart?.addEventListener('click', openDrawer);
  document.getElementById('backToCartBtn')?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  cartOverlay?.addEventListener('click', closeDrawer);
  document.getElementById('drawerResumeBtn')?.addEventListener('click', closeDrawer);

  // チェックアウトフォーム送信（デモ決済完了）
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      localStorage.removeItem(CART_KEY);
      updateHeaderBadge();
      renderCheckoutSummary();

      document.getElementById('checkoutFormArea').style.display = 'none';
      document.getElementById('pageHeader').style.display = 'none';
      document.getElementById('completeArea').classList.add('is-show');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 初期表示時の反映
  updateHeaderBadge();
  syncAddButtons();
  renderCheckoutSummary();


  // =====================================================
  // 2. プロダクトセクション（カテゴリー絞り込み・サイズ・詳細モーダル）
  // =====================================================
  const filterBtns = document.querySelectorAll('.product_btn');
  const productCards = document.querySelectorAll('.product_card');
  const sizeBtns = document.querySelectorAll('.size_btn');
  const modal = document.getElementById('productModal');
  const modalClose = document.getElementById('modalClose');

  const productDetails = {
    1: {
      cat: 'SKINCARE',
      title: 'ボタニカル セラム',
      price: '¥6,800 (税込)',
      img: 'img/botanical.png',
      detail: '無農薬で栽培された国産ハーブから抽出した植物エキスを100%配合。ガラスボトルと間伐材の木製キャップを採用し、肌への優しさと環境循環を両立したオーガニック美容液です。'
    },
    2: {
      cat: 'RELAXATION',
      title: '間伐材ブレンド 天然お香',
      price: '¥3,200 (税込)',
      img: 'img/wood_incense.png',
      detail: '森の生態系を守る過程で生まれる間伐材をアップサイクルした天然お香。合成香料は一切使用せず、深呼吸したくなる穏やかな木の香りと再生陶器トレイがセットになっています。'
    },
    3: {
      cat: 'FABRIC',
      title: 'フェアトレード ピローケース',
      price: '¥5,500 (税込)',
      img: 'img/cotton_cover.png',
      detail: '農薬や化学肥料を一切使わずに育てられた、フェアトレード認証のオーガニックコットン100%で仕立てたピローケース。頬に触れた瞬間に感じるなめらかで摩擦レスな肌触りが、一日の終わりの深いリラックスタイムへと導きます。寝室に静かに溶け込む落ち着いたアースカラーは、天然由来のやさしい風合い。毎晩の心地よい眠りが、生産者の正当な労働環境と豊かな土壌の保護につながる一枚です。（サイズ：43×63cm対応/封筒式）'
    },
    4: {
      cat: 'FOOD',
      title: 'ローチョコレート（板チョコ＆BOX）',
      price: '¥2,900 (税込)',
      img: 'img/chocolate.png',
      detail: '48℃以下の低温で丁寧に仕上げた「ロー（非加熱）製法」により、カカオ本来の芳醇な香りと栄養素をそのまま閉じ込めたカカオ75％のローチョコレート。白砂糖や乳製品は一切使用せず、有機アガベシロップのやさしい甘みで、夜のリラックスタイムにも罪悪感なく味わえます。フェアトレード認証カカオの採用により、カカオ農家の正当な対価と森林保全にもつながる再生紙ギフトボックス仕様です。（内容：板チョコ1枚＋キューブ6粒／ヴィーガン対応）'
    },
    5: {
      cat: 'FOOD',
      title: '無農薬 スペシャリティコーヒー',
      price: '100g ¥1,800 / 250g ¥4,200 / 500g ¥7,800 (税込)',
      img: 'img/coffee.png',
      detail: '豊かな森林の中で農薬や化学肥料を一切使わずに育てられた、フェアトレード認証のスペシャリティコーヒー。丁寧にハンドピックされた完熟豆をじっくり焙煎することで、雑味のない澄んだ甘みと深く穏やかな余韻を引き出しました。一杯の心地よいコーヒータイムが、生産農家の自立支援と森の生態系保全へとつながる環境配慮型クラフトパッケージ入りです。（中深煎り／3サイズ展開）'
    },
    6: {
      cat: 'RELAXATION',
      title: 'エッセンシャルオイル "Silent Forest"',
      price: '¥4,100 (税込)',
      img: 'img/oil.png',
      detail: '静寂に包まれた深い森の中で深呼吸をしているかのような、澄み切ったウッディ＆ハーバル調の100%天然ブレンド精油。合成香料は一切使用せず、オーガニック植物や国産樹木の枝葉から丁寧に抽出した純粋な香りだけを閉じ込めました。おやすみ前のひとときに使えば一日の緊張が静かにほどけ、森の未利用資源の有効活用にもつながる一滴です。（内容量：10ml／100%天然精油）'
    },
    7: {
      cat: 'FABRIC',
      title: '敏感肌用 オーガニックルームタオル',
      price: '¥3,600 (税込)',
      img: 'img/cotton_towel.png',
      detail: '農薬や化学肥料を一切使わない土壌で育てられた、フェアトレード認証のオーガニックコットン100%で織り上げたルームタオル。化学的な漂白や柔軟剤加工を施さず、綿本来のふっくらとした風合いを活かすことで、敏感肌の方やお子様にも安心の摩擦レスな柔らかさを実現しました。毎日の心地よいケアが生産者の支援と環境保全につながる一枚です。（サイズ：約34×80cm）'
    },
    8: {
      cat: 'SKINCARE',
      title: 'ボタニカル ディープローション',
      price: '¥5,400 (税込)',
      img: 'img/lotion.png',
      detail: '農薬や化学肥料に頼らず育った植物のエキスを100%配合した、みずみずしく濃密な高保湿ナチュラルローション。洗顔後の乾いた肌にすっとなじみ、角質層のすみずみまで潤いで満たします。動物由来原料不使用のヴィーガン処方に加え、容器にはリサイクルガラスボトルを採用し、肌を慈しむ時間が環境保全へとつながる一本です。（内容量：120ml／ヴィーガン処方）'
    }
  };

  // カテゴリー絞り込み
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const targetCategory = btn.dataset.filter;
      productCards.forEach(card => {
        const isMatch = targetCategory === 'all' || card.dataset.category === targetCategory;
        card.classList.toggle('is-hidden', !isMatch);

        if (isMatch) {
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = '';
        }
      });

      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  });

  // コーヒーのサイズ切り替え＆価格連動
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const parentCard = btn.closest('.product_card');
      parentCard.querySelectorAll('.size_btn').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const priceEl = parentCard.querySelector('.card_price');
      if (priceEl) priceEl.textContent = btn.dataset.price;

      syncAddButtons();
    });
  });

  // 商品詳細モーダルの開閉
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  productCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.cart_btn') || e.target.closest('.size_btn')) return;

      const id = card.dataset.id;
      const data = productDetails[id];
      if (!data || !modal) return;

      document.getElementById('modalCat').textContent = data.cat;
      document.getElementById('modalTitle').textContent = data.title;
      document.getElementById('modalPrice').textContent = data.price;
      const modalImg = document.getElementById('modalImg');
      modalImg.src = data.img;
      modalImg.alt = data.title;
      document.getElementById('modalDetail').textContent = data.detail;

      const modalBtn = document.getElementById('modalCartBtn');
      if (modalBtn) {
        modalBtn.dataset.currentUid = id;
        syncAddButtons();
      }

      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // =====================================================
  // 4. Story 記事データ ＆ モーダル制御
  // （※メモ感覚でここに追記するだけで記事詳細を更新可能）
  // =====================================================
  const storyArticles = {
    1: {
      date: '2026.10.15',
      title: '【肌にも地球にも優しく】摩擦レスなオーガニックコットンができるまで',
      img: 'img/story1.png',
      paragraphs: [
        '私たちが毎日肌に触れるファブリック製品には、3年以上農薬や化学肥料を使用していない健康な土壌で育てられたオーガニックコットンを採用しています。',
        '一般的な綿花栽培では大量の農薬や漂白剤が使われますが、Lienatureでは収穫後の化学的な柔軟加工も一切行いません。綿本来のふっくらとした空気層を保つことで、敏感肌の方でもストレスを感じない摩擦レスな肌触りを実現しました。',
        '生産者との直接取引（フェアトレード）を通じて、現地の労働環境と豊かな土壌を次世代へつなぐものづくりを続けています。'
      ]
    },
    2: {
      date: '2026.09.28',
      title: '極上の睡眠環境を整える、間伐材を活用したお香とエコ陶器の秘密',
      img: 'img/story2.png',
      paragraphs: [
        '日本の森林を健やかに保つためには、木々の成長に合わせて定期的な「間伐（間引き）」が欠かせません。しかし、切り出された間伐材の多くは未利用のまま山に残されてきました。',
        '私たちは国内の林業家と手を取り合い、香り高いヒノキやスギの間伐材を微粉末にして練り上げた100%天然お香を開発しました。合成香料を一切使わないため、煙まで柔らかく、深呼吸したくなる森の香りが広がります。',
        'セットの香立てには、製造過程で規格外となった陶磁器を粉砕して再利用した「再生陶器」を採用しています。'
      ]
    },
    3: {
      date: '2026.09.10',
      title: '資源を美しい循環へ。ガラスとウッドキャップが生むシンプルパッケージ',
      img: 'img/story3.png',
      paragraphs: [
        'スキンケアボトルの多くはプラスチック製ですが、使い終わったあとのリサイクル率には課題が残っています。',
        'Lienatureのセラムやローションでは、何度も水平リサイクルが可能な肉厚の国産リサイクルガラスボトルを採用しました。キャップ部分にもプラスチックを使わず、国産間伐材を一つひとつ削り出した木製キャップを組み合わせています。',
        '使い切るその日までインテリアとして心を満たし、使い終えたあとも地球の負担にならない循環型パッケージです。'
      ]
    }
  };

  const storyList = document.getElementById('storyList');
  const storyMask = document.getElementById('storyMask');
  const storyModal = document.getElementById('storyModal');
  const storyCloseBtns = document.querySelectorAll('.js-story-close');

  const openStoryModal = (storyId) => {
    const data = storyArticles[storyId];
    if (!data || !storyModal || !storyMask) return;

    document.getElementById('storyModalDate').textContent = data.date;
    document.getElementById('storyModalTitle').textContent = data.title;
    const modalImg = document.getElementById('storyModalImg');
    modalImg.src = data.img;
    modalImg.alt = data.title;

    // セキュリティ対策（XSS防止）：textContentで安全に段落要素を生成
    const bodyEl = document.getElementById('storyModalBody');
    bodyEl.innerHTML = '';
    data.paragraphs.forEach(text => {
      const p = document.createElement('p');
      p.textContent = text;
      bodyEl.appendChild(p);
    });

    storyMask.classList.add('appear');
    storyModal.classList.add('appear');
    storyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeStoryModal = () => {
    if (!storyModal || !storyMask) return;
    storyMask.classList.remove('appear');
    storyModal.classList.remove('appear');
    storyModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (storyList) {
    storyList.addEventListener('click', (e) => {
      const card = e.target.closest('.story_card');
      if (!card) return;
      openStoryModal(card.dataset.storyId);
    });
  }

  storyMask?.addEventListener('click', closeStoryModal);
  storyCloseBtns.forEach(btn => btn.addEventListener('click', closeStoryModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && storyModal?.classList.contains('appear')) {
      closeStoryModal();
    }
  });

  // =====================================================
  // 3. FAQ アコーディオンメニュー
  // =====================================================
  const quesTexts = document.querySelectorAll('.ques_text');
  const spins = document.querySelectorAll('.ques_text dd span');
  const ansTexts = document.querySelectorAll('.ans_text');

  quesTexts.forEach((ques, i) => {
    ques.addEventListener('click', () => {
      const isOpen = ansTexts[i].classList.contains('open');

      spins.forEach(span => span.classList.remove('spin'));
      ansTexts.forEach(ans => {
        ans.style.height = 0;
        ans.style.paddingTop = 0;
        ans.style.paddingBottom = 0;
        ans.classList.remove('open');
      });

      if (!isOpen) {
        spins[i].classList.add('spin');
        ansTexts[i].classList.add('open');
        ansTexts[i].style.height = `${ansTexts[i].scrollHeight + 16}px`;
        ansTexts[i].style.paddingTop = '0';
        ansTexts[i].style.paddingBottom = '16px';
      }
    });
  });
});
