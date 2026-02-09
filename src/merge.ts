export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[]
): number[] {
  const result: number[] = [];

  let i = 0;
  let j = 0;
  let k = collection3.length - 1; // start from smallest in collection3

  while (
    i < collection1.length ||
    j < collection2.length ||
    k >= 0
  ) {
    const candidates: number[] = [];

    if (i < collection1.length) candidates.push(collection1[i]);
    if (j < collection2.length) candidates.push(collection2[j]);
    if (k >= 0) candidates.push(collection3[k]);

    const min = Math.min(...candidates);

    result.push(min);

    if (i < collection1.length && collection1[i] === min) i++;
    else if (j < collection2.length && collection2[j] === min) j++;
    else k--;
  }

  return result;
}
