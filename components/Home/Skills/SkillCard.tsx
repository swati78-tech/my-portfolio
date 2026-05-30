import { LucideIcon } from 'lucide-react';

type Props = {
  name: string;
  icon: LucideIcon;
};
const SkillCard = ({ icon: Icon, name }: Props) => {
  return (
    <div className="group relative w-full min-h-[150px] bg-white dark:bg-purple-950 shadow-md rounded-3xl p-5 flex flex-col items-center justify-between text-center gap-4 cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-purple-400 to-blue-600 text-white shadow-lg group-hover:from-purple-300 group-hover:to-blue-800 transition-all duration-300">
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-sm font-medium text-slate-900 dark:text-slate-100 break-words leading-snug max-w-full line-clamp-2">
        {name}
      </span>
    </div>
  );
};

export default SkillCard;
