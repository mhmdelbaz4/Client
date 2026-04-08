import { Component, OnInit, signal } from '@angular/core';
/* import { SimpleGridComponent } from '../../libs/controls/grid/simple-grid/simple-grid.component';
import { SimpleGridModel } from '../../libs/controls/grid/simple-grid/simple-grid.model';
import { SortedGridComponent } from '../../libs/controls/grid-sorted/sorted-grid.component'; */

/** Which grid implementation is shown in the shell. */
export type GridVariantKey = 'simple' | 'sorted';

@Component({
  selector: 'app-root',
/*   imports: [SimpleGridComponent, SortedGridComponent],
 */  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly year = new Date().getFullYear();

  /** Toggle with `setActiveGrid` — bound in the template. */
  protected readonly activeGrid = signal<GridVariantKey>('simple');

  /** Same static data for both grids (`elements` + `pageSize`). */
/*   protected readonly demoGrid: SimpleGridModel<{ id: number; name: string; role: string }> = {
    pageSize: 4,
    elements: [
      { id: 1, name: 'Ada Lovelace', role: 'Analyst' },
      { id: 2, name: 'Alan Turing', role: 'Mathematician' },
      { id: 3, name: 'Grace Hopper', role: 'Engineer' },
      { id: 4, name: 'Dennis Ritchie', role: 'Systems' },
      { id: 5, name: 'Ken Thompson', role: 'Systems' },
      { id: 6, name: 'Margaret Hamilton', role: 'Engineer' },
      { id: 7, name: 'Edsger Dijkstra', role: 'Theorist' },
      { id: 8, name: 'Barbara Liskov', role: 'Researcher' },
    ],
  }; */

  ngOnInit(): void {
    this.setActiveGrid('simple');
  }

  /** Show either the basic grid or the sortable grid. */
  setActiveGrid(key: GridVariantKey): void {
    this.activeGrid.set(key);
  }
}
