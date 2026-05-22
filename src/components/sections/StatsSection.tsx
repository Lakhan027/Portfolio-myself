import { stats } from '@/lib/data/stats';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

export function StatsSection() {
  return (
    <section className="bg-gradient-to-br from-slate-800 to-blue-900 py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="py-2">
              <div className="text-3xl md:text-4xl font-extrabold text-white leading-none">
                <AnimatedCounter target={stat.value} decimals={stat.decimals} />
                <span className="text-xl md:text-2xl font-bold text-white/80">{stat.suffix}</span>
              </div>
              <div className="mt-1.5 text-xs uppercase tracking-widest text-white/50 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
