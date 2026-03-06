import clsx from 'clsx'
import styles from './SvgWithTextButton.module.css'

export const SvgWithTextButton = ({ className, svg, children, onClick }) => {
	return (
		<div className={clsx(className, styles.item)} onClick={onClick}>
			<div className={styles.svg}>{svg}</div>
			{children}
		</div>
	)
}
