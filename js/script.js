const cartBtn = document.querySelector('.button-cart');
console.log('cartBtn: ', cartBtn);
console.dir(cartBtn);

// cartBtn.onclick = () => {
//   console.log('click');
// };

cartBtn.addEventListener('click', () => {
  console.log('click');
});
cartBtn.addEventListener('click', () => {
  console.log('click1');
});