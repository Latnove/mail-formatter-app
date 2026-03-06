import styles from './CircleButton.module.css'

export const CircleButton = ({ onClick, color }) => {
	return (
		<button
			className={styles.button}
			onClick={onClick}
			style={{ backgroundColor: color }}
		></button>
	)
}
