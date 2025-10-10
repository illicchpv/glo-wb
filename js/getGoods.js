
const getGoods = () => {
  const fbUrl = 'https://mytest-4d899-default-rtdb.firebaseio.com/db.json';
  const links = document.querySelectorAll('.navigation-link');
  const all = document.querySelector('.more');
  const dataUrl = '/db/db.json';

  const renderGoods = (goods) => {
    const goodsContainer = document.querySelector('.long-goods-list');

    if(goods.length === 0){
      goodsContainer.innerHTML = `
        <h2>Таких товаров не найдено!</h2>
      `;
      return;
    }
    goodsContainer.textContent = '';
    goods.forEach(good => {
      const goodBlock = document.createElement('div');
      goodBlock.classList.add('col-lg-3', 'col-sm-6');
      goodBlock.innerHTML = `
        <div class="goods-card">
          <span class="label ${good.label ? null : 'd-none'}">${good.label}</span>
          <img src="db/${good.img}" alt="image: ${good.name}" class="goods-image">
          <h3 class="goods-title">${good.name}</h3>
          <p class="goods-description">${good.description}</p>
          <button class="button goods-card-btn add-to-cart" data-id="${good.id}">
            <span class="button-price">$${good.price}</span>
          </button>
        </div>
      `;
      goodsContainer.append(goodBlock);
    });
  };

  const getData = (value, category) => {
    fetch(dataUrl)
      .then(res => {
        if (!res.ok) throw new Error(`fetch("${dataUrl}") HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        const array = data.filter(item => category ? item[category] === value : item);
        localStorage.setItem('goods', JSON.stringify(array));
        // console.log('location: ', location.pathname); //  /goods.html
        if (location.pathname !== '/goods.html') {
          location.href = 'goods.html';
        } else {
          renderGoods(array);
        }
      });
  };

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const category = link.dataset.field;
      const linkValue = link.textContent;
      console.log('category: ', category, 'value: ', linkValue);
      getData(linkValue, category);
    });
  });

  if (location.pathname !== '/goods.html') {
    all.addEventListener('click', (e) => {
      getData(null, null);
    });
  }

  const g = JSON.parse(localStorage.getItem('goods'));
  if (g && location.pathname === '/goods.html') {
    renderGoods(g);
  }

};
getGoods();