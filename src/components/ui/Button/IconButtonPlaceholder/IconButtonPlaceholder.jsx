import clsx from 'clsx'
import { useState } from 'react'
import styles from './IconButtonPlaceholder.module.css'

export const IconButtonPlaceholder = ({
	svg,
	onClick,
	placeholder,
	className,
	children,
}) => {
	const [isActive, setIsActive] = useState(false)

	return (
		<div className={clsx(styles.buttonContainer, className)}>
			<button
				className={styles.button}
				onClick={onClick}
				onMouseOver={() => setIsActive(true)}
				onMouseOut={() => setIsActive(false)}
			>
				{svg}
			</button>

			{children}

			{!children && (
				<div className={clsx(styles.placeholder, isActive && styles.isActive)}>
					{placeholder}
				</div>
			)}
		</div>
	)
}
