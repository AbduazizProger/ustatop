import { useCatalog } from '../../../app/services'
import { Sheet } from '../../../shared/ui/Sheet'
import { Option } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { usePreferences } from './preferencesStore'

export function LocationSheet({ onClose }: { onClose: () => void }) {
  const catalog = useCatalog()
  const { districtId, setDistrict } = usePreferences()
  return (
    <Sheet title="Manzilingiz" subtitle="Bazagacha masofa va yetkazish narxi shunga qarab hisoblanadi" onClose={onClose}>
      <div className="opts">
        {catalog.districts.map((d) => (
          <Option key={d.id} selected={d.id === districtId} title={`${d.name} tumani`} hint={`Eng yaqin baza: ${catalog.nearestBase(d.id).short}`}
            onSelect={() => { setDistrict(d.id); onClose(); toast(`Manzil: ${d.name} tumani`) }} />
        ))}
      </div>
    </Sheet>
  )
}
