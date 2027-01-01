import { useCVStore } from '@/store/cvStore';

const name = (): string => useCVStore.getState().data.personal.name;
const type = (value: string): void => useCVStore.getState().updateField('personal.name', value);

describe('CV store undo history', () => {
  beforeEach(() => {
    type('');
    useCVStore.getState().clearHistory();
  });

  it('steps back and forward through several edits', () => {
    ['a', 'ab', 'abc'].forEach(type);
    const { undo, redo } = useCVStore.getState();

    undo();
    expect(name()).toBe('ab');
    undo();
    expect(name()).toBe('a');
    redo();
    expect(name()).toBe('ab');
    redo();
    expect(name()).toBe('abc');
  });

  it('a completed save is not an undo step and keeps redo available', () => {
    ['a', 'ab'].forEach(type);
    const { undo, redo, markSaved } = useCVStore.getState();

    markSaved();
    undo();
    expect(name()).toBe('a');
    expect(useCVStore.getState().isDirty).toBe(true);
    markSaved();
    redo();
    expect(name()).toBe('ab');
  });
});
