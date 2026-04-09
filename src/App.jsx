const categories = [
  {
    id: 'cosplay',
    title: 'Cosplay',
    lead: '物語性と世界観を大切に、作品の空気まで写すコスプレ撮影。',
    works: ['写真集用撮影', 'SNS投稿用撮影', '少人数〜併せ撮影'],
  },
  {
    id: 'portrait',
    title: 'Portrait',
    lead: 'SNS用ポートレートやプロフィール向けに、やわらかさからビビッドまで幅広く対応。',
    works: ['個人ポートレート', 'SNS用撮影', '自然光・ストロボ撮影'],
  },
  {
    id: 'family',
    title: 'Family',
    lead: 'お宮参り・お誕生日・家族の節目を、自然な表情と空気感を大切に撮影。',
    works: ['お宮参り', '誕生日撮影', 'ご家族写真'],
  },
  {
    id: 'business',
    title: 'Business & Wedding',
    lead: '企業HP用撮影から大切な記念日まで、用途に合わせて丁寧に対応。',
    works: ['企業HP用社内撮影', 'イベント・記録撮影', '結婚式撮影'],
  },
]

const cameraHistory = [
  {
    name: 'COOLPIX S3300',
    text: 'はじめて長く使ったニコン機。コンパクトデジタルカメラで、写真を撮る楽しさを深めた原点の一台。',
  },
  {
    name: 'D5500',
    text: '自由なアングルや人物撮影にしっかり向き合うきっかけになったDXフォーマット一眼レフ。',
  },
  {
    name: 'D750',
    text: '現在の主力機のひとつ。暗所耐性やストロボ撮影との相性の良さを活かして人物撮影を行っています。',
  },
  {
    name: 'Z5II',
    text: '新たに導入したフルサイズミラーレス。これまでの表現に加えて、さらに幅広い撮影に活かしていく予定です。',
  },
]

const achievements = [
  '複数のコスプレイヤーの方の写真集用撮影依頼',
  'SNSフォロワー1,000人以上のモデル（コスプレイヤー）からの撮影依頼・投稿',
  'お宮参りやお誕生日などのお子さんの撮影依頼',
  'SNS用ポートレート撮影依頼',
  '企業HP用の社内撮影',
  '結婚式の撮影依頼',
]

const pricing = [
  {
    title: 'コスプレ撮影（1〜3名）',
    summary: '5,000円〜',
    items: [
      'X相互フォロワー様：把握している作品はスタジオ代のみ、または内容に応じてご相談 / 知らない作品は 5,000円〜。',
      'Xフォロワー様：7,000円〜。',
      'フォロー外の方：10,000円〜。',
    ],
  },
  {
    title: 'コスプレ撮影（4名以上 / 併せ）',
    summary: '7,000円〜',
    items: [
      'X相互フォロワー様：把握している作品はスタジオ代のみ / 知らない作品は 7,000円〜。',
      'Xフォロワー様：10,000円〜。',
      'フォロー外の方：20,000円〜。',
    ],
  },
  {
    title: 'ポートレート撮影',
    summary: '5,000円〜 / 1名',
    items: [
      'X相互フォロワー様：5,000円〜。',
      'Xフォロワー様：10,000円〜。',
      'フォロー外の方：20,000円〜。',
    ],
  },
  {
    title: 'お宮参り・誕生日・家族写真',
    summary: '10,000円〜',
    items: [
      'X相互フォロワー様：10,000円〜。',
      'Xフォロワー様：平日 10,000円〜 / 土日祝 20,000円〜。',
      'フォロー外の方：平日 10,000円〜 / 土日祝 20,000円〜。',
    ],
  },
  {
    title: '企業HP用の社内撮影',
    summary: '20,000円〜',
    items: [
      'X相互フォロワー様：20,000円〜。',
      'Xフォロワー様：50,000円〜。',
      'フォロー外の方：100,000円〜。',
    ],
  },
  {
    title: '結婚式撮影',
    summary: '20,000円〜',
    items: [
      'X相互フォロワー様：20,000円〜。',
      'Xフォロワー様：30,000円〜。',
      'フォロー外の方：100,000円〜。',
      '会場条件や持ち込み可否を確認のうえご案内します。',
    ],
  },
  {
    title: 'その他、写真・カメラ関連のお仕事',
    summary: '要相談',
    items: [
      '記載している撮影以外でも、写真・カメラに関するお仕事がございましたらお気軽にご相談ください。',
      '内容・拘束時間・用途に応じて個別にご案内いたします。',
    ],
  },
]

const selectedWorks = [
  {
    title: 'Selected Works 01',
    note: 'コスプレ作品の世界観や色づかい、構図の傾向が分かるセレクト。',
    image: '/selected-works-01.svg',
  },
  {
    title: 'Selected Works 02',
    note: 'ポートレート寄りの雰囲気や、印象的なライティングをまとめたセレクト。',
    image: '/selected-works-02.svg',
  },
]

function SymbolCard({ dark = false, label = 'AK' }) {
  return (
    <div className={`flex h-full w-full items-center justify-center rounded-[1.5rem] ${dark ? 'bg-stone-950 text-stone-100' : 'bg-stone-100 text-stone-700'}`}>
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-current/20 text-2xl font-semibold md:h-28 md:w-28 md:text-3xl">
          {label}
        </div>
        <p className="text-xs uppercase tracking-[0.3em] opacity-70">Visual</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-stone-50/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
          <div>
            <p className="text-base font-semibold tracking-wide md:text-lg">AkiraAkito</p>
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500 md:text-xs">Photographer Portfolio</p>
          </div>
          <nav className="hidden gap-6 text-sm text-stone-600 md:flex">
            <a href="#top" className="transition hover:text-stone-900">Top</a>
            <a href="#works" className="transition hover:text-stone-900">Works</a>
            <a href="#about" className="transition hover:text-stone-900">About</a>
            <a href="#pricing" className="transition hover:text-stone-900">Price</a>
            <a href="#contact" className="transition hover:text-stone-900">Contact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Portfolio</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
              物語を感じる一瞬を、
              <br />
              丁寧に切り取る。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 md:text-lg">
              コスプレ撮影、ポートレート、家族写真、企業撮影、結婚式撮影まで対応。
              はっきりとした世界観も、やわらかな空気感も、被写体やシーンに合わせて臨機応変に表現します。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#works" className="rounded-2xl bg-stone-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90">作品を見る</a>
              <a href="#contact" className="rounded-2xl border border-stone-300 bg-white px-5 py-3 text-sm font-medium transition hover:bg-stone-100">お問い合わせ</a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-black/5">
              <div className="aspect-[4/5]"><SymbolCard dark label="AK" /></div>
              <p className="mt-3 text-sm text-stone-500">Mood Visual</p>
            </div>
            <div className="mt-8 rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-black/5">
              <div className="aspect-[4/5]"><SymbolCard label="PHOTO" /></div>
              <p className="mt-3 text-sm text-stone-500">Sub Visual</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['対応ジャンル', 'コスプレ / ポートレート / 家族写真 / 企業撮影 / 結婚式'],
            ['得意な撮影', '暗所 / 夜間 / ストロボ / 物語性のある切り取り'],
            ['納品目安', '内容によりますが、2週間〜1ヶ月ほどでご案内しています'],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
              <h3 className="text-base font-medium">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="works" className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Works</p>
            <h2 className="mt-3 text-3xl font-semibold">撮影ジャンル</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-stone-500">
            現在はコスプレ撮影・ポートレート・家族写真・企業撮影・結婚式撮影を中心に活動中。
            今後は猫や犬などの動物写真、花や風景の撮影にもさらに取り組んでいきたいと考えています。
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category) => (
            <article key={category.id} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="aspect-[16/9] rounded-[1.5rem] bg-gradient-to-br from-stone-100 to-stone-200" />
              <h3 className="mt-5 text-2xl font-medium">{category.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">{category.lead}</p>
              <ul className="mt-4 space-y-2 text-sm text-stone-700">
                {category.works.map((work) => (
                  <li key={work}>・{work}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6">
          <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="text-xl font-medium">作品一覧</h3>
                <p className="mt-2 text-sm leading-7 text-stone-600">
                  実際の掲載作品イメージとして、これまでの撮影からセレクトした作品一覧を掲載しています。
                  各コラージュから作風や色づかい、得意な世界観をご覧いただけます。
                </p>
              </div>
              <a
                href="https://cos.guide/i/_noraneco_"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-2xl border border-stone-300 px-4 py-2 text-sm font-medium transition hover:bg-stone-100"
              >
                Cos.Guide を見る
              </a>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {selectedWorks.map((work) => (
                <a
                  key={work.title}
                  href="https://cos.guide/i/_noraneco_"
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-[1.75rem] bg-stone-50 ring-1 ring-stone-200 transition hover:shadow-md"
                >
                  <div className="overflow-hidden bg-black">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.01]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-base font-medium text-stone-900">{work.title}</p>
                    <p className="mt-2 text-sm leading-7 text-stone-600">{work.note}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
              <h3 className="text-xl font-medium">Cos.Guide掲載作品</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                Xに投稿したコスプレ作品は Cos.Guide にもまとめています。
                より多くの掲載作品をご覧になりたい方は、下記リンクからご確認いただけます。
              </p>
              <div className="mt-5 rounded-[1.5rem] bg-stone-950 p-5 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-900 p-3 text-xs uppercase tracking-[0.3em] text-stone-300">
                    CG
                  </div>
                  <div>
                    <p className="text-base font-medium">Cos.Guide</p>
                    <p className="mt-1 text-sm text-white/70">既存掲載作品はこちらから確認できます</p>
                  </div>
                </div>
                <a
                  href="https://cos.guide/i/_noraneco_"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex rounded-2xl bg-white px-4 py-2 text-sm font-medium text-stone-900 transition hover:bg-stone-100"
                >
                  作品一覧へ移動する
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h3 className="text-xl font-medium">掲載予定ジャンル</h3>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold tracking-[0.25em] text-stone-500">AK</div>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-700">
                <li>・コスプレ撮影</li>
                <li>・SNS用ポートレート</li>
                <li>・家族写真 / お子さま撮影</li>
                <li>・企業HP用撮影</li>
                <li>・結婚式撮影</li>
                <li>・動物写真（猫・犬）</li>
                <li>・花や風景</li>
              </ul>
              <p className="mt-5 text-sm leading-7 text-stone-600">
                スマホでも見やすいよう、公開版ではジャンルごとに写真を整理し、シンプルで見やすい導線にしています。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
        <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5 md:p-10">
          <div className="grid gap-10 md:grid-cols-[0.78fr_1.22fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-stone-500">About</p>
              <h2 className="mt-3 text-3xl font-semibold">自己紹介</h2>
            </div>
            <div>
              <p className="text-sm leading-8 text-stone-700">
                Nikonのカメラを長く愛用しながら、人物撮影を中心に活動しています。猫が好きで、被写体の雰囲気や物語性を大切にした一枚を目指しています。
                暗いところでの撮影が得意で、外撮影、明るい場所、水撮影にも対応可能です。可愛い雰囲気から格好いい世界観まで、女の子・男の子問わず幅広く撮影しています。
                データの受け渡しは、内容にもよりますが2週間〜1ヶ月ほどを目安にご案内しています。
              </p>

              <div className="mt-8">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-medium">Camera History</h3>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold tracking-[0.25em] text-stone-500">Z5</div>
                </div>
                <div className="mt-4 space-y-4">
                  {cameraHistory.map((camera) => (
                    <div key={camera.name} className="rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
                      <p className="font-medium">{camera.name}</p>
                      <p className="mt-2 text-sm leading-7 text-stone-600">{camera.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-medium">Experience</h3>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-stone-700">
                  {achievements.map((item) => (
                    <li key={item}>・{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Price</p>
          <h2 className="mt-3 text-3xl font-semibold">料金の目安</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600">
            ご依頼内容に合わせて、できるだけわかりやすくご案内できるよう目安料金を掲載しています。Xでつながってくださっている方には、感謝の気持ちを込めたご案内価格をご用意しています。
            はじめての方やフォロー外の方からのご依頼も歓迎していますので、まずはお気軽にご相談ください。記載している撮影以外でも、カメラ・写真に関するお仕事がございましたら、ぜひお気軽にお問い合わせください。
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {pricing.map((block) => (
            <article key={block.title} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-medium">{block.title}</h3>
                <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-medium text-stone-700">{block.summary}</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-700">
                {block.items.map((item) => (
                  <li key={item}>・{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-[2rem] bg-stone-100 p-6 ring-1 ring-stone-200 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-stone-200 opacity-50" />
          <h3 className="text-lg font-medium text-stone-900">Xフォローでご案内価格あり</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
            Xでつながってくださっている方には、フォロワー様向けのご案内価格や、相互フォロワー様向けの特別なご相談枠をご用意しています。
            はじめての方も、まずはお気軽にフォローのうえご相談ください。
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://x.com/_noraneco_"
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-2xl bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
            >
              Xをフォローする @_noraneco_
            </a>
          </div>
        </div>

        <div className="mt-6 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h3 className="text-lg font-medium">掲載・利用ルール</h3>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            気持ちよくやり取りできるよう、掲載や加工についてのお願いをまとめています。まずは要点をご確認いただければ大丈夫です。
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <h4 className="text-sm font-semibold tracking-[0.12em] text-stone-900">まずお伝えしたいこと</h4>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-stone-700">
                <li>・コスプレ写真・ポートレート写真は、実績としてXやInstagramに掲載する場合があります。</li>
                <li>・掲載前には、被写体様に確認したうえで投稿します。</li>
                <li>・SNSや紙媒体に掲載する際は、撮影者クレジットの記載をお願いいたします。</li>
                <li>・明るさや彩度の調整は自由にしていただいて大丈夫です。</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <h4 className="text-sm font-semibold tracking-[0.12em] text-stone-900">禁止していること</h4>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-stone-700">
                <li>・ご本人・関係者以外による写真の使用や転載は禁止です。</li>
                <li>・AIイラスト生成への使用、学習素材としての使用は禁止です。</li>
                <li>・トレス行為は禁止です。</li>
                <li>・無許可での写真集利用は禁止です。</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <details className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4">
              <summary className="cursor-pointer list-none text-sm font-medium text-stone-900">実績掲載について</summary>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                コスプレ写真・ポートレート写真については、実績公開としてXやInstagram等に掲載させていただく場合があります。掲載するお写真は、事前に被写体様へ確認し、必要に応じて加工等のご希望を伺ったうえで投稿いたします。
              </p>
            </details>

            <details className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4">
              <summary className="cursor-pointer list-none text-sm font-medium text-stone-900">クレジット表記のお願い</summary>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                私が撮影したお写真をSNSへ掲載される際は、撮影者が分かるように「@_noraneco_」の記載、「アキラ明徒」の名前記載、またはタグ付けのいずれかをお願いいたします。
                紙媒体に掲載される場合も、「アキラ明徒」の名前とX ID「@_noraneco_」の記載をお願いいたします。相互フォローしていないサブアカウントや、X以外のSNS、ブログ等へ掲載される場合も同様にお願いいたします。
              </p>
            </details>

            <details className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4">
              <summary className="cursor-pointer list-none text-sm font-medium text-stone-900">お写真の加工について</summary>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                お写真の雰囲気を大きく変えない範囲であれば、明るさ調整・彩度調整は自由に行っていただいて大丈夫です。明るさ以外の色味を調整された場合は、掲載前に一度見せていただけると嬉しいですが、必須ではありません。ご自身の加工、または明るさ調整のみの場合は、事前確認は不要です。
              </p>
            </details>

            <details className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4">
              <summary className="cursor-pointer list-none text-sm font-medium text-stone-900">使用範囲と禁止事項</summary>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-stone-600">
                <li>・私が撮影した写真は、被写体様ご本人およびその関係者（アシスタント、写真集制作関係者など）のみ使用を許可しています。</li>
                <li>・それ以外の方によるSNS等での使用はご遠慮ください。</li>
                <li>・AIイラスト生成への使用、学習素材としての使用、トレス行為は禁止です。</li>
                <li>・無許可での写真集利用は禁止です。</li>
                <li>・ご本人・関係者以外による写真の転載は禁止です。</li>
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold">ご依頼・お問い合わせ</h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              メールアドレスを直接表示せず、フォーム経由でお問い合わせいただける形を予定しています。コスプレ撮影、ポートレート、家族写真、企業撮影など幅広く対応しています。
              X相互フォロワー様向けの特別価格、フォロワー様向けのご案内価格もございます。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://www.instagram.com/akira_3_akito/" target="_blank" rel="noreferrer" className="rounded-2xl border border-stone-300 px-4 py-2 text-sm font-medium transition hover:bg-stone-100">Instagram @akira_3_akito</a>
              <a href="https://x.com/_noraneco_" target="_blank" rel="noreferrer" className="rounded-2xl border border-stone-300 px-4 py-2 text-sm font-medium transition hover:bg-stone-100">X @_noraneco_</a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
            <h3 className="text-xl font-medium">Contact Form</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm text-stone-600">お名前</label>
                <input className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-500" placeholder="お名前を入力" />
              </div>
              <div>
                <label className="mb-2 block text-sm text-stone-600">メールアドレス</label>
                <input className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-500" placeholder="返信先メールアドレスを入力" />
              </div>
              <div>
                <label className="mb-2 block text-sm text-stone-600">ご依頼内容</label>
                <textarea className="min-h-[140px] w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-500" placeholder="撮影ジャンル・希望日時・場所・人数などをご記入ください" />
              </div>
              <button className="w-full rounded-2xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:opacity-90">送信する（公開時に接続）</button>
            </div>
            <p className="mt-4 text-xs leading-6 text-stone-500">
              ※ 現在は公開準備版のため、フォームは見た目のみです。公開時にフォーム送信サービスと接続してご利用いただけるようにします。
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200/80 bg-stone-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-stone-500 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© AkiraAkito Portfolio</p>
          <div className="flex gap-4">
            <a href="https://x.com/_noraneco_" target="_blank" rel="noreferrer" className="transition hover:text-stone-900">X</a>
            <a href="https://www.instagram.com/akira_3_akito/" target="_blank" rel="noreferrer" className="transition hover:text-stone-900">Instagram</a>
            <a href="https://cos.guide/i/_noraneco_" target="_blank" rel="noreferrer" className="transition hover:text-stone-900">Cos.Guide</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
