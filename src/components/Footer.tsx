import { useT } from '../i18n'
import { Link } from 'react-router-dom'
import { categories } from '../data/categories'
import { Logo } from './Header'

export function Footer() {
  const t = useT()
  return (
    <footer className="mt-20 bg-ink-800 text-ink-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t("O'zbekistondagi quruvchilar va ustalar uchun onlayn bozor. Ishonchli usta toping yoki o'z xizmatingizni taklif qiling.")}</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold text-white">{t("Xizmatlar")}</h4>
          <ul className="text-sm">
            {categories.slice(0, 6).map((c) => <li key={c.id}><Link className="inline-flex min-h-tap items-center hover:text-white" to={`/ustalar?kategoriya=${c.id}`}>{t(c.name)}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold text-white">{t("Sayt")}</h4>
          <ul className="text-sm">
            <li><Link className="inline-flex min-h-tap items-center hover:text-white" to="/ustalar">{t("Ustalar")}</Link></li>
            <li><Link className="inline-flex min-h-tap items-center hover:text-white" to="/buyurtmalar">{t("Buyurtmalar")}</Link></li>
            <li><Link className="inline-flex min-h-tap items-center hover:text-white" to="/dizayn">{t("3D Dizayn")}</Link></li>
            <li><Link className="inline-flex min-h-tap items-center hover:text-white" to="/buyurtma/yangi">{t("Buyurtma berish")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-ink-200">{t("© 2026 UstaTop. Demo versiya — ma'lumotlar namunaviy.")}</div>
    </footer>
  )
}
