import { Avatar } from '../../tasks/components/Avatar'

interface PresenceAvatarProps {
  name: string
  colorClass: string
}

export function PresenceAvatar({ name, colorClass }: PresenceAvatarProps) {
  return <Avatar name={name} colorClass={colorClass} size="sm" />
}
