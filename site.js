/* ============================================================
   SHIBA SUN HOME — 共通サイト設定（ナビ・ロゴ）
   © 株式会社シバ・サンホーム  無断複製・転用を禁じます
   ------------------------------------------------------------
   ▼ロゴを設定する：下の LOGO_SRC に画像パスを入れるだけ
     例) const LOGO_SRC = 'img/logo.png';
     （空のままだと「SHIBA SUN HOME」の文字ロゴを表示します）
   ============================================================ */
const LOGO_SRC = '';            // ★ここに自社ロゴ画像のパスを設定
const LOGO_ALT = '株式会社シバ・サンホーム';
const TEL = '0120154483';
const TEL_DISP = '0120-154-483';
const LINE_URL = 'https://lin.ee/ueeBddk';   // お客様用「友だち追加」リンク（LINE公式 lin.ee 短縮リンク）
const GA_ID = 'G-REFN8K7K95';  // 現行shibasun.jpと同じGA4プロパティ（データ継続）。本番shibasun.jpでのみ計測（下のガード参照）

// 主要導線（大きく表示）— 引き算：8項目に厳選
const NAV = [
  { href: 'index.html',    label: 'ホーム',     en: 'Home' },
  { href: 'iezukuri.html', label: '私たちの家づくり', en: 'Our Home Building' },
  { href: 'jisseki.html',  label: '建築実例',   en: 'Works' },
  { href: 'kengaku.html',  label: 'OB様邸見学',  en: "Owner's House" },
  { href: 'products.html', label: '商品・価格', en: 'Products' },
  { href: 'spec.html',     label: '性能・標準仕様', en: 'Spec' },
  { href: 'flow.html',     label: '家づくりの進め方', en: 'How We Build' },
  { href: 'company.html',  label: '会社案内',   en: 'Company' },
  { href: 'blog.html',     label: 'ブログ',     en: 'Blog' },
];
// そのほか（控えめに・小さく）— 消さずにたたむ
const NAV_SUB = [
  { href: 'quality.html',  label: '構造・性能' },
  { href: 'nara.html',     label: '奈良で建てる' },
  { href: 'nara-shi.html', label: '奈良市で建てる' },
  { href: 'hiraya.html',   label: '奈良で平屋を建てる' },
  { href: 'faq.html',      label: 'よくある質問' },
  { href: 'hajimete.html', label: 'はじめての方へ' },
  { href: 'lessons.html',  label: '後悔しない家づくり（動画）' },
  { href: 'members.html',  label: '私たち（代表紹介）' },
  { href: 'after.html',    label: 'アフター・保証' },
  { href: 'reform.html',   label: 'リフォーム' },
  { href: 'event.html',    label: '個別無料相談会' },
];
// 予約・資料（ボタン扱い）
const NAV_CV = [
  { href: 'reserve.html',  label: '来店予約' },
  { href: 'catalog.html',  label: '資料請求' },
];

// 資料請求のボタンを出さないページ。アフターはお住まいの方向けなので出さない。
const NO_DOC = ['catalog.html', 'reserve.html', 'reserve-after.html', 'after.html'];

(function () {
  // 現在ページの鍵。/catalog・/catalog.html・/event/ のどれで開いても同じ 'xxx.html' 形にそろえる。
  // （2026-09-06 サイト内リンクを拡張子なしに統一した。NAV等の比較はこの形のまま）
  const here = ((location.pathname.replace(/\/+$/, '').split('/').pop() || 'index').replace(/\.html$/, '')) + '.html';
  // 出力するURLは拡張子なし（canonical・sitemap と同じ形）
  const clean = h => h === 'index.html' ? '/' : '/' + h.replace(/\.html$/, '');

  // ---- 共通CSS（1ファイルで全ページに適用） ----
  const css = `
  /* 日本語の改行（全ページ共通） */
  /* ① 禁則：行頭に「、。ー っ ）」」が来ないようにする */
  /* ⓪ iPhoneの自動文字拡大を止める。これが無いと実機だけ文字が1.8倍になり
     「まじめにつ／くる品質。」のような語中改行が起きる（2026-08-30 専務がiPhone7で発見） */
  html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
  body{line-break:strict;overflow-wrap:break-word}
  h1,h2,h3,h4,p,li,dt,dd,figcaption,span{line-break:strict}
  /* ② 語の途中で改行しない（「無料。し／つこい営業」を防ぐ）
        ブラウザが言葉の切れ目を判断する。対応していないブラウザは無視するだけで崩れない */
  body,h1,h2,h3,h4,p,li,dt,dd,figcaption,summary,button,td,th,blockquote{word-break:auto-phrase}
  /* ③ 見出しは行の長さを均す／本文は最終行が1〜2文字だけにならないようにする */
  h1,h2,h3,h4{text-wrap:balance}
  p,li,dd,dt,figcaption,figcaption b,figcaption span,td,th,summary{text-wrap:pretty}

  /* 指で押す所は44pxを目安にする（2026-09-14 実測：ハンバーガー22px・フッター15pxだった） */
  .nav-toggle{position:relative;width:44px;height:44px;background:none;border:none;cursor:pointer;padding:11px 7px;z-index:402}
  .nav-toggle span{left:7px;width:30px}
  .nav-toggle span:nth-child(1){top:11px}.nav-toggle span:nth-child(2){top:21px}.nav-toggle span:nth-child(3){top:31px}
  body.nav-open .nav-toggle span:nth-child(1){transform:translateY(10px) rotate(45deg)}
  body.nav-open .nav-toggle span:nth-child(3){transform:translateY(-10px) rotate(-45deg)}
  footer a{display:inline-block;padding:8px 4px}
  footer .fl{padding:0}
  .nav-toggle span{position:absolute;left:0;width:100%;height:1.6px;background:var(--ink,#1c1c1a);transition:.3s}
  .nav-toggle span:nth-child(1){top:0}.nav-toggle span:nth-child(2){top:10px}.nav-toggle span:nth-child(3){top:20px}
  body.nav-open .nav-toggle span{background:#fff}
  body.nav-open .nav-toggle span:nth-child(1){transform:translateY(10px) rotate(45deg)}
  body.nav-open .nav-toggle span:nth-child(2){opacity:0}
  body.nav-open .nav-toggle span:nth-child(3){transform:translateY(-10px) rotate(-45deg)}
  .nav-overlay{position:fixed;inset:0;z-index:400;background:#161614;color:#fff;display:flex;flex-direction:column;justify-content:flex-start;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:30px 32px;opacity:0;visibility:hidden;transition:opacity .35s}
  .nav-inner{margin:auto 0;width:100%}
  body.nav-open{overflow:hidden}
  body.nav-open .nav-overlay{opacity:1;visibility:visible}
  .nav-overlay a{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:13px 0;border-bottom:1px solid rgba(255,255,255,.10);color:#fff;text-decoration:none;font-family:'Zen Kaku Gothic New',sans-serif;font-weight:400;transform:translateY(10px);opacity:0;transition:transform .4s,opacity .4s,color .2s,padding-left .3s}
  body.nav-open .nav-overlay a{transform:none;opacity:1}
  .nav-overlay a .nj{font-size:14px;letter-spacing:.14em;line-height:1.5}
  .nav-overlay a .ne{font-family:'Jost',sans-serif;font-size:8.5px;letter-spacing:.28em;color:#7c7a75;text-transform:uppercase;white-space:nowrap}
  .nav-overlay a.cur .nj{color:#fff;position:relative}
  .nav-overlay a.cur .nj::after{content:"";position:absolute;left:0;right:0;bottom:-5px;height:1px;background:rgba(255,255,255,.5)}
  .nav-overlay a.cur .ne{color:#c9c6c0}
  .nav-overlay a:hover{padding-left:6px}
  .nav-overlay a:hover .ne{color:#b7b5b1}
  .nav-cv{display:flex;gap:10px;margin-top:24px}
  .nav-cv a{flex:1;justify-content:center!important;padding:13px 0!important;border:1px solid rgba(255,255,255,.55)!important;border-radius:2px;font-size:14px!important;letter-spacing:.08em!important;color:#fff!important;transform:none!important;opacity:1!important}
  .nav-cv a:first-child{background:#fff!important;color:#161614!important;border-color:#fff!important}
  .nav-sub-h{margin-top:26px;font-family:'Jost',sans-serif;font-size:10px;letter-spacing:.28em;color:#82817e;text-transform:uppercase}
  .nav-sub{display:flex;flex-wrap:wrap;gap:4px 20px;margin-top:12px}
  .nav-sub a{display:inline-block!important;padding:5px 0!important;border-bottom:none!important;font-size:13px!important;letter-spacing:.04em!important;font-weight:400!important;color:#b7b5b1!important;transform:none!important;opacity:1!important}
  .nav-sub a.cur{color:#fff!important}
  .nav-tel{margin-top:24px;flex-direction:column!important;align-items:flex-start!important;gap:3px!important;font-family:'Jost',sans-serif!important;font-size:18px!important;letter-spacing:.06em!important;border-bottom:none!important;color:#fff!important}
  .nav-tel small{display:block;font-family:'Noto Sans JP',sans-serif;font-size:10px;letter-spacing:.16em;color:#9b978f;margin-top:4px}
  .logo-img{height:30px;width:auto;display:block}
  .fixed-cta.three{grid-template-columns:repeat(3,1fr)!important}
  .fixed-cta.reserve-first{grid-template-columns:.8fr 1.2fr 2fr!important}.fixed-cta.reserve-first a{font-size:12px!important;letter-spacing:.03em!important;padding:0 3px}.fixed-cta.reserve-first .fc-reserve{background:#20211e!important;color:#fff!important;font-weight:500}
  /* 資料請求を下の固定バーに入れる。いちばん軽い申し込みなのに月29回しか
     ページに届いていなかった（2026-08-30） */
  .fixed-cta.four{grid-template-columns:.8fr .9fr 1.1fr 1.7fr!important}.fixed-cta.four .fc-reserve{background:#20211e!important;color:#fff!important;font-weight:500}
  .fixed-cta.four a{font-size:11.5px!important;letter-spacing:.04em!important;padding:0 2px}
  .fixed-cta.four .fc-line{gap:3px}
  .fixed-cta .fc-doc{display:flex;align-items:center;justify-content:center;background:#fff;color:var(--ink,#1a1a1a);
    font-family:'Noto Sans JP',sans-serif;text-decoration:none;border-right:1px solid var(--linec,#e8e8e6)}
  .fixed-cta .fc-doc:hover{background:#fafaf8}
  .fixed-cta .fc-line{display:flex;align-items:center;justify-content:center;gap:5px;background:#fff;color:var(--ink,#1a1a1a);font-family:'Noto Sans JP',sans-serif;font-size:12px;letter-spacing:.14em;text-decoration:none;border-right:1px solid var(--linec,#e8e8e6)}
  .fixed-cta .fc-line .lw{font-family:'Jost',sans-serif;font-weight:600;letter-spacing:.04em;font-size:13px;color:#06c755}
  .fixed-cta .fc-line:hover{background:#fafaf8}
  /* ページの途中に置く資料請求への道。
     資料請求のリンクは各ページの一番下にしか無く、そこまで下りた人しか押せなかった。
     7/30〜9/5で 会社案内149人→2回・代表紹介95人→0回・実例76人→1回・性能35人→0回。 */
  .mid-cta{max-width:760px;margin:48px auto;padding:26px 20px;text-align:center;
    border-top:1px solid var(--linec,#e8e8e6);border-bottom:1px solid var(--linec,#e8e8e6)}
  /* 2026-09-11 専務：カタログの写真が上・ボタンが下・スマホで見やすい正方形っぽい枠（BESSの冊子写真＋積水の簡潔さ） */
  .mid-cta .mc-in{display:flex;flex-direction:column;align-items:center;gap:0;text-align:center;max-width:360px;margin:0 auto}
  .mid-cta .mc-img{width:220px;height:auto;display:block}
  .mid-cta .mc-tx{margin-top:14px}
  .mid-cta .mc-in p{margin:6px 0 0;font-size:12.5px;line-height:1.9}
  .mid-cta .mc-in a{width:100%;min-width:0;margin-top:14px}
  .mid-cta .mc-t{font-family:'Zen Kaku Gothic New',sans-serif;font-size:17px;font-weight:500;letter-spacing:.06em;line-height:1.6;margin-top:6px}
  .mid-cta .mc-kit{list-style:none;margin:12px 0 0;padding:0;text-align:left;display:grid;gap:7px}
  .mid-cta .mc-kit li{position:relative;padding-left:15px;font-size:12.5px;letter-spacing:.02em;line-height:1.5}
  .mid-cta .mc-kit b{font-weight:500}
  .mid-cta .mc-kit li::before{content:"";position:absolute;left:0;top:.58em;width:5px;height:5px;border:1px solid var(--ink,#1a1a1a);border-radius:50%}
  .mid-cta .mc-kit small{display:block;font-size:11px;font-weight:300;color:var(--gray,#767674);letter-spacing:.02em;margin-top:2px}
  .mid-cta .mc-note{font-size:11.5px !important;color:var(--gray,#767674);margin:12px 0 0 !important}
  /* PC＝積水ハウスの型：左に写真、右に見出し・一文・ボタン（2026-09-11 専務） */
  @media(min-width:760px){
    .mid-cta{padding:0;border:1px solid var(--linec,#e8e8e6);border-top-width:1px;border-bottom-width:1px}
    .mid-cta .mc-in{display:grid;grid-template-columns:300px minmax(0,1fr);grid-template-rows:auto auto;max-width:none;gap:0;text-align:left;align-items:center}
    .mid-cta .mc-img{width:300px;grid-column:1;grid-row:1/3;align-self:center}
    .mid-cta .mc-tx{margin:0;padding:34px 40px 0;grid-column:2;grid-row:1;align-self:end}
    .mid-cta .mc-t{font-size:22px;margin-top:8px}
    .mid-cta .mc-in p{font-size:13.5px;margin-top:10px}
    .mid-cta .mc-kit{grid-template-columns:1fr 1fr;gap:8px 22px;margin-top:14px}
    .mid-cta .mc-in a{width:auto;min-width:290px;margin:18px 40px 34px;grid-column:2;grid-row:2;align-self:start;justify-self:start}
  }
  .mid-cta .mc-en{font-family:'Jost',sans-serif;font-size:10px;letter-spacing:.3em;
    color:var(--gray,#767674);text-transform:uppercase}
  .mid-cta p{font-size:13px;font-weight:300;line-height:2;color:var(--ink,#1a1a1a);margin:10px 0 18px}
  .mid-cta .mc-in a{width:100%;min-width:0}
  .mid-cta a{display:inline-flex;align-items:center;justify-content:center;min-width:290px;
    padding:15px 24px;background:var(--ink,#1a1a1a);color:#fff;font-family:'Noto Sans JP',sans-serif;
    font-size:12.5px;letter-spacing:.16em;text-decoration:none;transition:opacity .25s}
  .mid-cta a:hover{opacity:.82}
  @media(max-width:480px){
    .mid-cta{margin:44px auto;padding:26px 20px}
    .mid-cta a{min-width:0;width:100%}
  }
  /* PCには資料請求の常設ボタンが無かった。下の追従バーは900px未満だけで消える。
     PCの人は、ハンバーガーを開くかページの一番下まで下りないと資料請求に行けない
     （8/1〜9/5でPC366人・スマホ328人。ほぼ半分がPC）。ヘッダーに置く。 */
  .head-right{display:flex;align-items:center;gap:20px;margin-left:auto}
  .head-doc{display:none}
  @media(min-width:900px){
    .head-doc{display:inline-flex;align-items:center;justify-content:center;
      padding:9px 18px;border:1px solid currentColor;
      font-family:'Noto Sans JP',sans-serif;font-size:11px;letter-spacing:.2em;
      text-decoration:none;color:var(--ink,#1a1a1a);transition:background .3s,color .3s,border-color .3s}
    .head-doc:hover{background:var(--ink,#1a1a1a);color:#fff;border-color:var(--ink,#1a1a1a)}
    /* トップは写真の上に透明のヘッダーが乗る。下ろすまでは白抜き */
    #header:not(.scrolled) .head-doc{color:#fff;border-color:#fff}
    #header:not(.scrolled) .head-doc:hover{background:#fff;color:var(--ink,#1a1a1a)}
  }
  .line-fab{position:fixed;right:16px;bottom:74px;z-index:150;display:inline-flex;align-items:center;gap:6px;height:46px;padding:0 17px;border-radius:24px;background:#06c755;box-shadow:0 4px 14px rgba(0,0,0,.22);color:#fff;font-family:'Noto Sans JP',sans-serif;font-size:12.5px;letter-spacing:.04em;font-weight:500;text-decoration:none;white-space:nowrap}
  .line-fab .lw{font-family:'Jost',sans-serif;font-weight:700;letter-spacing:.02em}
  .line-fab:hover{filter:brightness(.96)}
  @media(min-width:900px){
    .nav-overlay{align-items:center}
    .nav-inner{max-width:620px}
    .nav-overlay a{padding:15px 0}
    .nav-overlay a .nj{font-size:17px}
    .nav-overlay a .ne{font-size:9px}
    .line-fab{bottom:24px}
  }
  /* 改行の最適化：見出しは行を均等に、本文は最後の1〜2文字の孤立を防ぐ */
  h1,h2,h3{text-wrap:balance}
  p,li,.lead,.sub,.note,.sim-note,.rsv-note,.enote,.pickhint{text-wrap:pretty}
  /* ここで囲んだ語は絶対に途中で折り返さない */
  /* ⚠️ページ側の「span{display:block}」を必ず打ち消す。効かないと語が単独行になる（2026-07-26に実例ページで発生） */
  /* 文中のリンクは「押せる」と分かる形にする（2026-08-30 専務指摘。
     下線が細いだけだと本文の強調線と見分けがつかなかった）
     白地 = .tlink（黒い下線＋少し太い文字）／写真の上 = .plink（白い下線＋文字の影） */
  .tlink{color:var(--ink,#1a1a1a);font-weight:500;border-bottom:1.5px solid currentColor;padding-bottom:2px;transition:.2s}
  .tlink:hover{background:#efeeeb}
  .plink{color:#fff;font-weight:500;letter-spacing:.06em;border-bottom:1.5px solid rgba(255,255,255,.92);
    padding-bottom:3px;text-shadow:0 1px 10px rgba(0,0,0,.5),0 0 24px rgba(0,0,0,.3)}
  /* .nb はページ側の span への装飾（枠・背景）を絶対に拾わない。
     拾うと「土地さがし」だけ二重の枠に見える（2026-08-30 /flow で発生） */
  .nb{display:inline!important;white-space:nowrap;border:0!important;background:none!important;
    padding:0!important;margin:0!important;border-radius:0!important;box-shadow:none!important;
    color:inherit!important;font:inherit!important;letter-spacing:inherit!important}
  .no,.rank{white-space:nowrap}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---- 途中で切れると読みにくい語を、折り返し禁止で包む ----
  // ブラウザの言葉区切り（word-break:auto-phrase）でも切れてしまう語を、実測で拾って登録している
  const NOBREAK = ['シバサンホーム','チームシバサン会','関西国際空港','大工社長','人となり','突き板',
    'お問い合わせ','立ち上がり','マーク付き','部屋どうし','ひと続き','わがまま','おおよそ','しがちな',
    '自由度','見た目','落として','落とさず','落とし','を通じて','として','という','により','による',
    '明るさ','ぜひ','部屋','にくく','によって','間に合わ',
    '土地さがし','日当たり','ようへき','にとって','なければ','ふさがって','詰まって','はらみ','水抜き穴'];
  (function nobreak(){
    const re = new RegExp('(' + NOBREAK.sort((a,b)=>b.length-a.length).join('|') + ')', 'g');
    const skip = 'script,style,textarea,code,pre,title,.nb';
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n){
        if (!n.nodeValue || !re.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        return n.parentElement && n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    const targets = []; let n;
    while ((n = w.nextNode())) targets.push(n);
    targets.forEach(node => {
      const frag = document.createDocumentFragment();
      let last = 0; const s = node.nodeValue; re.lastIndex = 0; let m;
      while ((m = re.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        const sp = document.createElement('span'); sp.className = 'nb'; sp.textContent = m[0];
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  })();

  // ---- 記号が行頭に来ないようにする ----
  // 「2026年の住宅補助金／｜奈良で家を建てる人」のように、区切りの「｜」が
  // 次の行の頭に落ちると、置き忘れた記号に見える（2026-08-30 コラム一覧で発生）。
  // 直前の1文字とくっつけて折り返させない。
  (function kigouAtama(){
    const re = /.[｜|]/g;
    const skip = 'script,style,textarea,code,pre,title,.nb';
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n){
        if (!n.nodeValue || !/[｜|]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        return n.parentElement && n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    const targets = []; let n;
    while ((n = w.nextNode())) targets.push(n);
    targets.forEach(node => {
      const frag = document.createDocumentFragment();
      let last = 0; const s = node.nodeValue; re.lastIndex = 0; let m;
      while ((m = re.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        const sp = document.createElement('span'); sp.className = 'nb'; sp.textContent = m[0];
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  })();

  // ---- ロゴ画像の差し替え（LOGO_SRC が設定されていれば） ----
  if (LOGO_SRC) {
    document.querySelectorAll('a.logo').forEach(a => {
      a.innerHTML = '<img class="logo-img" src="' + LOGO_SRC + '" alt="' + LOGO_ALT + '">';
    });
  }

  // ---- ハンバーガー＋メニュー注入 ----
  const header = document.querySelector('header');
  if (!header) return;
  // 既存の右側リンク（← Home / Contact）は撤去してメニューに集約
  header.querySelectorAll('.back, .head-cta').forEach(el => el.remove());

  const btn = document.createElement('button');
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-label', 'メニューを開く');
  btn.innerHTML = '<span></span><span></span><span></span>';

  // ヘッダーの右側をひとまとめにする（資料請求＋ハンバーガー）。
  // 資料請求ページ自身と、予約・アフターの各ページには出さない（下の追従バーと同じ決め）。
  const right = document.createElement('div');
  right.className = 'head-right';
  if (NO_DOC.indexOf(here) < 0) {
    const hd = document.createElement('a');
    hd.className = 'head-doc';
    hd.href = '/catalog';
    hd.textContent = '資料請求';
    right.appendChild(hd);
  }
  right.appendChild(btn);
  header.appendChild(right);

  const ov = document.createElement('nav');
  ov.className = 'nav-overlay';
  ov.setAttribute('aria-label', 'メインメニュー');
  const cur = h => h === here ? 'cur' : '';
  ov.innerHTML = '<div class="nav-inner">' +
    NAV.map(p => `<a href="${clean(p.href)}" class="${cur(p.href)}"><span class="nj">${p.label}</span><span class="ne">${p.en}</span></a>`).join('') +
    `<div class="nav-cv">` + NAV_CV.map(p => `<a href="${clean(p.href)}" class="${cur(p.href)}">${p.label}</a>`).join('') + `</div>` +
    `<div class="nav-sub-h">そのほか</div>` +
    `<div class="nav-sub">` + NAV_SUB.filter(p => here !== 'index.html' || !['nara.html', 'nara-shi.html'].includes(p.href)).map(p => `<a href="${clean(p.href)}" class="${cur(p.href)}">${p.label}</a>`).join('') + `</div>` +
    `<a class="nav-tel" href="tel:${TEL}">${TEL_DISP}<small>受付 9:00-18:00（水曜定休）</small></a></div>`;
  document.body.appendChild(ov);

  btn.addEventListener('click', () => document.body.classList.toggle('nav-open'));
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('a')) document.body.classList.remove('nav-open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('nav-open'); });


  // ---- ページの途中の資料請求（<div data-cta="doc"></div> を置いた所に出る）----
  document.querySelectorAll('[data-cta="doc"]').forEach(function (el) {
    if (NO_DOC.indexOf(here) >= 0) { el.remove(); return; }   // 資料請求・予約・アフターには出さない
    el.className = 'mid-cta';
    el.innerHTML =
      '<div class="mc-in">' +
        '<img class="mc-img" src="img/catalog/set-book.webp" width="978" height="730" alt="シバサンホームの資料" loading="lazy" decoding="async">' +
        '<div class="mc-tx"><div class="mc-en">Catalog</div>' +
        '<h3 class="mc-t">価格も仕様も、まずは資料で。</h3>' +
        // 何が届くのかを押す前に見せる（2026-09-13 専務「いま何が届くのか分からないまま押させている」）。
        // 中身は catalog.html の01〜04と同じ言葉にそろえる。ずれたら両方直す
        '<ul class="mc-kit">' +
          '<li><b>商品ラインアップ＆価格表</b><small>坪単価・総額の目安（税込）</small></li>' +
          '<li><b>施工事例集</b><small>外観・LDK・キッチンの実例写真</small></li>' +
          '<li><b>性能と標準仕様のご案内</b><small>耐震等級3・高断熱・高気密</small></li>' +
          '<li><b>家づくりの進め方・資金計画ガイド</b><small>土地探しからお引き渡しまで</small></li>' +
        '</ul>' +
        '<p class="mc-note">無料。メールか郵送でお届けします。</p></div>' +
        '<a href="/catalog">カタログ資料請求（無料）</a>' +
      '</div>';
  });

  // ---- LINE フローティングボタン（LINE_URL を設定したときだけ表示）----
  // 資料請求ページの追従バーは「電話｜資料を請求する」に固定する。
  // フォームのページに別の出口を足すと資料請求が減る（専務の決まり）。
  const NO_LINEBAR = ['catalog.html'];
  if (LINE_URL && NO_LINEBAR.indexOf(here) < 0) {
    const bar = document.querySelector('.fixed-cta');
    const mkLine = (cls) => {
      const a = document.createElement('a');
      a.className = cls;
      a.href = LINE_URL; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'LINEで聞く');
      a.innerHTML = '<span class="lw">LINE</span>で聞く';
      a.addEventListener('click', () => { if (window.gtag) window.gtag('event', 'line_click'); });
      return a;
    };
    if (bar && bar.dataset.reservePriority === 'true') {
      // トップは予約を主役にした3ボタンをHTML側で定義。資料請求・LINEを重ねない。
    } else if (bar) {
      // 下の固定バーを「電話｜LINE｜資料請求｜来店予約」にする（写真の上に浮かせない）
      if (!bar.querySelector('.fc-line')) {
        const tel = bar.querySelector('.fc-tel');
        const line = mkLine('fc-line');
        const reserveFirst = !!bar.querySelector('.fc-reserve') && NO_DOC.indexOf(here) < 0;
        if (!reserveFirst) {
          if (tel && tel.nextSibling) bar.insertBefore(line, tel.nextSibling);
          else bar.appendChild(line);
        }

        // 資料請求は、いちばん気軽な申し込みなのに入口が細かった。
        // 資料請求ページ自身と、予約・アフターの各ページには足さない。
        const rsv = bar.querySelector('.fc-reserve');
        const noDoc = NO_DOC;
        if (reserveFirst && rsv) rsv.textContent = '無料相談を予約';
        if (rsv && noDoc.indexOf(here) < 0 && !bar.querySelector('.fc-doc')) {
          const doc = document.createElement('a');
          doc.className = 'fc-doc'; doc.href = '/catalog';
          doc.textContent = '資料請求';
          bar.insertBefore(doc, rsv);
          bar.classList.add('reserve-first');
        } else {
          bar.classList.add(reserveFirst ? 'reserve-first' : 'three');
        }
      }
    } else {
      document.body.appendChild(mkLine('line-fab'));
    }
    // アフターページ等の「LINEで相談」ボタンも有効化
    document.querySelectorAll('a.hbtn.line').forEach(a => {
      a.href = LINE_URL; a.target = '_blank'; a.rel = 'noopener'; a.onclick = null;
      const ph = a.querySelector('.fillin'); if (ph) ph.remove();
    });
  }

  // ---- 資料請求ボタンのクリックを数える ----
  // いままで「見られていない」のか「見たけど押されていない」のかが分からなかった。
  // どの置き場所（ヘッダー／途中／下の追従バー／ページ末尾）が押されているかも一緒に記録する。
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href="/catalog"],a[href="catalog.html"]');
    if (!a || !window.gtag) return;
    let where = 'other';
    if (a.closest('.fixed-cta')) where = 'bar';            // 下の追従バー
    else if (a.closest('.mid-cta')) where = 'mid';         // ページ途中
    else if (a.closest('.nav-overlay')) where = 'menu';    // ハンバーガー
    else if (a.classList.contains('head-doc')) where = 'header';
    else if (a.closest('footer')) where = 'footer';
    else if (a.closest('.hero,.hbtn,.cta-inline,.cbtn')) where = 'cta';
    window.gtag('event', 'doc_click', { where: where, page: here });
  });

  // ---- 電話タップの計測（成果として記録）----
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (t && window.gtag) window.gtag('event', 'tel_click');
  });

  // ---- フッターにプライバシーポリシーをひっそり追加（全ページ共通）----
  document.querySelectorAll('footer').forEach(f => {
    if (f.querySelector('a[href="privacy.html"],a[href="/privacy"]')) return;
    const d = document.createElement('div');
    d.style.cssText = 'margin-top:12px;font-size:10px;letter-spacing:.1em;opacity:.55';
    d.innerHTML = '<a href="/privacy" style="color:inherit">プライバシーポリシー</a>';
    f.appendChild(d);
  });

  // ---- スマホの改行崩れ番人（全ページ共通・2026-07-22 専務指示）----
  // センター寄せの文章が2行以上に折り返す場合だけ、自動で左揃えに切り替える。
  // 1行に収まる短いキャッチはセンターのまま。意図的な短い行（brで整えた詩的な行）も触らない。
  // 熟語の行またぎ（「職↵人」「ではあ↵りません」）が"AI感"を出すのを防ぐのが目的。
  function fixCenteredText() {
    if (window.innerWidth >= 600) return;
    document.querySelectorAll('p,li,dd,figcaption').forEach(el => {
      if (el.dataset.keepCenter !== undefined) return;           // data-keep-center で除外可
      const t = (el.innerText || '').trim();
      if (t.replace(/\n/g, '').length < 24) return;              // 短文はそのまま
      const cs = getComputedStyle(el);
      if (cs.textAlign !== 'center' || cs.display === 'none') return;
      const frs = el.innerHTML.split(/<br[^>]*>/i).map(s => s.replace(/<[^>]+>/g, '').trim());
      if (frs.length > 1 && frs.every(f => f.length <= 22)) return; // brで整えた短い行は意図的
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.8;
      if (el.getBoundingClientRect().height > lh * 1.5) el.style.textAlign = 'left';
    });
  }
  fixCenteredText();
  window.addEventListener('load', fixCenteredText);              // Webフォント適用後にもう一度
  let fcTimer; window.addEventListener('resize', () => { clearTimeout(fcTimer); fcTimer = setTimeout(fixCenteredText, 200); });

  // ---- GA4 アクセス解析（GA_ID 設定 かつ 本番ドメイン shibasun.jp のときだけ有効）----
  // ローカル・プレビュー・他ドメインでは計測しない（テストのニセ数字でデータを汚さないため）
  // 自分たちの見回りを数字に入れない。
  // 事務所のパソコンから /reserve を直接開いた回数が28日で72あり、
  // 「開いた人」の数が本物のお客様より多く見えていた。
  // 専務・社員は https://www.shibasun.jp/?noga=1 を一度開けば、その端末は以後数えない
  // （元に戻すときは ?noga=0）。
  var NOGA = false;
  try {
    if (location.search.indexOf('noga=1') >= 0) localStorage.setItem('shibasun_noga', '1');
    if (location.search.indexOf('noga=0') >= 0) localStorage.removeItem('shibasun_noga');
    NOGA = localStorage.getItem('shibasun_noga') === '1';
  } catch (e) { }
  if (GA_ID && !NOGA && /(^|\.)shibasun\.jp$/i.test(location.hostname)) {
    const g = document.createElement('script'); g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }
})();
