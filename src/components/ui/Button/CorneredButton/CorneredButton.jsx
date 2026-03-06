import clsx from 'clsx'
import styles from './CorneredButton.module.css'

export const CorneredButton = ({
	className,
	isPrimary,
	isSecondary,
	onClick,
	children,
}) => {
	return (
		<button
			className={clsx(
				className,
				styles.button,
				isPrimary && styles.primary,
				isSecondary && styles.isSecondary,
			)}
			onClick={onClick}
		>
			{children}
		</button>
	)
}
