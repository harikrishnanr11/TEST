async function fetchData() {
  const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });

  try {
    const message = await myPromise;
    console.log(message);
  } catch (error) {
    console.error(error);
  }
}
fetchData();