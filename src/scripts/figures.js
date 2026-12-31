import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Compare } from '../figures/Compare';
import { DotGrid } from '../figures/DotGrid';
import { LineChart } from '../figures/LineChart';

const FIGURES = { Compare, DotGrid, LineChart };

export const mountFigure = (host) => {
  createRoot(host).render(createElement(FIGURES[host.dataset.figure], JSON.parse(host.dataset.props)));
};
