const cart = function () {

  const cartBtn = document.querySelector('.button-cart');
  const cart = document.getElementById('modal-cart');
  const modalClose = cart.querySelector('.modal-close');
  const goodsContainer = document.querySelector('.long-goods-list');
  const cartTable = cart.querySelector('.cart-table__goods');
  const totalPrice = cart.querySelector('.card-table__total');
  const modalForm = cart.querySelector('.modal-form');


  const renderCartGoods = (goods) => {
    cartTable.textContent = '';
    let total = 0;
    goods.forEach(good => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${good.name}</td>
        <td>${good.price}</td>
        <td><button class="cart-btn-minus"">-</button></td>
        <td>${good.count}</td>
        <td><button class=" cart-btn-plus"">+</button></td>
        <td>${+good.price * +good.count}</td>
        <td><button class="cart-btn-delete"">x</button></td>      
      `;
      total += +good.price * +good.count;
      cartTable.append(tr);
      tr.addEventListener('click', (event) => {
        const target = event.target;
        if (target.closest('.cart-btn-minus')) {
          if (good.count === 1) return;
          good.count--;
        } else if (target.closest('.cart-btn-plus')) {
          good.count++;
        } else if (target.closest('.cart-btn-delete')) {
          const index = goods.indexOf(good);
          goods.splice(index, 1);
        }
        localStorage.setItem('cart', JSON.stringify(goods));
        renderCartGoods(goods);
      });
    });
    totalPrice.textContent = `${total}$`;
  };

  const sendForm = () => {
    const cartObj = JSON.parse(localStorage.getItem('cart') || '[]');
    console.log('sendForm ');

    const url = 'https://jsonplaceholder.typicode.com/posts';
    fetch(url,
      {
        method: 'POST',
        body: JSON.stringify({
          cartObj,
          name: modalForm.nameCustomer.value,
          phone: modalForm.phoneCustomer.value
        })
      })
      .then(res => res.json())
        .then(data => {
          console.log('res data: ', data)
          localStorage.setItem('cart', '[]');
        })
      .catch(
        error => {
          const errStr = `POST to [${url}] \r\nerror: ` + error.message;
          console.log(errStr);
          alert(errStr);
        }
      ).finally(() => {
        cart.style.display = '';
        modalForm.nameCustomer.value = '';
        modalForm.phoneCustomer.value = '';
      });
  };

  modalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    sendForm();
  });


  // открытие модального окна
  cartBtn.addEventListener('click', () => {
    cart.style.display = 'flex';

    const cartArray = JSON.parse(localStorage.getItem('cart') || '[]');
    renderCartGoods(cartArray);
  });

  // закрытие модального окна по клику на крестик
  modalClose.addEventListener('click', () => {
    cart.style.display = '';
  });
  // закрытие модального окна по клику вне окна
  cart.addEventListener('click', (event) => {
    console.log('event.target: ', event.target);
    if (!event.target.closest('.modal') && event.target.classList.contains('overlay')) {
      cart.style.display = '';
    }
  });
  // закрытие модального окна по нажатию ESC
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      cart.style.display = '';
    }
  });

  if (goodsContainer) {

    goodsContainer.addEventListener('click', (event) => {
      const target = event.target;
      const btnAdd = target.closest('.add-to-cart');
      if (btnAdd) {
        const goodId = btnAdd.dataset.id;
        addToCart(goodId);

        // const id = 1;
        // https://jsonplaceholder.typicode.com/posts
        // fetch('/getGoodById', {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json;charset=utf-8'
        //   },
        //   body: JSON.stringify({id})
        // }).then(res => res.json()).then(data => console.log(data));
      }
    });
  }

  function addToCart(goodId) {
    const goods = JSON.parse(localStorage.getItem('goods'));
    if (!goods) {
      console.error('Нет списка товаров');
      return;
    }
    const clickedGood = goods.find(good => good.id == goodId);
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.some(good => good.id === clickedGood.id)) {
      cart.map(good => {
        if (good.id === clickedGood.id) {
          good.count += 1;
        }
        return good;
      });
    } else {
      clickedGood.count = 1;
      cart.push(clickedGood);
    }
    localStorage.setItem('cart', JSON.stringify(cart));

  }

};
cart();

