const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Data received");
    }, 2000);
});

myPromise
    .then((data) => {
        console.log("Success:", data);
    })
    .catch((error) => {
        console.log("Failed:", error);
    });
