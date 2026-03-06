import clsx from 'clsx'
import { useRef } from 'react'
import { highlightSelection } from '../../../utils/highlightSelection'
import { IconButton } from '../Button/IconButton/IconButton'
import styles from './FontStylePicker.module.css'

export const FontStylePicker = ({
	style,
	value,
	className,
	onClick,
	defaultValue,
	svg,
}) => {
	const changerRef = useRef(null)
	return (
		<div className={clsx(styles.select, className)} ref={changerRef}>
			<IconButton
				className={clsx(
					styles.button,
					defaultValue !== null && styles.activeButton,
				)}
				onClick={e => {
					e.preventDefault()

					highlightSelection(style, value)
					onClick(changerRef.current)
				}}
				svg={svg}
			/>
		</div>
	)
}
