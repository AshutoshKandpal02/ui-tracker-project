interface AvatarProps {
  name: string
  colorClass?: string
  size?: 'sm' | 'md'
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function Avatar({ name, colorClass = 'bg-slate-600', size = 'md' }: AvatarProps) {
  const dimensions = size === 'sm' ? 'h-6 w-6 text-[10px]' : 'h-8 w-8 text-xs'
  return (
    <div className={`${dimensions} ${colorClass} inline-flex items-center justify-center rounded-full font-semibold text-white`}>
      {initials(name)}
    </div>
  )
}
