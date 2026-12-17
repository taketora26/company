import { useEffect, useState } from "react";
import { siteConfig } from "./siteConfig";

const concerns = [
  "相続した家を残したいが、管理を続けられない",
  "売却や解体以外の可能性も検討したい",
  "修繕にいくらかかるのか分からない",
  "遠方に住んでいて、頻繁に現地へ行けない",
  "民泊、賃貸、家族利用のどれが適しているか分からない",
];

const serviceGroups = [
  ["決める前に", [
    ["物件と立地の可能性確認", "建物の状態、立地、周辺環境、法令・自治体ルール、駐車場などを確認します。"],
    ["活用方法と概算収支の検討", "民泊、賃貸、売却、家族利用を比較し、必要な修繕と概算収支を整理します。"],
  ]],
  ["直すときに", [
    ["改修計画の作成", "残す部分と直す部分を見極め、予算や使い方、清掃・維持管理まで考えた計画をつくります。"],
    ["専門業者への発注支援・施工調整", "オーナー様と各専門業者が直接契約し、TigerWorksが仕様整理、発注支援、工程調整、現場確認を行います。"],
  ]],
  ["始めて、続けるために", [
    ["民泊・賃貸等の開始準備", "コンセプト、備品、撮影、掲載準備、利用案内、清掃体制を整えます。許認可は必要に応じ専門家と連携します。"],
    ["継続できる運営方法の設計", "予約、清掃、修繕、報告など、開業後に無理なく続けられる運営の流れを設計します。", true],
  ]],
];

const values = [
  ["家の記憶を尊重する", "古い柱、建具、畳、庭など、その家らしさを見極めて残します。"],
  ["現場と収支の両方から考える", "見た目だけでなく、修繕費、清掃、運営負担まで現実的に検討します。"],
  ["無理に民泊を勧めない", "賃貸、売却、家族利用も含め、その家と所有者に合う選択肢を考えます。"],
];

const flow = [
  ["まずは状況を伺います", "所在地、建物の状態、相続や管理の状況、残したい思いなどをお聞きします。"],
  ["可能性と進め方を整理します", "現地確認の要否や、比較すべき活用方法、必要な調査をご案内します。"],
  ["必要な支援をご提案します", "物件の状況とご希望に応じて、診断、改修計画、開業準備などの範囲をお見積もりします。"],
];

const nav = [
  ["#case", "再生事例"],
  ["#services", "事業内容"],
  ["#partners", "パートナーの方へ"],
  ["#company", "会社概要"],
  ["/about.html", "私たちについて"],
];

const kept = ["古い建具", "木の天井", "柱", "間取り", "この家らしい佇まい"];
const selfMade = ["床", "壁", "柱", "天井", "キッチン", "和室", "階段", "フローリング"];
const outsourced = [["外壁工事", "施工業者"], ["電気工事", "電気工事業者"], ["給湯器・ガス設備", "ガスの専門業者"], ["畳の表替え", "畳店"]];

function Photo({ src, alt, width, height, className = "", ...rest }) {
  return <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={className} {...rest} />;
}

export default function TigerWorksLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [ctaHidden, setCtaHidden] = useState(false);
  const [onPhoto, setOnPhoto] = useState(true);

  // 冒頭の写真に重なっている間だけ、ヘッダーを透かして白い文字にする
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setOnPhoto(entry.isIntersecting), { rootMargin: "-72px 0px 0px 0px" });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const close = (event) => event.key === "Escape" && setMenuOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [menuOpen]);

  // 問い合わせ欄・フッターが見えている間は、固定の相談ボタンを隠す
  useEffect(() => {
    const targets = ["contact", "site-footer"].map((id) => document.getElementById(id)).filter(Boolean);
    if (!targets.length || typeof IntersectionObserver === "undefined") return undefined;
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id)));
      setCtaHidden(visible.size > 0);
    }, { threshold: 0.15 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const managementText = siteConfig.managementServiceStatus === "available"
    ? "運営管理のご相談を受け付けています。"
    : "運営管理サービスは提供開始に向けて準備中です。";

  const openForm = () => setNotice(`相談フォームを開きます。送信後、${siteConfig.replyTime}にご連絡します。`);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">本文へ移動</a>
      <header className={`header${onPhoto && !menuOpen ? " on-photo" : ""}`}>
        <a href="#top" className="brand" aria-label="TigerWorks トップへ">
          <img src={onPhoto && !menuOpen ? "/works/logo_silver_bright.webp" : "/works/logo.webp"} alt="" width="40" height="40" />
          <span>TigerWorks</span>
        </a>
        <div className="header-actions">
          <a className="button small" href="#contact">空き家の活用を相談する</a>
          <button className="menu-button" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? "閉じる" : "メニュー"}
          </button>
        </div>
        {menuOpen && (
          <nav id="site-menu" className="site-menu" aria-label="メインナビゲーション">
            {nav.map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a href="#contact" onClick={() => setMenuOpen(false)}>空き家の活用を相談する</a>
          </nav>
        )}
      </header>

      <main id="main">
        <section id="top" className="hero">
          <picture>
            <source media="(max-width: 900px)" srcSet={siteConfig.images.heroMobile} />
            <img className="hero-photo" src={siteConfig.images.hero} alt="日が暮れた草花の家の外観。玄関と窓に灯りがともっている" width="1890" height="1260" fetchpriority="high" decoding="async" />
          </picture>
          <div className="wide hero-inner">
            <h1>愛された家を、<br />次の世代へ。</h1>
            <div className="hero-foot">
              <p className="hero-description">TigerWorksは、相続した空き家や古民家の可能性を見極め、改修の企画、民泊・賃貸などの活用設計、開業準備まで支援します。東京都多摩地域を中心に、売却や解体だけではない選択肢を一緒に考えます。</p>
              <div className="hero-actions">
                <a className="text-link" href="#case">草花の家の再生事例を見る</a>
                <p className="hero-note">活用方法が決まっていない段階でもご相談いただけます。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section concerns">
          <div className="wide split">
            <h2>このようなお悩みは<br />ありませんか。</h2>
            <ul className="concern-list">{concerns.map((concern) => <li key={concern}>{concern}</li>)}</ul>
          </div>
        </section>

        <section id="case" className="section case-section">
          <div className="wide">
            <h2>5年間空き家だった家に、<br />もう一度、人が集まる時間を。</h2>
            <p className="case-place">東京都あきる野市　Tiger House Kusabana</p>

            <div className="case-row case-a">
              <figure className="case-exterior">
                <Photo src={siteConfig.images.purchaseExterior} alt="購入したころの草花の家の外観。外壁は小豆色" width="1600" height="1205" />
                <figcaption>購入したころの外観</figcaption>
              </figure>
              <div className="case-text">
                <p className="lead">TigerWorksが最初に再生した草花の家は、約5年間、空き家になっていました。</p>
                <p>給湯器やガス設備は使えず、そのままでは暮らすことのできない状態でした。けれど、古い建具や木の天井、柱や間取りには、この家ならではの魅力が残っていました。</p>
              </div>
            </div>

            <div className="case-text case-mid">
              <p>自分たちの手で、床、壁、柱、天井、キッチン、和室、階段、フローリングなど、一部屋ずつ状態を確かめながら丁寧に修繕しました。</p>
              <p>一方で、外壁工事は施工業者へ、電気工事は電気工事業者へ、畳の表替えは畳店へ、給湯器とガス設備はガスの専門業者へ依頼しました。</p>
            </div>

            {/* 手を入れているところと、現在。縦1:横2の幅で並べると高さが揃う */}
            <div className="case-duo">
              <figure className="tall">
                <Photo src={siteConfig.images.renovationWork} alt="改修中の寝室。壁を黒く塗っている" width="1200" height="1594" />
                <figcaption>改修中の寝室</figcaption>
              </figure>
              <figure className="broad">
                <Photo src={siteConfig.images.bedroom} alt="同じ寝室の現在。黒く塗った壁と、木の天井、障子" width="1600" height="1067" />
                <figcaption>同じ寝室の現在。左奥が、塗った壁です。</figcaption>
              </figure>
            </div>
            <div className="case-duo">
              <figure className="broad">
                <Photo src={siteConfig.images.shelf} alt="現在のリビングの造り付けの棚" width="1600" height="1067" />
                <figcaption>現在の造り付けの棚</figcaption>
              </figure>
              <figure className="tall">
                <Photo src={siteConfig.images.shelfWork} alt="改修中の棚" width="2000" height="2667" />
                <figcaption>改修中の棚</figcaption>
              </figure>
            </div>

            {/* 同じ部屋の2枚。棚・天井・窓が同じ位置に来るよう切り出しを揃えている */}
            <div className="case-pair">
              <figure>
                <div className="frame">
                  <Photo className="shot-before" src={siteConfig.images.livingBefore} alt="空き家だったころの草花の家のリビング。木目の壁と造り付けの棚、折り上げ天井がある" width="1600" height="1205" />
                </div>
                <figcaption>空き家だったころのリビング</figcaption>
              </figure>
              <figure>
                <div className="frame">
                  <Photo className="shot-after" src={siteConfig.images.livingAfter} alt="再生後の草花の家のリビング。造り付けの棚と折り上げ天井を残し、床と壁を直した" width="1600" height="1067" />
                </div>
                <figcaption>現在の同じ部屋。造り付けの棚と折り上げ天井は、そのまま残しています。</figcaption>
              </figure>
            </div>

            <div className="case-text case-end">
              <p>自分たちでできる部分と、専門家へ任せる部分を見極めながら、その家らしさを残して再生。現在は、家族や友人が訪れ、新しい時間を過ごす一棟貸しの宿として活用されています。</p>
              <a className="text-link" href={siteConfig.stayUrl} target="_blank" rel="noopener noreferrer">再生後の宿を見る</a>
            </div>

            <figure className="case-wide">
              <Photo src={siteConfig.images.tatami} alt="木の天井と床の間を残して再生した現在の和室" width="1600" height="1067" />
              <figcaption>現在の和室</figcaption>
            </figure>

            <div className="record">
              <h3>誰が、どこを</h3>
              <dl>
                <div><dt>残したもの</dt><dd><ul>{kept.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
                <div><dt>自分たちで直したもの</dt><dd><ul>{selfMade.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
                <div><dt>専門業者に頼んだもの</dt><dd><ul>{outsourced.map(([item, who]) => <li key={item}>{item}<small>{who}</small></li>)}</ul></dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section id="services" className="section services">
          <div className="wide">
            <h2>TigerWorksができること。</h2>
            <p className="service-lead">民泊ありきではなく、その家に合った方法を考えます。活用方法が決まる前から、物件の確認、改修計画、始めるための準備までを一続きで考えます。</p>
            {serviceGroups.map(([group, items]) => (
              <div className="service-group" key={group}>
                <h3>{group}</h3>
                <div className="service-items">
                  {items.map(([title, body, isManagement]) => (
                    <article key={title}><h4>{title}</h4><p>{body}</p>{isManagement && <strong>{managementText}</strong>}</article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section values">
          <div className="wide values-grid">
            <figure className="values-photo">
              <Photo src={siteConfig.images.tokonoma} alt="草花の家の床の間。彫りのある床柱と掛け軸" width="1200" height="1334" />
              <figcaption>草花の家の床の間</figcaption>
            </figure>
            <div className="values-body">
              <h2>TigerWorksが<br />大切にする3つのこと。</h2>
              <div className="values-prose">{values.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
              <a className="text-link" href="/about.html">Mission・Vision・Valuesの詳細を見る</a>
            </div>
          </div>
        </section>

        <section className="section flow-section">
          <div className="wide split">
            <div className="split-head">
              <h2>決まっていない状態から、<br />順番に整理します。</h2>
              <p className="flow-note">初回相談は無料です。物件の状況と支援範囲に応じて、その後のお見積もりをご案内します。</p>
            </div>
            <ol className="flow-list">{flow.map(([title, body]) => <li key={title}><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
          </div>
        </section>

        <section id="partners" className="section partners">
          <div className="wide split">
            <h2>相続した家に悩むお客様へ、<br />もう一つの選択肢を。</h2>
            <div className="partner-body">
              <p>税理士、司法書士、不動産会社、遺品整理会社、空き家管理会社の皆様へ。TigerWorksは専門家の業務領域を尊重し、税務、登記、法律判断を代行しません。</p>
              <p>建物の現況、活用可能性、必要改修、運営可能性、概算収支を整理し、ご本人が意思決定できる材料を提供します。民泊が向かない場合には無理に勧めません。</p>
              <a className="button inverse" href="#contact">空き家の活用を相談する</a>
            </div>
          </div>
        </section>

        <section id="company" className="section company">
          <div className="wide split">
            <h2>運営会社について。</h2>
            <div className="company-body">
            <dl>{[["会社名", "株式会社TigerWorks"], ["設立", "2025年6月4日"], ["代表者", "代表取締役　池田 健虎"], ["所在地", "〒196-0033 東京都昭島市福島町908-33"], ["資本金", "480万円"], ["事業内容", "不動産賃貸業／古民家・築古戸建ての活用支援／民泊・宿泊施設の開業支援"]].map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
            <div className="pricing"><h3>ご相談費用について</h3>{siteConfig.pricingVisible ? <><p>料金の目安です。正式なお見積もりは現地確認後にご案内します。</p><ul>{siteConfig.pricing.map((item) => <li key={item.name}><span>{item.name}</span><strong>{item.price}</strong></li>)}</ul></> : <p>物件の状況と支援範囲に応じてお見積もりします。まずは無料相談で状況をお聞かせください。</p>}</div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <Photo className="contact-photo" src={siteConfig.images.garden} alt="" width="1575" height="1050" />
          <div className="wide contact-grid">
            <h2 className="contact-title">売るか、壊すか。<br />その前に、<br className="sp-br" />その家の可能性を<br />一緒に考えませんか。</h2>
            <div className="contact-body">
              <p>民泊や賃貸など、活用方法が決まっていない段階でもご相談いただけます。</p>
              <a className="button" href={siteConfig.contactFormUrl} target="_blank" rel="noopener noreferrer" onClick={openForm}>空き家の活用を相談する</a>
              {notice && <p className="form-notice" role="status">{notice}</p>}
              <p className="contact-note">お問い合わせは専用フォームより受け付けています。</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="site-footer">
        <div className="wide footer-grid">
          <div><img src="/works/logo_silver_bright.webp" alt="" width="42" height="42" /><strong>TigerWorks</strong><p>愛された家を、次の世代へ。</p></div>
          <nav aria-label="フッターナビゲーション">{nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}<a href="#contact">お問い合わせ</a><a href="/privacy.html">プライバシーポリシー</a></nav>
          <div><p>株式会社TigerWorks<br />東京都昭島市福島町908-33</p></div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} TigerWorks Inc.</div>
      </footer>
      <a className={`mobile-cta${ctaHidden ? " is-hidden" : ""}`} href="#contact">空き家の活用を相談する</a>
    </div>
  );
}
