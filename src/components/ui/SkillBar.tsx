'use client';

import { motion } from 'framer-motion';

interface Props {
  label: string;
  percentage: number;
  index?: number;
}

export function SkillBar({ label, percentage, index = 0 }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-slate-700 dark:text-slate-300 font-medium">{label}</span>
        <span className="text-slate-400 dark:text-slate-500 tabular-nums">{percentage}%</span>
      </div>
      <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: index * 0.07 }}
        />
      </div>
    </div>
  );
}
