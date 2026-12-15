import { LitElement, css, html } from 'lit';

export class GbCounter extends LitElement {
  static properties = {
    count: { type: Number },
    docsHint: { type: String, attribute: 'docs-hint' },
  };

  static styles = css`
    .card {
      max-width: 28rem;
      background: #111827;
      color: #f8fafc;
      border: 1px solid #1e293b;
      border-radius: 12px;
      padding: 2rem;
    }
    .tag {
      display: inline-block;
      font-size: 0.75rem;
      padding: 0.2rem 0.6rem;
      border-radius: 999px;
      background: #1e3a8a;
      color: #93c5fd;
      margin-bottom: 0.75rem;
    }
    button {
      background: #3b82f6;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 0.6rem 1.1rem;
      font-weight: 600;
      cursor: pointer;
    }
  `;

  constructor() {
    super();
    this.count = 0;
    this.docsHint = '';
  }

  render() {
    return html`
      <div class="card">
        <span class="tag">Lit 3 Web Component</span>
        <h1>Fast Shadow DOM Elements</h1>
        <p>${this.docsHint}</p>
        <button type="button" @click=${() => { this.count += 1; }}>
          Count is ${this.count}
        </button>
      </div>
    `;
  }
}

customElements.define('gb-counter', GbCounter);
