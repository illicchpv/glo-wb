
const getGoods = () => {
  const fbUrl = 'https://mytest-4d899-default-rtdb.firebaseio.com/db.json';
  const dataUrl = '/db/db.json';
  const links = document.querySelectorAll('.navigation-link');

  const getData = () => {
    fetch(dataUrl)
      .then(res => {
        if (!res.ok) {
          throw new Error(`fetch("${dataUrl}") HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        console.log('data: ', data);

        // При получении данных от сервера сохранять data в localstorage. Использовать метод JSON.stringify при сохранении данных
        localStorage.setItem('data', JSON.stringify(data));
      });
  };

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const category = link.dataset.field;
      const value = link.textContent;
      console.log('category: ', category, 'value: ', value);
      getData();
    });
  });

  localStorage.setItem('goods', JSON.stringify([1, 2, 3]));

  localStorage.getItem('goods');
  const goods = JSON.parse(localStorage.getItem('goods'))
  console.log('localStorage.goods: ', goods);

  localStorage.removeItem('goods')
};
getGoods();