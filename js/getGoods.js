const getGoods = () => {
  // const url = '/db/db.json';
  const url = 'https://mytest-4d899-default-rtdb.firebaseio.com/db.json';
  fetch(url)
    .then(res => {
      if (!res.ok) {
        throw new Error(`fetch("${url}") HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then(data => {
      console.log('data: ', data);

    });
};
getGoods();