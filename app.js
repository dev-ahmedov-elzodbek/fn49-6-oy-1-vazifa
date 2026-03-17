                                                               // vazifa 
                                                               // 1 masala    
async function greet() {
  return "Assalomu alaykum!";
}

greet().then(console.log);

(async () => {
  const result = await greet();
  console.log(result); 
})();                                 



                                                                 // 2- masala
function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Jasur", role: "intern" });
    }, 1500);
  });
}

async function main() {
  const user = await fetchUser();
  console.log(user);
  
}

main();

                                                            //    3- masala
function getCity() {
  return new Promise((resolve) =>
    setTimeout(() => resolve("Toshkent"), 1000));
}
function getWeather(city) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(`${city}da bugun havo bulutli`), 1000));
}

async function showWeather() {
  const city = await getCity();      
  const weather = await getWeather(city); 
  console.log(weather);
 
}

showWeather(); 

                                                        //  4- masala
async function calculate() {
  try {
    const r1 = await riskyOperation(5);
    console.log(r1); 

    const r2 = await riskyOperation(-3);
    console.log(r2);  
  } catch (err) {
    console.log(err.message);
  }
}

calculate();                                       

                                                    // 5- masala

function getProduct(callback) {
  setTimeout(() => callback({ name: "Noutbuk", price: 8500000 }), 1000);
}

function getProductPromise() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ name: "Noutbuk", price: 8500000 }), 1000);
  });
}

async function showProduct() {
  const product = await getProductPromise();
  console.log("Mahsulot:", product.name);  
  console.log("Narxi:", product.price);    
}

showProduct();                                                    