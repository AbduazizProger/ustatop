import { Link } from 'react-router-dom'
import { BrandMark } from '../../shared/ui/Icon'

export const Logo = ({ size, wordSize }: { size: number; wordSize?: number }) => (
  <Link className="logo" to="/" aria-label="STROY bosh sahifa"><BrandMark size={size} /><span className="wm" style={{ fontSize: wordSize }}>Stroy</span></Link>
)
