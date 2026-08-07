import { utility } from '../src/index'

const input = '  demo    text  '
const result = utility(input)

const resultEl = document.querySelector<HTMLElement>('[data-demo-result]')

if (resultEl) {
  resultEl.textContent = `${JSON.stringify(input, null, 2)} >>> ${JSON.stringify(result, null, 2)}`
}
