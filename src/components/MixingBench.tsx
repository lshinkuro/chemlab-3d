import { recipes, RECIPE_CATEGORIES } from '../data/guides'
import { useProgress } from '../stores/progressStore'
import GuidePanel, { useGuide } from './GuidePanel'
import { LabBench } from './LabPage'
import Mascot from './Mascot'
import { useNames, useT } from '../lib/i18n'

function RecipeMenu() {
  const t = useT()
  const names = useNames()
  const discovered = useProgress((s) => s.discovered)
  return (
    <div className="page">
      <a href="/lab" className="back">{t('← Semua stasiun lab')}</a>
      <div className="page-head">
        <div>
          <h1>{t('Mau bikin apa hari ini?')}</h1>
          <p>Pilih percobaan. Prof. Atom akan memandumu langkah demi langkah. Atau masuk mode bebas dan campur apa saja.</p>
        </div>
        <Mascot size={90} say="Tips: kartu berbintang ✅ sudah pernah kamu temukan. Coba yang berlabel epik!" />
      </div>
      <a href="/lab/campur/bebas" className="free-mode">
        <span aria-hidden>🧪</span>
        <span><b>{t('Mode bebas')}</b><small>{t('Semua bahan tersedia, tanpa panduan. Temukan reaksi sendiri!')}</small></span>
      </a>
      {RECIPE_CATEGORIES.map((cat) => (
        <section key={cat} className="kelas">
          <h2 className="kelas-title tone-white">{recipes.find((r) => r.category === cat)?.icon} {t(cat)}</h2>
          <ul className="chapters">
            {recipes
              .filter((r) => r.category === cat)
              .map((r) => (
                <li key={r.id}>
                  <a href={`/lab/campur/${r.id}`} className="chapter recipe">
                    <b>{names.reaction(r.id, r.title)} {discovered.includes(r.id) && '✅'}</b>
                    {r.reaction && <span className={`rarity rarity-${r.reaction.rarity}`}>{r.reaction.rarity}</span>}
                    <small>{r.goal}</small>
                    <small className="recipe-steps">{r.steps.length} {t('langkah')}</small>
                  </a>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function RecipeRun({ id }: { id: string }) {
  const t = useT()
  const names = useNames()
  const recipe = recipes.find((r) => r.id === id)!
  const guide = useGuide(recipe.steps, recipe.done)
  const allowed = [...new Set(recipe.steps.map((s) => s.target).filter((t): t is string => !!t && t !== 'heat' && t !== 'reset'))]
  return (
    <>
      <a href="/lab/campur" className="back back-bar">{t('← Pilih percobaan lain')}</a>
      <LabBench
        key={id}
        allowed={allowed}
        highlight={guide.target}
        guide={
          <GuidePanel
            title={`${recipe.icon} ${names.reaction(recipe.id, recipe.title)}`}
            steps={recipe.steps}
            current={guide.current}
            finished={guide.finished}
            completeManual={guide.completeManual}
            doneText={t('Berhasil! Baca penjelasan reaksinya di bawah, lalu coba percobaan lain.')}
          />
        }
      />
    </>
  )
}

export default function MixingBench({ sub }: { sub?: string }) {
  const t = useT()
  if (sub === 'bebas')
    return (
      <>
        <a href="/lab/campur" className="back back-bar">{t('← Menu percobaan')}</a>
        <LabBench />
      </>
    )
  if (sub && recipes.some((r) => r.id === sub)) return <RecipeRun key={sub} id={sub} />
  return <RecipeMenu />
}
