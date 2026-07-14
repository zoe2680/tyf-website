import Image from "next/image";
import "./globals.css";

const nav = [
  ["關於 Zoe", "#about"],
  ["課程", "#courses"],
  ["作品", "#works"],
  ["Podcast", "#podcast"],
  ["學員成果", "#results"],
  ["加入會員", "#join"]
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#top">tYF.</a>
        <nav>
          {nav.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="heroCopy">
          <p className="eyebrow">tYF. creative life</p>
          <h1>創作，是我對這個世界說話的方式。</h1>
          <p className="lead">
            不是只教你一項技能，而是用深入的一對一陪伴，
            陪你在每個人生階段，慢慢走出自己的方向。
          </p>
          <div className="actions">
            <a className="primary" href="#courses">看看課程</a>
            <a className="secondary" href="#about">認識 Zoe</a>
          </div>
        </div>

        <div className="heroArt">
          <Image
            src="/tyf-bunny.png"
            alt="tYF 品牌兔子"
            width={720}
            height={720}
            priority
          />
        </div>
      </section>

      <section id="about" className="section split">
        <div>
          <p className="sectionNo">01</p>
          <h2>在撫育三個孩子的日子裡，我也一邊創業、一邊找回自己。</h2>
        </div>
        <p>
          我是 Zoe，三個孩子的媽媽，也是創作者與美甲老師。
          我相信，女性不需要等到生活完全準備好，才開始做自己的事。
          創作讓我在忙亂裡保留一個屬於自己的世界，也讓我有能力陪伴更多人走得更深。
        </p>
      </section>

      <section id="works" className="section">
        <p className="sectionNo">02</p>
        <h2>作品</h2>
        <div className="cards">
          <article><span>穿戴甲創作</span><h3>把情緒、故事與美感，畫進每一副作品裡。</h3></article>
          <article><span>品牌企劃</span><h3>讓作品不只是漂亮，而是能被記住。</h3></article>
          <article><span>展覽與合作</span><h3>讓創作走出工作室，進入更多人的生活。</h3></article>
        </div>
      </section>

      <section id="courses" className="section soft">
        <p className="sectionNo">03</p>
        <h2>課程</h2>
        <div className="courseGrid">
          <article>
            <p>線上課程</p>
            <h3>穿戴甲創作課</h3>
            <p>從基礎技法、美感建立，到風格與內容表達。</p>
            <a href="#join">了解課程</a>
          </article>
          <article>
            <p>深度陪伴</p>
            <h3>一對一陪跑</h3>
            <p>不是制式教材，而是依照你的生活、卡點與目標，陪你做出真正能執行的路線。</p>
            <a href="#join">預約了解</a>
          </article>
        </div>
      </section>

      <section id="podcast" className="section split">
        <div>
          <p className="sectionNo">04</p>
          <h2>Podcast</h2>
        </div>
        <p>
          關於創作、母職、人生轉折與女性成長。
          有些話適合寫成文章，有些故事，適合用聲音慢慢說。
        </p>
      </section>

      <section id="results" className="section">
        <p className="sectionNo">05</p>
        <h2>學員成果</h2>
        <div className="quote">
          「我不只是學會做作品，而是第一次真的相信，我也可以有自己的舞台。」
        </div>
      </section>

      <section id="join" className="section join">
        <Image src="/tyf-bunny.png" alt="" width={220} height={220} />
        <p className="sectionNo">06</p>
        <h2>加入 tYF.</h2>
        <p>一起創作，也一起把人生走成自己喜歡的樣子。</p>
        <a className="primary" href="#">加入會員</a>
      </section>

      <footer>
        <span>© 2026 tYF.</span>
        <span>Made with care by Zoe</span>
      </footer>
    </main>
  );
}
