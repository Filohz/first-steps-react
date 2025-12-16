import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
  productName: string;
  quantity: number;
}

const itemsInCart: ItemInCart[] = [
  { productName: "Nintendo switch 2", quantity: 2 },
  { productName: "Atari", quantity: 2 },
  { productName: "Fifa 2026", quantity: 5 },
];

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de Compras</h1>
      {itemsInCart.map(({ productName, quantity }) => (
        <ItemCounter key={productName} name={productName} quantity={quantity} />
      ))}
    </>
  );
}
