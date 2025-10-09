const search = function () {
  const input = document.querySelector('.search-block > input');
  const searchBtn = document.querySelector('.search-block > button');

  searchBtn.addEventListener('click', (e) => {
    console.log('searchBtn click input value:', input.value);
  });
};
search();