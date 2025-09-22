import { Card, Table, InputNumber, Button, Typography, Empty } from "antd";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { updateQuantity, removeFromCart } from "../store/reducers/Cart";

const { Text } = Typography;

const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const columns = [
    { title: "STT", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => `${price} USD`,
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      render: (qty: number, record: any) => (
        <InputNumber
          min={1}
          value={qty}
          onChange={(val) =>
            dispatch(updateQuantity(record.id, val || 1))
          }
        />
      ),
    },
    {
      title: "Action",
      key: "action",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      render: (_: any, record: any) => (
        <Button danger size="small" onClick={() => dispatch(removeFromCart(record.id))}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Card title="Your Cart" headStyle={{ background: "#fdd" }}>
        {cart.length === 0 ? (
          <Empty description="Empty product in your cart" />
        ) : (
          <>
            <Table
              dataSource={cart}
              columns={columns}
              pagination={false}
              size="small"
              rowKey="id"
            />
            <Text style={{ display: "block", marginTop: 8 }}>
              There are <b>{cart.length}</b> items in your shopping cart.
            </Text>
            <Text strong style={{ color: "red", float: "right", marginTop: 8 }}>
              {total} USD
            </Text>
          </>
        )}
      </Card>
    </div>
  );
};

export default Cart;
