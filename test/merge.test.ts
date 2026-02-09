import { merge } from "../src/merge";

describe("merge", () => {
  test("merge three sorted collections", () => {
    const c1 = [0, 3, 4, 31];
    const c2 = [4, 6, 30];
    const c3 = [20, 9, 8, 1];

    expect(merge(c1, c2, c3)).toEqual([
      0, 1, 3, 4, 4, 6, 8, 9, 20, 30, 31
    ]);
  });

  test("handles negative numbers", () => {
    const c1 = [-10, -3, 0];
    const c2 = [-5, 2, 4];
    const c3 = [1, -1, -7]; 

    expect(merge(c1, c2, c3)).toEqual([
      -10, -7, -5, -3, -1, 0, 1, 2, 4
    ]);
  });

  test("handles duplicates", () => {
    const c1 = [1, 2, 2];
    const c2 = [2, 3, 4];
    const c3 = [4, 3, 2];

    expect(merge(c1, c2, c3)).toEqual([
      1, 2, 2, 2, 2, 3, 3, 4, 4
    ]);
  });

  test("handles only 1 values", () => {
    const c1 = [1, 1, 1];
    const c2 = [1, 1];
    const c3 = [1, 1, 1];

    expect(merge(c1, c2, c3)).toEqual([
        1, 1, 1, 1, 1, 1, 1, 1]);
  });

  test("handles empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("one array only", () => {
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
  });
});
