type productsType = 'cel' | 'not' | 'acce';

interface stock {
  quant: number;
}

interface Product {
  info: Record<productsType, stock>;
}

function updatestock(prods: Product) {
  let sum = 0;
  for (const a of Object.values(prods.info)) {
    console.log(a);
  }
  return sum;
}

updatestock({
  info: { not: { quant: 8 }, cel: { quant: 7 }, acce: { quant: 6 } },
});
