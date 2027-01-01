import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PROJECTS } from '../content';

export function RevenueShareChart() {
  const { chartTitle, chartCaption, revenueShare } = PROJECTS.sliceOfSuccess;

  return (
    <div className="chart-panel">
      <p className="kicker">Share of revenue (%)</p>
      <h4 className="chart-title">{chartTitle}</h4>

      <div
        className="chart-container-bar"
        role="img"
        aria-label="Horizontal bar chart of pizza sales revenue share by category: Classic 26.91%, Supreme 25.46%, Chicken 23.96%, Veggie 23.68%."
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={revenueShare}
            layout="vertical"
            margin={{ top: 10, right: 66, left: 4, bottom: 8 }}
            barCategoryGap="22%"
          >
            <XAxis
              type="number"
              domain={[0, 32]}
              ticks={[0, 10, 20, 30]}
              tickFormatter={(v: number) => `${v}%`}
              axisLine={{ stroke: '#CFC4B2' }}
              tickLine={false}
              tick={{ fill: '#5C534C', fontSize: 14 }}
            />
            <YAxis
              type="category"
              dataKey="category"
              width={86}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#26221F', fontSize: 14, fontWeight: 600 }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(180, 83, 47, 0.08)' }}
              formatter={(value) => [
                `${Number(value ?? 0).toFixed(2)}%`,
                'Revenue share',
              ]}
              contentStyle={{
                backgroundColor: '#F5EFE4',
                border: '1px solid #26221F',
                borderRadius: 0,
                boxShadow: 'none',
                fontSize: '14px',
                color: '#26221F',
              }}
              labelStyle={{ fontWeight: 600, marginBottom: '2px' }}
            />
            <Bar dataKey="share" radius={0} isAnimationActive={false}>
              {revenueShare.map((entry) => (
                <Cell key={entry.category} fill={entry.fill} />
              ))}
              <LabelList
                dataKey="share"
                position="right"
                formatter={(val: unknown) => `${Number(val).toFixed(2)}%`}
                style={{
                  fill: '#26221F',
                  fontSize: '14px',
                  fontWeight: 600,
                  fontVariantNumeric: 'tabular-nums',
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="caption" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
        {chartCaption}
      </p>
    </div>
  );
}
