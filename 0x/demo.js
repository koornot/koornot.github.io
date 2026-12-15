for (const panel of document.querySelectorAll('.demo')) {
  const grid = panel.querySelector('.grid')
  const result = panel.querySelector('output')
  let value = 0x80001001
  function render() {
    const hex = value.toString(16).toUpperCase()
    result.textContent = '0x' + hex.replace(/(.+)(.{4})$/, '$1 $2')
    for (const button of grid.children) {
      const bit = (value >>> Number(button.dataset.bit)) & 1
      button.setAttribute('aria-pressed', String(Boolean(bit)))
      button.lastChild.textContent = bit
    }
  }
  for (let i = 31; i >= 0; i--) {
    const button = document.createElement('button')
    button.dataset.bit = i
    button.setAttribute('aria-label', 'Bit ' + i)
    const label = document.createElement('span')
    label.textContent = i
    button.append(label, document.createTextNode(''))
    button.onclick = () => {
      value = (value ^ (1 << i)) >>> 0
      render()
    }
    grid.append(button)
  }
  panel.querySelector('.clear').onclick = () => { value = 0; render() }
  render()
  panel.hidden = false
}
