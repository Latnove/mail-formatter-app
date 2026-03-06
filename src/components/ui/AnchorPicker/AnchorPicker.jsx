import clsx from 'clsx'
import { useRef, useState } from 'react'
import ArrowBottomSvg from '../../../assets/images/down-arrow-backup-2-svgrepo-com.svg?react'
import LinkSvg from '../../../assets/images/link-svgrepo-com.svg?react'
import { insertAnchorSelection } from '../../../utils/insertAnchorSelection'
import { IconButton } from '../Button/IconButton/IconButton'
import styles from './AnchorPicker.module.css'

export const AnchorPicker = ({
	onClick,
	className,
	defaultValue,
	onFocus,
	onBlur,
}) => {
	const [link, setLink] = useState(defaultValue || '')
	const selectRef = useRef(null)

	const init = () => {
		onBlur()
		selectRef.current.classList.remove('active')
	}

	const handleKeyDown = e => {
		if (e.key === 'Enter') {
			e.preventDefault()
			init()
			insertAnchorSelection(link)
		} else if (e.key === 'Escape') {
			e.preventDefault()
			init()
		}
	}

	const handleClick = () => {
		if (selectRef.current.classList.contains('active')) {
			selectRef.current.classList.remove('active')
		} else {
			selectRef.current.classList.add('active')
		}
	}

	return (
		<div className={clsx(className, styles.select)} ref={selectRef}>
			<IconButton
				className={clsx(styles.button, defaultValue && styles.activeButton)}
				onClick={e => {
					e.preventDefault()
					handleClick()
					onClick(selectRef.current)
				}}
				svg={
					<div className={styles.svgContainer}>
						<LinkSvg /> <ArrowBottomSvg className={styles.arrow} />
					</div>
				}
			/>

			<input
				className={styles.input}
				type='text'
				name='link'
				value={link}
				onChange={e => {
					setLink(e.target.value)
				}}
				onKeyDown={handleKeyDown}
				onFocus={onFocus}
				onBlur={init}
				placeholder='Your link'
			/>
		</div>
	)
}
