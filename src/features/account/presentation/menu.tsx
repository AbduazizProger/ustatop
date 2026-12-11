import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import type { IconName } from '../../../shared/ui/icons'
import { toast } from '../../../shared/ui/toast'

/** features that are designed but not built yet */
export const soon = () => toast('Bu bo‘lim tez orada ishga tushadi')

interface RowProps { icon: IconName; title: string; hint?: string; extra?: ReactNode }

const Row = ({ icon, title, hint, extra }: RowProps) => (
  <>
    <i><Icon name={icon} size={19} /></i><span><b>{title}</b>{hint && <small>{hint}</small>}</span>{extra}<Icon name="right" size={16} />
  </>
)

export const MenuLink = ({ to, ...row }: RowProps & { to: string }) => <Link className="mr" to={to}><Row {...row} /></Link>
export const MenuButton = ({ onClick, danger, ...row }: RowProps & { onClick: () => void; danger?: boolean }) => (
  <button type="button" className={cx('mr', danger && 'danger')} onClick={onClick}><Row {...row} /></button>
)
