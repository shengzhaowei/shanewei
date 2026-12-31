// 文章里的交互图。用法和「不要编造数据」的约束见 ARTICLE_GUIDE.md。
// 构建时先输出完整的静态图，读者滚到附近时 scripts/figures.js 再接上交互。
import { island } from './island';
import { Compare as CompareFigure } from './Compare';
import { DotGrid as DotGridFigure } from './DotGrid';
import { LineChart as LineChartFigure } from './LineChart';

export const Compare = island('Compare', CompareFigure);
export const DotGrid = island('DotGrid', DotGridFigure);
export const LineChart = island('LineChart', LineChartFigure);
export { MetricChart } from './MetricChart';
