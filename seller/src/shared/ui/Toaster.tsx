import { cx } from '../lib/format'
import { Icon } from './Icon'
import { useToast } from './toast'

export function Toaster() {
  const { message, visible } = useToast()
  return (
    <div className={cx('toast', visible && 'show')} role="status" aria-live="polite">
      {message && <><i><Icon name="check" size={18} stroke={2.6} /></i>{message}</>}
    </div>
  )
}
