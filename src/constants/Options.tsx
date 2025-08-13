// constants/Options.tsx or wherever you keep them
import { User, Users, HeartHandshake, Group, DollarSign, CircleDollarSign, Gem } from 'lucide-react';

export const SelectTravelList = [
  {
    id: 1,
    title: 'Just me',
    desc: 'A sole traveler in exploration',
    people: '1',
    icon: <User className="w-6 h-6 text-blue-600" />
  },
  {
    id: 2,
    title: 'A couple',
    desc: 'Two travel in tandem',
    people: '2 people',
    icon: <HeartHandshake className="w-6 h-6 text-pink-500" />
  },
  {
    id: 3,
    title: 'Family',
    desc: 'A group of fun-loving adventurers',
    people: '3 to 5 people',
    icon: <Users className="w-6 h-6 text-green-600" />
  },
  {
    id: 4,
    title: 'Friends',
    desc: 'A bunch of thrill-seekers',
    people: '5 to 10 people',
    icon: <Group className="w-6 h-6 text-yellow-600" />
  }
];

export const SelectBudgetOptions = [
  {
    id: 1,
    title: 'Cheap',
    desc: 'Stay conscious of costs',
    icon: <DollarSign className="w-6 h-6 text-red-500" />
  },
  {
    id: 2,
    title: 'Moderate',
    desc: 'Keep cost on average side',
    icon: <CircleDollarSign className="w-6 h-6 text-orange-500" />
  },
  {
    id: 3,
    title: 'Luxury',
    desc: 'Don’t worry about costs',
    icon: <Gem className="w-6 h-6 text-purple-600" />
  }
];

export const AI_PROMPT = 'Generate Travel Plan for Location: {location}';
