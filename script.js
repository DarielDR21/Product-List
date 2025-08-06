const cartButtons = document.querySelectorAll('.cart-button');


cartButtons.forEach(button => {
  button.addEventListener('click', () => {

    const wrapper = document.createElement('div');
    wrapper.classList.add('item-selected');


    const minusBtn = document.createElement('button');
    minusBtn.classList.add('minus-btn')
    minusBtn.textContent = "⊖";
    
    const countDisplay = document.createElement('span');
    countDisplay.textContent = "1";

    const plusBtn = document.createElement('button');
    plusBtn.classList.add('plus-btn')
    plusBtn.textContent = "⊕";

    wrapper.append(minusBtn);
    wrapper.append(countDisplay);
    wrapper.append(plusBtn);

    const parent = button.parentNode;
    parent.replaceChild(wrapper, button)

  })
})