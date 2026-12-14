import { Link } from 'react-router-dom'
import { cx } from '../../../shared/lib/format'
import { PageHead } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import { useNotifications, useUnread } from './notificationStore'

export default function NotificationsPage() {
  const { items, markRead } = useNotifications()
  const unread = useUnread()
  return (
    <>
      <PageHead small={unread ? `${unread} ta o‘qilmagan` : 'Hammasi o‘qilgan'} title="Bildirishnomalar" back />
      <div className="stack">
        {items.map((n) => (
          <Link key={n.id} className={cx('card ntf', !n.read && 'unread')} to={n.link} onClick={() => markRead(n.id)}>
            <i><Icon name={n.icon} size={20} /></i>
            <span className="grow"><b>{n.title}</b><span className="small muted">{n.text}</span></span>
            <span className="small muted time">{n.time}</span>
          </Link>
        ))}
      </div>
    </>
  )
}
