import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch } from 'react-redux';
import { deleteProduct } from '../redux/actions/productActions';

const Product = ({name, price, description, inStock, imageUrl, _id}) => {
  const dispatch = useDispatch();
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={imageUrl} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text>Price: ${price}</Card.Text>
        <Card.Text>{inStock ? 'In Stock' : 'Out of Stock'}</Card.Text>
      </Card.Body>
      <Card.Footer>
        <Button variant="success">Update</Button>
        <Button variant="danger" className="ms-2" onClick={() => dispatch(deleteProduct(_id))}>Delete</Button>
      </Card.Footer>
    </Card>
  )
}

export default Product