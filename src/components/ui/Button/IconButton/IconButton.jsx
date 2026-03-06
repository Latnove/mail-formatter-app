import clsx from 'clsx'
import styles from './IconButton.module.css'

export const IconButton = ({ className, onClick, svg }) => {
	return (
		<button className={clsx(className, styles.button)} onClick={onClick}>
			{svg}
		</button>
	)
}
