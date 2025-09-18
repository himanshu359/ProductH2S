export const generateMockProducts = (count) => {
  const categories = [
    "Clothing",
    "Books",
    "Bikes",
    "Electornics",
    "Shoes",
    "Sports",
  ];
  const brands = [
    "Nike",
    "Apple",
    "Samsung",
    "Sony",
    "LG",
    "Dell",
    "Nothing",
    "Redtape",
    "Addidas",
  ];
  const adjectives = ["Cool", "Smart", "Eco", "Fast", "Premium", "Budget"];
  const status = ["limited", "unavailable", "available"];

  const productsMap = new Map();
  for (let i = 1; i <= count; i++) {
    const id = i;
    const category = categories[Math.floor(Math.random() * categories.length)];
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const price = (Math.random() * 1000).toFixed(2);
    const stock = Math.floor(Math.random() * 500);
    const stat = status[Math.floor(Math.random() * status.length)];

    const product = {
      id,
      image: "",
      name: `${adj} ${brand} ${category} Item`,
      category: category,
      price: parseFloat(price),
      stock: stat=== "unavailable" ? 0 : stock,
      status: stat,
    };
    productsMap.set(id, product);
  }

  return productsMap;
};

export const deepClone = (input) => {
  if (input === null || typeof input !== "object") {
    return input;
  }

  let initialValue = Array.isArray(input) ? [] : {};

  return Object.keys(input).reduce((acc, key) => {
    acc[key] = deepClone(input[key]);
    return acc;
  }, initialValue);
};

export const sort = (data, key, sortDetails) =>{
    let direction = "asc";
    if (key && sortDetails.direction === direction) {
      direction = "desc";
    }
    let sortProduct = [...data];
    const sortedData = sortProduct.sort((a, b) => {
      if (a[1][key] > b[1][key]) return direction === "asc" ? 1 : -1;
      if (a[1][key] < b[1][key]) return direction === "asc" ? -1 : 1;
      return 0;
    });

    return { key, direction, sortedData};
}
