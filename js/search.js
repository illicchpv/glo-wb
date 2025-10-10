const search = function () {
  const input = document.querySelector('.search-block > input');
  const searchBtn = document.querySelector('.search-block > button');

  const dataUrl = '/db/db.json';

  const renderGoods = (goods) => {
    const goodsContainer = document.querySelector('.long-goods-list');

    if (goods.length === 0) {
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

  const getData = (value) => {
    fetch(dataUrl)
      .then(res => {
        if (!res.ok) throw new Error(`fetch("${dataUrl}") HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        console.log('value: ', value);
        const array = data.filter(good => good.name.toLowerCase().includes(value.toLowerCase()));
        localStorage.setItem('goods', JSON.stringify(array));
        // console.log('location: ', location.pathname); //  /goods.html
        if (location.pathname !== '/goods.html') {
          location.href = 'goods.html';
        } else {
          renderGoods(array);
        }
      });
  };

  searchBtn.addEventListener('click', (e) => {
    console.log('searchBtn click input value:', input.value);
    getData(input.value);
  });

};
search();