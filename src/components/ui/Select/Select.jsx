import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import ArrowBottomSvg from '../../../assets/images/down-arrow-backup-2-svgrepo-com.svg?react'
import styles from './Select.module.css'

export const Select = ({
	data,
	defaultValue,
	onSelect,
	onClick = () => {},
	className,
}) => {
	const [selectedValue, setSelectedValue] = useState(defaultValue)
	const [isActive, setIsActive] = useState(false)
	const activeItemRef = useRef(null)

	const handleSelect = el => {
		setIsActive(false)
		setSelectedValue(el)
		onSelect(el)
	}

	const handleClick = () => {
		setIsActive(prev => !prev)
		onClick()
	}

	const computeMaxWidthOfActiveItem = () => {
		const items = Array.from(document.querySelectorAll(`.${styles.item}`))
		if (!items.length) return

		items.forEach(el => {
			el.style.width = ''
		})

		const maxWidth = items.reduce((max, el) => Math.max(max, el.offsetWidth), 0)

		items.forEach(el => {
			el.style.width = `${maxWidth}px`
		})
	}

	useEffect(() => {
		if (isActive) {
			computeMaxWidthOfActiveItem()
		} else activeItemRef.current.style.width = 'auto'
	}, [isActive])

	return (
		<div className={clsx(styles.select, className)}>
			<button
				className={clsx(styles.selectedItem, styles.item)}
				onClick={e => {
					e.preventDefault()
					handleClick()
				}}
				ref={activeItemRef}
			>
				<span className={styles.itemText}>{selectedValue}</span>

				<ArrowBottomSvg className={styles.svg} />
			</button>
			{isActive && (
				<div className={styles.list}>
					{data
						.filter(el => el !== selectedValue)
						.map(el => (
							<button
								key={el}
								className={styles.item}
								onClick={e => {
									e.preventDefault()
									handleSelect(el)
								}}
							>
								<span className={styles.itemText}>{el}</span>
							</button>
						))}
				</div>
			)}
		</div>
	)
}
