import { useI18n } from '@/i18n/I18nProvider';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import reportImage from '@/assets/executive-reports-dashboard.jpg';
import thaiChuayImage from '@/assets/thai-chuay-thai-anutin.jpg';
import rulesOfOriginImage from '@/assets/intelligence-global-trade.jpg';
import fdiH1Image from '@/assets/executive-analysis.jpg';
import flood2026Image from '@/assets/hero-thai-gov-policy.jpg';
import dataCentrePitchingImage from '@/assets/hero-data-centre-cooling.jpg';
import preparedness72hImage from '@/assets/hero-72-hour-preparedness.jpg';
import autoHubImage from '@/assets/hero-sea-automotive-aftermarket.jpg';
import usArtImage from '@/assets/hero-bkk-tokyo.webp';
import pdp2026Image from '@/assets/hero-oil-crisis-thai.jpg';
// Photo: Anderseidesvik / Wikimedia Commons, CC BY-SA 4.0 (resized) — keep the credit caption under the card image
import nvidiaHuangImage from '@/assets/report-jensen-huang-stanford-2026.jpg';
import boi2027Image from '@/assets/hero-energy-crisis-baht-strategy.jpg';

interface InsightCard {
  signal: string;
  signalJa: string;
  impact: string;
  impactJa: string;
  tags: string[];
  url: string;
  isPremium?: boolean;
}

const sampleInsights: InsightCard[] = [
  {
    signal: 'US-Iran tensions trigger Hormuz Strait shipping disruptions',
    signalJa: '米イラン緊張によりホルムズ海峡の航行が混乱',
    impact: 'Thai manufacturing faces 15-20% energy cost surge — diversification of LNG sourcing becomes urgent for Japanese plants.',
    impactJa: 'タイ製造業はエネルギーコスト15-20%上昇に直面。日系工場にとってLNG調達先の多様化が急務に。',
    tags: ['Geopolitics', 'Energy', 'Manufacturing'],
    url: '/insights/manufacturing/hormuz-crisis-impact',
    isPremium: true,
  },
  {
    signal: "Thailand's Anutin 2 government enacts Made-in-Thailand procurement mandate",
    signalJa: 'タイ・アヌティン2政権が「Made in Thailand」調達義務化を施行',
    impact: 'Japanese firms must localize 40%+ of government-contract supply chains within 18 months or face exclusion from public tenders.',
    impactJa: '日系企業は政府契約サプライチェーンの40%以上を18ヶ月以内に現地化しなければ、公共入札から除外されるリスク。',
    tags: ['Policy', 'Supply Chain'],
    url: '/insights/services/thai-gov-policy-japanese',
    isPremium: true,
  },
  {
    signal: 'Thailand wellness economy reaches USD 40.5B — aging society accelerates demand',
    signalJa: 'タイのウェルネス経済が405億ドルに到達 — 高齢化社会が需要を加速',
    impact: 'Kaigo & senior living presents a $2B+ entry opportunity — BOI offers 8-year CIT exemption for Japanese eldercare firms.',
    impactJa: '介護・シニアリビングは20億ドル超の参入機会。BOIは日本の高齢者ケア企業に8年間の法人税免除を提供。',
    tags: ['Healthcare', 'Investment'],
    url: '/insights/wellness-healthcare/wellness-report',
    isPremium: true,
  },
];

const IntelligenceProof = () => {
  const { t, lang } = useI18n();

  return (
    <section id="intelligence-proof" className="py-16 md:py-24">
      <div className="container mx-auto">
        {/* Header with image accent */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14 mb-12 md:mb-16">
          <div className="flex-1 text-center lg:text-left">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              {t('proof.label')}
            </p>
            <h2 className={`font-bold text-foreground mb-4 ${
              lang === 'ja' ? 'text-xl sm:text-2xl md:text-3xl' : 'text-2xl sm:text-3xl md:text-4xl'
            }`}>
              {t('proof.title')}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg mb-6">
              {t('proof.subtitle')}
            </p>
            <Button asChild size="lg" className="font-semibold">
              <Link to="/signup">
                {lang === 'ja' ? '30日間無料トライアルを開始' : 'Start 30-Day Free Trial'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="w-full lg:w-5/12 flex-shrink-0">
            <div className="rounded-xl overflow-hidden shadow-lg aspect-[3/2]">
              <img
                src={reportImage}
                alt="Executive reports dashboard"
                className="w-full h-full object-cover"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
          </div>
        </div>

        {/* Insight cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {sampleInsights.map((insight, i) => (
            <Link
              key={i}
              to={insight.url}
              className="group bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Colored top strip */}
              <div className="h-1 bg-primary/60 group-hover:bg-primary transition-colors" />

              <div className="p-6 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {insight.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs font-medium bg-primary/5 text-primary border-0"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {insight.isPremium && (
                    <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                      Premium
                    </Badge>
                  )}
                </div>

                {/* Headline */}
                <div className="mb-4">
                  <p className={`font-semibold text-foreground leading-snug ${
                    lang === 'ja' ? 'text-sm sm:text-base' : 'text-base'
                  }`}>
                    {lang === 'ja' ? insight.signalJa : insight.signal}
                  </p>
                </div>

                {/* Impact */}
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-[0.15em] mb-1.5">
                    {t('proof.impact')}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {lang === 'ja' ? insight.impactJa : insight.impact}
                  </p>
                </div>

                {/* Read more */}
                <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  {t('proof.readMore')}
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured report teaser — Thailand BOI 2027 Framework */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/investment/thailand-boi-2027-framework-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={boi2027Image}
                alt="Executives in silhouette overlooking an industrial city at dusk — Thailand BOI 2027 investment incentives analysis for Japanese executives"
                className="w-full h-56 md:h-full md:flex-1 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Investment</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">BOI</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Local Sourcing</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'BOI 2027年投資恩典の再設計：製造業の参入下限が20倍に、税恩典は「現地調達」と「タイ人給与」で稼ぐ時代へ'
                    : 'Thailand BOI 2027 Reset: A 20x Entry Floor, and Tax Holidays Earned Through Local Sourcing and Thai Payroll'}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '2027年最初の営業日以降の申請から、製造業のBOI最低投資額は100万バーツから2,000万バーツへ。EV・家電・部品では、現地調達40～45%とタイ人給与比率70%が、それぞれ追加1年のCIT免除の条件となる。2,000万バーツ未満の案件は2026年12月中の申請が現実的な唯一の期限である。'
                    : 'From the first working day of 2027, the BOI minimum for manufacturing projects rises from THB 1m to THB 20m. In EV, appliances and parts, 40–45% local sourcing and a 70% Thai payroll share each earn an extra CIT-exemption year. For projects under THB 20m, December 2026 is the only practical filing window.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Nvidia Thailand server halt 2026 */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/investment/thailand-nvidia-server-halt-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              {/* Portrait photo: positioned absolutely so its height follows the card instead of stretching it */}
              <div className="relative h-56 md:h-auto md:flex-1 overflow-hidden">
                {/* Blurred copy fills the wide card behind the full, uncropped portrait */}
                <img
                  src={nvidiaHuangImage}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-50"
                  loading="lazy"
                />
                <img
                  src={nvidiaHuangImage}
                  alt="Nvidia CEO Jensen Huang at Stanford University, 30 April 2026"
                  className="absolute inset-0 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <p className="px-2 py-1.5 text-[10px] text-gray-400 leading-snug">
                Photo: Anderseidesvik / Wikimedia Commons, CC BY-SA 4.0
              </p>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Investment</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Export Controls</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Data Centres</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'エヌビディアのタイ向けサーバー出荷停止：データセンター投資は「中止」ではなく「選別と遅延」へ'
                    : "Nvidia's Thailand Server Shipment Halt: What It Means for Thailand's Data-Centre Investment"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '確認されているのは2026年11月19日施行の米国のライセンス規則であり、エヌビディアの出荷停止は報道段階で同社は確認していない。タイでは稼働中約216MWに対し、建設中・計画中は約944MW。基本シナリオは「中止」ではなく3～12カ月の遅延と選別である。日系の投資家・金融機関・サプライヤーが今週中に確認すべき点を解説する。'
                    : 'What is confirmed is a US licensing rule in force since 19 November 2026; the Nvidia shipment pause is reported but not confirmed by the company. Thailand has about 216 MW live against about 944 MW under construction or planned. The base case is a 3–12 month delay and re-sorting, not cancellation. What Japanese investors, lenders and suppliers should check this week.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thailand PDP2026 Power Plan */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/economic-policy/thailand-pdp2026-power-plan"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={pdp2026Image}
                alt="Power-plant chimneys, LNG tankers and solar panels at sunset — Thailand PDP2026 power plan analysis for Japanese executives"
                className="w-full h-56 md:h-full md:flex-1 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Economic Policy</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Energy</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Power Tariffs</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'タイPDP2026（電力開発計画2026–2050）正式承認目前：何が決まり、誰が主導するのか'
                    : "Thailand's PDP2026 Before Formal Approval: What Will Be in It, and Who the Key Players Are"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? 'PDP2026はまだ草案だが、2037年までの新設約50,900MW（太陽光24,300MW、BESS 14,500MW、ガス火力9,100MW）は全シナリオ共通である。日系製造業にとって目先の痛みは、2027年1–4月の事業用電気料金4.73バーツ案（一律なら5.02バーツ案）。キープレーヤー、ガス火力論争、Direct PPAへの備えを解説する。'
                    : 'PDP2026 is still a draft, but the ~50,900 MW to be built by 2037 (24,300 MW solar, 14,500 MW BESS, 9,100 MW gas) is the same in every scenario. For Japanese manufacturers, the nearer pain is the proposed 4.73-baht business tariff for January–April 2027 (5.02 baht if flat). The key players, the gas debate and how to prepare for Direct PPA.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thailand–US ART Joint Statement 2026 */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/trade/thailand-us-art-joint-statement-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={usArtImage}
                alt="City skyline at dusk — Thailand–US trade analysis for Japanese executives"
                className="w-full h-56 md:h-full md:flex-1 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Trade</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">US Tariffs</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Rules of Origin</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'タイ・米国ART共同声明：関税引き下げではなく「シグナル」——最終条文が出る前に日系メーカーが打つべき手'
                    : 'Thailand–US ART Joint Statement: A Signal, Not a Tariff Cut — What Japanese Manufacturers Should Do Before the Final Text Lands'}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '11月17日の共同声明は交渉の実質的な妥結を確認したにすぎず、タイ製品への追加関税は12.5%のままで、マレーシア・インドネシアの10%より2.5ポイント高い。原産地規則は未確認で、タイと日本を対象とする過剰生産能力の決定は2027年3月11日が期限である。最終条文が出る前に在タイ日系メーカーが固めるべき点を解説する。'
                    : 'The 17 November joint statement confirms the talks are concluded in substance, but Thai goods still pay 12.5%, 2.5 points above Malaysia and Indonesia. Origin rules are unconfirmed, and an excess-capacity ruling covering Thailand and Japan is due by 11 March 2027. What Japanese manufacturers should lock in before the final text lands.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thailand Auto Hub / Japan Mission 2026 */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/economic-policy/thailand-auto-hub-japan-mission-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={autoHubImage}
                alt="Rows of finished cars on a factory line with a map of Southeast Asia — Thailand auto hub analysis for Japanese executives"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Economic Policy</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Automotive</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">EV Tax</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'タイ自動車ハブの分岐点：日本ミッション前に日系企業が押さえるべき論点'
                    : "Thailand's Auto Hub at a Crossroads: What Japanese Executives Should Know Before the Tokyo Mission"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '2027年1月1日から完成車輸入EVの物品税は10%から35%へ。日系ブランドのシェアは2021年の86.6%から55.8%に低下した。次の税率区分を決めるのは国籍ではなく、策定中の「メイド・イン・タイランド」部品基準である。11月18〜20日の訪日ミッションで日系自動車メーカーとサプライヤーが確保すべき論点を解説する。'
                    : "Thailand's excise on fully imported EVs jumps from 10% to 35% on 1 January 2027, and Japanese brands' share has fallen from 86.6% to 55.8% since 2021. The next tax tier will be decided not by nationality but by a Made-in-Thailand parts test still being written. What OEMs and suppliers must lock in at the 18–20 November Tokyo mission."}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thailand 72-Hour Preparedness 2026 */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/economic-policy/thailand-72-hour-preparedness-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={preparedness72hImage}
                alt="Store aisle stocked with canned food and packaged goods — Thailand 72-hour preparedness analysis for Japanese executives"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
              <p className="px-2 py-1.5 text-[10px] text-gray-400 leading-snug">
                Photo: Valeriano Escobar / Unsplash
              </p>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Economic Policy</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Consumer Markets</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Cyber &amp; BCP</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'タイの「72時間パニック」：サイバー攻撃ではなく「備え」の騒動 ― 在タイ日系企業への示唆'
                    : 'Thailand\'s "72-Hour Panic": A Preparedness Scare, Not a Cyberattack — What It Means for Japanese Business in Thailand'}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? 'NSCは備蓄指示を否定し、大手小売の販売は平常——それでも店頭には655〜1,086バーツの非常用バスケットが並ぶ。パニックではなく新しい売り場カテゴリーの誕生であり、同時に「決済・電力・通信が72時間止まる」事態への備えを日系企業に突きつけている。今月中に実施すべきBCP演習を解説する。'
                    : 'The NSC denied any stockpiling order and major retailers report normal sales — yet 655–1,086-baht emergency baskets now line Thai shelves. This is a new retail category, not panic, and a warning for every Japanese site: plan for a 72-hour loss of payments, power and connectivity. The BCP drill to run this month.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thailand Data Centre Pitching 2026 */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/investment/thailand-data-centre-pitching-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={dataCentrePitchingImage}
                alt="Data centre cooling fans and pipework — Thailand data centre competitive pitching analysis for Japanese executives"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
              <p className="px-2 py-1.5 text-[10px] text-gray-400 leading-snug">
                Photo: Winston Chen / Unsplash
              </p>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Policy &amp; Regulation</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Digital Infrastructure</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Energy</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'タイ、新規データセンターを「競争選抜（ピッチング）」へ：先着順の終わりと日系企業への戦略的含意'
                    : 'Thailand Moves New Data Centres to Competitive Pitching: The End of First-Come-First-Served and Strategic Implications for Japanese Executives'}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '100件超・約3,000MWの新規案件が、タイ人雇用・国内サプライチェーン・グリーン電力で競う時代へ。既存83施設は保護されるが、EECでは送電網と水の争奪が始まった。PEAが受け入れられる初期段階のDC案件はわずか16件——11月3日の閣議を前に、日系オペレーター・サプライヤー・製造業が今すぐ動くべき理由を解説する。'
                    : 'More than 100 proposals (~3,000 MW) must now compete on Thai jobs, local supply chains and green power. The 83 existing sites are grandfathered, but the fight for EEC grid and water has begun — PEA can take only 16 early-phase projects. What Japanese operators, suppliers and manufacturers must do before the 3 November Cabinet review.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thailand Flood 2026 */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/economic-policy/thailand-flood-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={flood2026Image}
                alt="Bangkok skyline — Thailand 2026 floods strategic analysis for Japanese executives"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Economic Policy</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Supply Chain</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Disaster Risk</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'タイ2026年洪水：GDP損失は0.2%未満、しかしトヨタは2週間停止 ― 在タイ日系企業への戦略的示唆'
                    : "Thailand's 2026 Floods Cost Under 0.2% of GDP but Stopped Toyota for Two Weeks: Strategic Implications for Japanese Executives"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '損失は120億〜340億バーツ（GDP比約0.03〜0.25%）——だがアマタシティ・チョンブリの堤防1カ所の決壊がトヨタのタイ3工場を停止させた。2027年の雨季までに日系企業経営層が是正すべきことを解説する。'
                    : "Losses of THB 12–34 billion (≈0.03–0.25% of GDP) — but one breached embankment at Amata City Chonburi stopped Toyota's three Thai plants. What Japanese executives must fix before the 2027 monsoon."}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thailand FDI H1 2026 */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/investment/thailand-fdi-h1-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={fdiH1Image}
                alt="Thailand FDI H1 2026 — Japan by Value, China by Count: Strategic Analysis for Japanese Executives"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Investment</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">FDI</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Supply Chain</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? '日本が金額1位、中国が社数1位 ── タイFDI 2026年上半期が映すサプライヤー網の静かな交代'
                    : "Japan Leads by Value, China by Count: What Thailand's H1 2026 FDI Data Says About the Supplier Base Beneath You"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '日本が金額1位（446.62億バーツ）、中国が社数1位（110社）。だが両者は異なる統計に由来する。BOI・DBD・中央銀行のデータが映すのは、日系工場を支えるサプライヤー網の国籍が静かに交代する構図と、そこから生じる約50%のRVC（原産地）リスクである。'
                    : 'Japan #1 by value (THB 44.7bn), China #1 by company count (110 firms) — but the two figures come from different datasets. What the BOI, DBD and BOT numbers reveal about the changing nationality of the supplier base beneath Japanese plants, and the ~50% RVC origin risk it creates.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — US Rules of Origin */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/trade/us-rules-of-origin-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={rulesOfOriginImage}
                alt="US Rules of Origin Squeeze — Strategic Analysis for Japanese Manufacturers in Thailand"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Trade</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">US Tariffs</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Rules of Origin</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? '米国「原産地ルール」包囲網 ── 関税率より怖い、タイ生産日系企業への構造的脅威'
                    : "Washington's Rules-of-Origin Squeeze: Why the Tariff Rate Is the Smaller Threat for Japanese Manufacturers in Thailand"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? 'タイの対米関税は数週間以内に10%→約22.5%へ跳ね上がる可能性。だが本当の脅威は原産地ルールが「実質的変更」から「地域原産割合（RVC）」へ移行することであり、基準未達品には最大40%の関税。7月24日までに何をすべきかをWaLensが解説する。'
                    : "Thailand's US tariff could jump from 10% to ~22.5% within weeks — but the real threat is the origin rule shifting from substantial transformation to local-content (RVC), with penalties of up to 40% for goods that fail. WaLens breaks down what to do before July 24."}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Featured report teaser — Thai Chuay Thai Plus */}
        <div className="max-w-6xl mx-auto mt-8">
          <Link
            to="/insights/economic-policy/thai-chuay-thai-plus-2026"
            className="group flex flex-col md:flex-row bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="md:w-2/5 flex-shrink-0 flex flex-col bg-black/90">
              <img
                src={thaiChuayImage}
                alt="PM Anutin Charnvirakul at Thai Chuay Thai Plus press conference"
                className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
              <p className="px-2 py-1.5 text-[10px] text-gray-400 leading-snug">
                Photo: The Standard (thestandard.co), May 2026
              </p>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Economic Policy</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">Consumer Markets</Badge>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/5 text-primary border-0">China Competition</Badge>
                  <Badge className="text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
                <h3 className={`font-bold text-foreground leading-snug mb-3 ${lang === 'ja' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
                  {lang === 'ja'
                    ? 'タイ「タイ・チュワイ・タイ・プラス」政策の全解剖 ── 中国企業の次の一手と、日系エグゼクティブが今知るべき戦略的含意'
                    : "Thailand's 'Thais Help Thais Plus' Stimulus: Strategic Implications for Japanese Executives"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lang === 'ja'
                    ? '1,757億バーツが4ヵ月間で4,318万人の消費者に流れる——中国ブランドがタイ自動車市場の46.8%を占有する中、日系企業が今すべきことをWaLensが解説する。'
                    : '฿175.7 billion targeting 43 million consumers over four months. With Chinese brands holding 46.8% of the Thai auto market, WaLens breaks down what Japanese executives must do now.'}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/40 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                {lang === 'ja' ? 'フルレポートを読む' : 'Read Full Report'}
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default IntelligenceProof;
