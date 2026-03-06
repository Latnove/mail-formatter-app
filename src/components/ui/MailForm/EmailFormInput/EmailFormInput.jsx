import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import ArrowBottom from '../../../../assets/images/down-arrow-backup-2-svgrepo-com.svg?react'
import styles from './EmailFormInput.module.css'

export const EmailFormInput = ({ data, className, onSelect, defaultValue }) => {
	const [selectedValue, setSelectedValue] = useState(defaultValue)
	const [isActive, setIsActive] = useState(false)
	const activeItemRef = useRef(null)

	const computeMaxWidthOfActiveItem = () => {
		const widths = []

		const items = document.querySelectorAll(`.${styles.item}`)
		items.forEach(el => {
			widths.push(el.clientWidth)
		})

		const maxWidth = Math.max(...widths)

		if (activeItemRef.current.clientWidth < maxWidth) {
			activeItemRef.current.style.width = `${maxWidth}px`
		} else {
			items.forEach(el => {
				if (el !== activeItemRef.current) {
					el.style.width = `${activeItemRef.current.clientWidth}px`
				}
			})
		}
	}

	const handleClick = el => {
		setSelectedValue(el)
		setIsActive(false)
	}

	const handleOpenSelect = () => {
		setIsActive(prev => !prev)
	}

	useEffect(() => {
		if (isActive) {
			computeMaxWidthOfActiveItem()
		} else {
			activeItemRef.current.style.width = ''
		}
	}, [isActive])

	return (
		<div className={clsx(styles.container, className)}>
			<span className={styles.title}>From: </span>

			<div className={styles.select}>
				<div
					className={clsx(styles.selectedItem, styles.item)}
					onClick={handleOpenSelect}
					ref={activeItemRef}
				>
					<img
						className={styles.image}
						src={selectedValue.image}
						alt='email avatar'
					/>
					<span className={styles.itemText}>{selectedValue.email}</span>

					<ArrowBottom className={styles.svg} />
				</div>
				{isActive && (
					<div className={styles.list}>
						{data
							.filter(el => el.email !== selectedValue.email)
							.map(el => (
								<div
									key={el.email}
									className={styles.item}
									onClick={() => {
										handleClick(el)
										onSelect(el)
									}}
								>
									<img
										className={styles.image}
										src={el.image}
										alt='email avatar'
									/>
									<span className={styles.itemText}>{el.email}</span>
								</div>
							))}
					</div>
				)}
			</div>

			<div className={styles.methods}>
				<button className={styles.button} onClick={e => e.preventDefault()}>
					Dw
				</button>
				<button className={styles.button} onClick={e => e.preventDefault()}>
					Udw
				</button>
			</div>
		</div>
	)
}
