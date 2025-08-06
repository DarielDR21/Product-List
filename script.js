const cartButtons = document.querySelectorAll('.cart-button');


cartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const parentNode = button.parentNode
    button.textContent = ""

    button.classList.toggle('item-selected')

  })
})