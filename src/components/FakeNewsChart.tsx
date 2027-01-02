import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PROJECTS } from '../content';

function useIsNarrow(): boolean {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 640px)');
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return narrow;
}

const SHORT_MODEL_LABELS: Record<string, string> = {
  'KNN (k=5)': 'KNN',
  'Logistic Regression': 'Log. Reg.',
  'Random Forest': 'Random Forest',
  MLP: 'MLP',
};

export function FakeNewsChart() {
  const { chartTitle, chartCaption, metrics } = PROJECTS.fakeNews;
  const isNarrow = useIsNarrow();

  return (
    <figure className="chart-panel chart-panel-boxed" style={{ margin: 0 }}>
      <div className="chart-panel-head">
        <p className="kicker">Cross-validation score (0.50 – 1.00)</p>
        <h4 className="chart-title">{chartTitle}</h4>
      </div>

      <div
        className={
          isNarrow
            ? 'chart-container-grouped chart-container-grouped-mobile'
            : 'chart-container-grouped'
        }
        role="img"
        aria-label="Grouped bar chart comparing Accuracy and ROC-AUC on the WELFake dataset: KNN (k=5) 0.878 and 0.950; Logistic Regression 0.961 and 0.993; Random Forest 0.938 and 0.986; MLP 0.960 and 0.993."
      >
        <ResponsiveContainer width="100%" height="100%">
          {isNarrow ? (
            <BarChart
              data={metrics}
              layout="vertical"
              margin={{ top: 16, right: 56, left: 4, bottom: 12 }}
              barGap={4}
              barCategoryGap="22%"
            >
              <CartesianGrid
                horizontal={false}
                stroke="#CFC4B2"
                strokeDasharray="2 3"
              />
              <XAxis
                type="number"
                domain={[0.5, 1.02]}
                ticks={[0.5, 0.75, 1.0]}
                tickFormatter={(v: number) => v.toFixed(2)}
                axisLine={{ stroke: '#26221F' }}
                tickLine={false}
                tick={{ fill: '#5C534C', fontSize: 14 }}
              />
              <YAxis
                type="category"
                dataKey="model"
                width={106}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: string) => SHORT_MODEL_LABELS[v] ?? v}
                tick={{ fill: '#26221F', fontSize: 14, fontWeight: 600 }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(180, 83, 47, 0.08)' }}
                formatter={(value, name, item) => [
                  Number(value ?? 0).toFixed(3),
                  item?.dataKey === 'accuracy' ||
                  String(name ?? '').toLowerCase() === 'accuracy'
                    ? 'Accuracy'
                    : 'ROC-AUC',
                ]}
                contentStyle={{
                  backgroundColor: '#F5EFE4',
                  border: '1px solid #26221F',
                  borderRadius: 0,
                  boxShadow: 'none',
                  fontSize: '14px',
                  color: '#26221F',
                }}
              />
              <Legend
                verticalAlign="top"
                align="left"
                iconType="square"
                wrapperStyle={{
                  fontSize: '14px',
                  paddingBottom: '10px',
                  color: '#26221F',
                }}
              />
              <Bar
                dataKey="accuracy"
                name="Accuracy"
                fill="#B4532F"
                radius={0}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="accuracy"
                  position="right"
                  formatter={(v: unknown) => Number(v).toFixed(3)}
                  style={{
                    fill: '#26221F',
                    fontSize: '14px',
                    fontWeight: 600,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                />
              </Bar>
              <Bar
                dataKey="rocAuc"
                name="ROC-AUC"
                fill="#26221F"
                radius={0}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="rocAuc"
                  position="right"
                  formatter={(v: unknown) => Number(v).toFixed(3)}
                  style={{
                    fill: '#26221F',
                    fontSize: '14px',
                    fontWeight: 600,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                />
              </Bar>
            </BarChart>
          ) : (
            <BarChart
              data={metrics}
              margin={{ top: 28, right: 16, left: 6, bottom: 18 }}
              barGap={8}
              barCategoryGap="24%"
            >
              <CartesianGrid
                vertical={false}
                stroke="#CFC4B2"
                strokeDasharray="2 3"
              />
              <XAxis
                dataKey="model"
                axisLine={{ stroke: '#26221F' }}
                tickLine={false}
                tick={{ fill: '#26221F', fontSize: 14, fontWeight: 600 }}
                interval={0}
                height={42}
              />
              <YAxis
                domain={[0.5, 1.06]}
                ticks={[0.5, 0.6, 0.7, 0.8, 0.9, 1.0]}
                tickFormatter={(v: number) => v.toFixed(1)}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#5C534C', fontSize: 14 }}
                width={46}
              />
              <Tooltip
                cursor={{ fill: 'rgba(180, 83, 47, 0.08)' }}
                formatter={(value, name, item) => [
                  Number(value ?? 0).toFixed(3),
                  item?.dataKey === 'accuracy' ||
                  String(name ?? '').toLowerCase() === 'accuracy'
                    ? 'Accuracy'
                    : 'ROC-AUC',
                ]}
                contentStyle={{
                  backgroundColor: '#F5EFE4',
                  border: '1px solid #26221F',
                  borderRadius: 0,
                  boxShadow: 'none',
                  fontSize: '14px',
                  color: '#26221F',
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="square"
                wrapperStyle={{
                  fontSize: '14px',
                  paddingBottom: '12px',
                  color: '#26221F',
                }}
              />
              <Bar
                dataKey="accuracy"
                name="Accuracy"
                fill="#B4532F"
                radius={0}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="accuracy"
                  position="top"
                  formatter={(v: unknown) => Number(v).toFixed(3)}
                  style={{
                    fill: '#26221F',
                    fontSize: '14px',
                    fontWeight: 600,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                />
              </Bar>
              <Bar
                dataKey="rocAuc"
                name="ROC-AUC"
                fill="#26221F"
                radius={0}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="rocAuc"
                  position="top"
                  formatter={(v: unknown) => Number(v).toFixed(3)}
                  style={{
                    fill: '#26221F',
                    fontSize: '14px',
                    fontWeight: 600,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                />
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <figcaption className="caption">{chartCaption}</figcaption>
    </figure>
  );
}
