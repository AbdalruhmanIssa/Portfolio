import { ArrowUpRight } from 'lucide-react'
import { wip } from '../data'
import { Reveal, SectionHeader, Tag, Window } from './ui'

const mark = {
  done: { icon: '✓', cls: 'text-green', label: 'done' },
  now: { icon: '▸', cls: 'text-yellow', label: 'in progress' },
  next: { icon: '·', cls: 'text-faint', label: 'not started' },
}

function Running() {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-green">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-green" />
      </span>
      running
    </span>
  )
}

function Roadmap({ steps }) {
  // only finished phases count toward the bar
  const score = steps.filter(([, s]) => s === 'done').length
  const pct = Math.round((score / steps.length) * 100)
  const filled = Math.round((pct / 100) * 20)

  return (
    <div className="font-mono text-sm">
      <p className="text-xs text-dim">
        <span className="text-green">$</span> cat PLAN.md
      </p>
      <p className="mt-3 text-xs whitespace-nowrap" aria-label={`About ${pct}% done`}>
        <span className="text-dim">[</span>
        <span className="text-green">{'█'.repeat(filled)}</span>
        <span className="text-faint/50">{'░'.repeat(20 - filled)}</span>
        <span className="text-dim">]</span> <span className="text-fg">{pct}%</span>
      </p>
      <ol className="mt-4 space-y-1.5">
        {steps.map(([step, status]) => (
          <li key={step} className="flex gap-2.5">
            <span className={`w-3 shrink-0 text-center ${mark[status].cls}`} aria-hidden="true">
              {mark[status].icon}
            </span>
            <span className={status === 'next' ? 'text-faint' : status === 'now' ? 'text-fg' : 'text-dim'}>
              {step}
              <span className="sr-only"> ({mark[status].label})</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Wip() {
  if (wip.items.length === 0) return null

  return (
    <section id="wip" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeader command="ps aux | grep wip" title="Currently building" />

      <div className="space-y-8">
        {wip.items.map((p) => (
          <Reveal key={p.name}>
            <Window title={`${p.name.toLowerCase()} — main`} right={<span className="sr-only">running</span>}>
              <div className={p.roadmap ? 'grid lg:grid-cols-[1.6fr_1fr]' : undefined}>
                <div className="space-y-5 p-5 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <Running />
                      <span className="font-mono text-xs text-faint">started {p.started}</span>
                    </div>
                    <h3 className="mt-2 font-mono text-xl font-bold text-fg">{p.name}</h3>
                    <p className="font-mono text-sm text-dim">{p.tagline}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-fg/90">{p.summary}</p>

                  <ul className="space-y-2 text-sm leading-relaxed text-fg/90">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="font-mono text-green" aria-hidden="true">
                          +
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>

                  {p.links && (
                    <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-sm">
                      {p.links.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-blue hover:underline"
                        >
                          {l.label}
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {p.roadmap && (
                  <div className="border-t border-line bg-bg/40 p-5 sm:p-7 lg:border-t-0 lg:border-l">
                    <Roadmap steps={p.roadmap} />
                  </div>
                )}
              </div>
            </Window>
          </Reveal>
        ))}
        <p className="font-mono text-xs text-faint">
          <span className="text-green">// </span>last updated {wip.updated}
        </p>
      </div>
    </section>
  )
}
