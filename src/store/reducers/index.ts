import { combineReducers } from "redux";
import { List } from "./List";
import { Cart } from "./Cart";

const rootReducer = combineReducers({
    list:List,
    cart:Cart,
})

export default rootReducer

