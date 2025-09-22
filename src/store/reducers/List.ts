
const initialState = [
    {
        id: 1,
        name: "Pizza",
        price: 30,
        img: "https://i.ex-cdn.com/vntravellive.com/files/news/2023/05/15/luu-ngay-5-quan-banh-mi-ngon-nen-thu-tai-sai-gon-151953.jpg",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        stock: 16
    },
    {
        id: 2,
        name: "Hamburger",
        price: 15,
        img: "https://i.ex-cdn.com/vntravellive.com/files/news/2023/05/15/luu-ngay-5-quan-banh-mi-ngon-nen-thu-tai-sai-gon-151953.jpg",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        stock: 16
    },
];

export const DECREASE_STOCK = "DECREASE_STOCK";

export const decreaseStock = (id: number) => ({
  type: DECREASE_STOCK,
  payload: id,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function List(state = initialState, action: any) {
  switch (action.type) {
    case DECREASE_STOCK:
      return state.map((p) =>
        p.id === action.payload && p.stock > 0
          ? { ...p, stock: p.stock - 1 }
          : p
      );
    default:
      return state;
  }
}
