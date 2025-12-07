import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import ShieldIcon from '@mui/icons-material/Shield';

export const NAVIGATION_ITEMS = [
  {
    label: 'トップ',
    href: '/',
    icon: HomeIcon,
  },
  {
    label: 'キャラクター',
    href: '/characters',
    icon: PeopleIcon,
  },
  {
    label: '装備',
    href: '/equipments',
    icon: ShieldIcon,
  },
] as const;

export const DRAWER_WIDTH = 240;
