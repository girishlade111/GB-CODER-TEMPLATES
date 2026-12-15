import 'bootstrap/dist/css/bootstrap.min.css';
import { Alert } from 'bootstrap';

const btn = document.getElementById('demoToastBtn');
const host = document.getElementById('alertHost');
let clicks = 0;

if (btn && host) {
  btn.addEventListener('click', () => {
    clicks += 1;
    host.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        Bootstrap 5 JavaScript plugin initialized (${clicks}).
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    const alertEl = host.querySelector('.alert');
    if (alertEl) Alert.getOrCreateInstance(alertEl);
  });
}
