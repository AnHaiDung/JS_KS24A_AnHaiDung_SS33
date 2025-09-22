import { Card, List, Button, Typography } from "antd";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { addToCart } from "../store/reducers/Cart";
import { decreaseStock } from "../store/reducers/List"; 

const { Text } = Typography;

const ProductList = () => {
  const list = useSelector((state: RootState) => state.list);
  const dispatch = useDispatch();

  return (
    <Card title="List Products" headStyle={{ background: "#1677ff", color: "#fff" }}>
      <List
        itemLayout="horizontal"
        dataSource={list}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta
              avatar={<img style={{ width: "70px" }} src={item.img} alt={item.name} />}
              title={item.name}
              description={item.desc}
            />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <Button
                style={{ backgroundColor: "orange", marginBottom: 4 }}
                disabled={item.stock === 0} 
                onClick={() => {
                  dispatch(addToCart({ ...item, quantity: 0, stock: item.stock }));
                  dispatch(decreaseStock(item.id)); 
                }}
              >
                {item.price} USD
              </Button>
              <Text type={item.stock > 0 ? "secondary" : "danger"}>
                Còn lại: {item.stock}
              </Text>
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default ProductList;
