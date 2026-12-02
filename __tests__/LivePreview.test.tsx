import { act, render, screen } from '@testing-library/react';
import { LivePreview, pageCountFor, A4_PAGE_HEIGHT } from '@/components/editor/LivePreview';

type Callback = (entries: Array<{ contentRect: { width: number } }>) => void;

const observers: Array<{ callback: Callback; target: Element | null }> = [];

class FakeResizeObserver {
  private readonly record: { callback: Callback; target: Element | null };
  constructor(callback: Callback) {
    this.record = { callback, target: null };
    observers.push(this.record);
  }
  observe(target: Element): void {
    this.record.target = target;
  }
  disconnect(): void {}
  unobserve(): void {}
}

let contentHeight = A4_PAGE_HEIGHT;

beforeAll(() => {
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = FakeResizeObserver;
  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
    configurable: true,
    get() {
      return contentHeight;
    },
  });
});

afterEach(() => {
  observers.length = 0;
  contentHeight = A4_PAGE_HEIGHT;
});

function resizeAll(width: number): void {
  act(() => {
    for (const observer of observers) observer.callback([{ contentRect: { width } }]);
  });
}

describe('pageCountFor', () => {
  it('counts whole A4 pages, ignoring sub-pixel overshoot', () => {
    expect(pageCountFor(0)).toBe(1);
    expect(pageCountFor(A4_PAGE_HEIGHT)).toBe(1);
    expect(pageCountFor(A4_PAGE_HEIGHT + 1)).toBe(1);
    expect(pageCountFor(A4_PAGE_HEIGHT + 40)).toBe(2);
    expect(pageCountFor(A4_PAGE_HEIGHT * 3 - 10)).toBe(3);
    expect(pageCountFor(Number.NaN)).toBe(1);
  });
});

describe('LivePreview', () => {
  it('shows one page and no page breaks for a one-page CV', () => {
    render(<LivePreview />);
    resizeAll(397);

    expect(screen.getByTestId('preview-page-count')).toHaveTextContent('1 page');
    expect(screen.queryAllByTestId('preview-page-break')).toHaveLength(0);
    expect(screen.getByTestId('preview-frame').style.height).toBe(`${Math.round(A4_PAGE_HEIGHT / 2)}px`);
  });

  it('grows the frame instead of clipping a CV that runs onto later pages', () => {
    contentHeight = A4_PAGE_HEIGHT * 2 + 300;
    render(<LivePreview />);
    resizeAll(397);

    // Before the fix the frame was always exactly one scaled page tall, so
    // pages two and three were cut off in the editor.
    expect(screen.getByTestId('preview-page-count')).toHaveTextContent('3 pages');
    expect(screen.getAllByTestId('preview-page-break')).toHaveLength(2);
    expect(screen.getByTestId('preview-frame').style.height).toBe(`${Math.round(A4_PAGE_HEIGHT * 0.5 * 3)}px`);
  });
});
