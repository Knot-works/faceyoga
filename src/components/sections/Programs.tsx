import { Section, SectionHeader } from '../layout';

const weddingImage = import.meta.env.BASE_URL + 'wedding.jpg';
const pdfs = [1, 2, 3, 4].map((number) => ({
  title: 'ポスター' + number,
  pdf: import.meta.env.BASE_URL + 'pdf' + number + '.pdf',
  image: import.meta.env.BASE_URL + 'pdf' + number + '.jpg',
}));
const travelFees = [
  ['5km以内', '1,000円'],
  ['5km超〜10km', '1,500円'],
  ['10km超〜15km', '2,000円'],
  ['15km超〜20km', '2,500円'],
  ['20km超', '要相談'],
];

export function Programs() {
  return (
    <Section id="programs" background="warm">
      <SectionHeader title="資料一覧" subtitle="クリックすると詳細をご覧いただけます" />
      <div className="space-y-8">
        <div className="max-w-2xl mx-auto">
          <div className="group relative rounded-3xl overflow-hidden shadow-lg bg-surface">
            <img src={weddingImage} alt="お客様オリジナルプログラム" className="mx-auto block max-w-full h-auto transition duration-300 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 py-5">
              <p className="text-xs uppercase tracking-[0.3em] text-white/80">お客様オリジナルプログラム</p>
              <p className="mt-2 text-2xl font-semibold text-white">Wedding</p>
            </div>
          </div>
        </div>
        <div className="max-w-2xl mx-auto">
          <a href={pdfs[0].pdf} target="_blank" rel="noopener noreferrer">
            <img src={pdfs[0].image} alt={pdfs[0].title} className="rounded-2xl shadow-lg hover:opacity-80 transition" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {pdfs.slice(1, 3).map((item) => (
            <a key={item.pdf} href={item.pdf} target="_blank" rel="noopener noreferrer">
              <img src={item.image} alt={item.title} className="rounded-2xl shadow-lg hover:opacity-80 transition" />
            </a>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {pdfs.slice(3).map((item) => (
            <a key={item.pdf} href={item.pdf} target="_blank" rel="noopener noreferrer">
              <img src={item.image} alt={item.title} className="rounded-2xl shadow-lg hover:opacity-80 transition" />
            </a>
          ))}
        </div>
      </div>
      <p className="mt-12 text-center text-text-muted text-sm">※ 上の資料画像をクリックするとPDFが開きます</p>
      <div id="visiting-lesson" className="mt-20 scroll-mt-28">
        <SectionHeader title="サチの出張レッスン" subtitle="フェイスヨガ・タイ式ストレッチ講座" />
        <div className="max-w-3xl mx-auto bg-surface rounded-2xl shadow-soft p-5 sm:p-10">
          <p className="text-center text-text-muted leading-relaxed mb-8">
            ご希望の場所へ車でお伺いいたします。<br />
            講座料金とは別に、下記の交通費をお願いしております。
          </p>
          <h3 className="font-heading text-xl sm:text-2xl text-primary text-center mb-6">出張交通費（往復分）</h3>
          <table className="w-full table-fixed text-primary">
            <thead className="bg-surface-warm">
              <tr>
                <th scope="col" className="w-[62%] rounded-l-xl px-3 sm:px-6 py-4 text-left font-medium">片道の走行距離</th>
                <th scope="col" className="rounded-r-xl px-3 sm:px-6 py-4 text-right font-medium">交通費</th>
              </tr>
            </thead>
            <tbody>
              {travelFees.map(([distance, fee]) => (
                <tr key={distance} className="border-b border-border">
                  <th scope="row" className="px-3 sm:px-6 py-4 text-left font-normal">{distance}</th>
                  <td className="px-3 sm:px-6 py-4 text-right tabular-nums whitespace-nowrap">{fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 space-y-2 text-sm text-text-muted leading-relaxed">
            <p>※ 君津市君津台を起点とします。</p>
            <p>※ 表示料金は往復分です。</p>
          </div>
          <div className="mt-8 text-center">
            <a href="#contact" className="inline-flex justify-center px-6 py-3 bg-primary text-surface rounded-xl hover:bg-secondary transition-colors duration-300">出張レッスンのお問い合わせ</a>
          </div>
        </div>
      </div>
    </Section>
  );
}
