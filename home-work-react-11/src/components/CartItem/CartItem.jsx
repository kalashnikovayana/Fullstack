import { useDispatch } from 'react-redux'
import ListItem from '@mui/material/ListItem'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import ListItemText from '@mui/material/ListItemText'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteIcon from '@mui/icons-material/Delete'
import LocalCafeOutlinedIcon from '@mui/icons-material/LocalCafeOutlined'
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../../app/slices/cartSlice.js'
import styles from './CartItem.module.scss'

export const CartItem = (props) => {
  const item = props.item
  const dispatch = useDispatch()

  return (
    <ListItem
      divider
      secondaryAction={
        <IconButton
          edge="end"
          aria-label="Remove from cart"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          <DeleteIcon />
        </IconButton>
      }
    >
      <ListItemAvatar>
        <Avatar variant="square" className={styles.image}>
          <LocalCafeOutlinedIcon />
        </Avatar>
      </ListItemAvatar>

      <ListItemText
        primary={item.name}
        secondary={`$${item.price.toFixed(2)} × ${item.quantity}`}
        slotProps={{ primary: { className: styles.title } }}
      />

      <div className={styles.counter}>
        <IconButton
          size="small"
          aria-label="Decrease"
          disabled={item.quantity <= 1}
          onClick={() => dispatch(decreaseQuantity(item.id))}
        >
          <RemoveIcon fontSize="small" />
        </IconButton>
        <span>{item.quantity}</span>
        <IconButton
          size="small"
          aria-label="Increase"
          onClick={() => dispatch(increaseQuantity(item.id))}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </div>
    </ListItem>
  )
}
