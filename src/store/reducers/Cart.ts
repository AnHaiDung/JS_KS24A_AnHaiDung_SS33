export interface CartItem {
  id: number;
  name: string;
  price: number;
  stock: number;
  quantity: number;
}

const initialState: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

export const ADD_TO_CART = "ADD_TO_CART";
export const UPDATE_QUANTITY = "UPDATE_QUANTITY";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";

export const addToCart = (item: CartItem) => ({ type: ADD_TO_CART, payload: item });
export const updateQuantity = (id: number, quantity: number) => ({
  type: UPDATE_QUANTITY,
  payload: { id, quantity },
});
export const removeFromCart = (id: number) => ({ type: REMOVE_FROM_CART, payload: id });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function Cart(state = initialState, action: any): CartItem[] {
  switch (action.type) {
    case ADD_TO_CART: {
      const item = action.payload;
      const existing = state.find((p) => p.id === item.id);
      if (existing) {
        if (existing.quantity + 1 > existing.stock) {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
          return [...state];
        }
        existing.quantity += 1;
        localStorage.setItem("cart", JSON.stringify(state));
        return [...state];
      } else {
        const updated = [...state, { ...item, quantity: 1 }];
        localStorage.setItem("cart", JSON.stringify(updated));
        return updated;
      }
    }
    case UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;
      const updated = state.map((p) => {
        if (p.id === id) {
          if (quantity > p.stock) {
            alert("Số lượng sản phẩm vượt quá số lượng trong kho");
            return p;
          }
          return { ...p, quantity };
        }
        return p;
      });
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    }
    case REMOVE_FROM_CART: {
      const updated = state.filter((p) => p.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    }
    default:
      return state;
  }
}