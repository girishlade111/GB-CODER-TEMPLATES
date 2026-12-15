import { fromEvent, map, scan } from 'rxjs';
import './style.css';

const button = document.getElementById('streamBtn');
const output = document.getElementById('streamOutput');

if (button && output) {
  fromEvent(button, 'click')
    .pipe(
      scan((count) => count + 1, 0),
      map((count) => `Emissions: ${count}`),
    )
    .subscribe((label) => {
      output.textContent = label;
    });
}
