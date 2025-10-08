const search = function () {
  const input = document.querySelector('.search-block > input');
  const searchBtn = document.querySelector('.search-block > button');

  input.addEventListener('input', (e) => {
    console.log('e: ', e.target.value);
  });

  searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('searchBtn click input value:', input.value);
  });
};
search();