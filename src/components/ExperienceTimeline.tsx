import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useInView, useReducedMotion } from 'motion/react';
import { EXPERIENCE, TIMELINE_MONTHS } from '../content';

const DESKTOP_TICKS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MOBILE_TICKS = [0, 3, 6, 9, 11];

function useIsCompactViewport(): boolean {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 720px)');
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return compact;
}

export function ExperienceTimeline() {
  const [selectedId, setSelectedId] = useState(EXPERIENCE[0].id);
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prefersReducedMotion = useReducedMotion();
  const isCompact = useIsCompactViewport();
  const chartInView = useInView(chartContainerRef, { once: true, amount: 0.25 });

  const hasEntered = Boolean(prefersReducedMotion || chartInView);

  const chartData = useMemo(
    () =>
      EXPERIENCE.map((item) => ({
        ...item,
        displaySpan: hasEntered ? item.span : [item.span[0], item.span[0]],
      })),
    [hasEntered],
  );

  const handleSelect = (id: string, scrollToRow: boolean) => {
    setSelectedId(id);
    if (scrollToRow) {
      const target = rowRefs.current[id];
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'nearest',
        });
      }
    }
  };

  return (
    <section
      id="experience"
      className="section-block container"
      aria-labelledby="experience-heading"
    >
      <div className="section-header">
        <h2 id="experience-heading" className="kicker">
          03 / Experience
        </h2>
        <span className="section-meta tabular">Oct 2025 – Aug 2026</span>
      </div>

      <div className="timeline-chart-box" ref={chartContainerRef}>
        <p className="kicker" style={{ marginBottom: '0.65rem' }}>
          Click any bar to highlight its row below
        </p>

        <div
          className="timeline-chart-inner"
          role="img"
          aria-label="Timeline chart showing five internships from October 2025 to August 2026"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 8, right: isCompact ? 14 : 24, left: 4, bottom: 10 }}
              barSize={isCompact ? 22 : 26}
            >
              <CartesianGrid
                horizontal={false}
                stroke="#CFC4B2"
                strokeDasharray="2 3"
              />
              <XAxis
                type="number"
                domain={[0, 11]}
                ticks={isCompact ? MOBILE_TICKS : DESKTOP_TICKS}
                tickFormatter={(index: number) => TIMELINE_MONTHS[index] ?? ''}
                axisLine={{ stroke: '#26221F' }}
                tickLine={{ stroke: '#CFC4B2' }}
                tick={{ fill: '#5C534C', fontSize: 14 }}
                interval={0}
                height={34}
              />
              <YAxis
                type="category"
                dataKey={isCompact ? 'mobileLabel' : 'shortLabel'}
                width={isCompact ? 98 : 196}
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#26221F',
                  fontSize: 14,
                  fontWeight: 600,
                }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(180, 83, 47, 0.08)' }}
                formatter={(_value, _name, item) => {
                  const row = item.payload as (typeof EXPERIENCE)[number];
                  return [row.period, row.org];
                }}
                labelFormatter={(_label, payload) => {
                  const row = payload?.[0]?.payload as
                    | (typeof EXPERIENCE)[number]
                    | undefined;
                  return row ? row.role : '';
                }}
                contentStyle={{
                  backgroundColor: '#F5EFE4',
                  border: '1px solid #26221F',
                  borderRadius: 0,
                  boxShadow: 'none',
                  fontSize: '14px',
                  color: '#26221F',
                }}
              />
              <Bar
                dataKey="displaySpan"
                radius={0}
                isAnimationActive={hasEntered && !prefersReducedMotion}
                animationDuration={750}
                animationEasing="ease-out"
                onClick={(data) => {
                  const item = data as unknown as {
                    id?: string;
                    payload?: { id?: string };
                  };
                  const id = item.payload?.id ?? item.id;
                  if (id) handleSelect(id, true);
                }}
                style={{ cursor: 'pointer' }}
              >
                {EXPERIENCE.map((entry) => (
                  <Cell
                    key={entry.id}
                    fill={entry.id === selectedId ? '#B4532F' : entry.fill}
                    stroke={entry.id === selectedId ? '#26221F' : 'none'}
                    strokeWidth={entry.id === selectedId ? 1.5 : 0}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="timeline-ledger" role="group" aria-label="Full experience record">
        {EXPERIENCE.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                rowRefs.current[item.id] = el;
              }}
              type="button"
              className={`timeline-row${isSelected ? ' is-selected' : ''}`}
              onClick={() => handleSelect(item.id, false)}
              aria-pressed={isSelected}
            >
              <span className="timeline-row-period tabular">{item.period}</span>
              <span className="timeline-row-title">
                {item.role}
                <span className="timeline-row-org">{item.org}</span>
              </span>
              <span className="timeline-row-summary">{item.summary}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
