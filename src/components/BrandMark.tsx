interface BrandMarkProps {
  size?: number
}

/** Three stepped tabs: the section rail, drawn as the product mark. */
const BrandMark = ({ size = 24 }: BrandMarkProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <rect x="2" y="3" width="20" height="5" rx="1.5" fill="currentColor" />
    <rect x="2" y="10" width="15" height="5" rx="1.5" fill="currentColor" />
    <rect x="2" y="17" width="9" height="4" rx="1.5" fill="currentColor" />
  </svg>
)

export default BrandMark
