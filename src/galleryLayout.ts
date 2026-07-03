export interface LayoutRow {
  cells: number[]; // image index, or -1 for an empty spacer cell
}

export function buildLayout(count: number, cols: number): LayoutRow[] {
  const rows: LayoutRow[] = [];
  let next = 0;
  let r = 0;

  while (next < count) {
    const cells = new Array(cols).fill(-1);
    const a = (r * 2 + (r % 2)) % cols;
    cells[a] = next++;

    if (r % 3 === 0 && next < count) {
      let b = (a + 2) % cols;
      if (b === a) b = (a + 1) % cols;
      cells[b] = next++;
    }

    rows.push({ cells });
    r++;
  }

  return rows;
}
