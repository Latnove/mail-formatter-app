import clsx from 'clsx'
import { useRef } from 'react'
import BackgroundSvg from '../../../assets/images/background-color-svgrepo-com.svg?react'
import ColorSvg from '../../../assets/images/text-color-svgrepo-com.svg?react'
import { highlightSelection } from '../../../utils/highlightSelection'
import { IconButton } from '../Button/IconButton/IconButton'
import styles from './ColorPicker.module.css'

const colors = [
	{ name: 'default', color: '#252525', backgroundColor: 'initial' },

	{ name: 'gray', color: '#6F6E6B', backgroundColor: '#D9D9D6' },
	{ name: 'brown', color: '#7A4F3B', backgroundColor: '#E5C9BC' },
	{ name: 'orange', color: '#D9730D', backgroundColor: '#F5BE9A' },
	{ name: 'yellow', color: '#B58900', backgroundColor: '#F5D96B' },
	{ name: 'green', color: '#137C6B', backgroundColor: '#BFE4DA' },
	{ name: 'blue', color: '#1F6FEB', backgroundColor: '#C6DAFF' },
	{ name: 'purple', color: '#7B4FC9', backgroundColor: '#D6C6FF' },
	{ name: 'pink', color: '#C0266D', backgroundColor: '#F3BDD4' },
	{ name: 'red', color: '#D1242F', backgroundColor: '#F5B6B9' },
]

export const ColorPicker = ({ onClick, isColor, className, defaultValue }) => {
	const styleProp = isColor ? 'color' : 'backgroundColor'
	const selectRef = useRef(null)
	const listRef = useRef(null)

	const handleClick = () => {
		if (selectRef.current.classList.contains('active')) {
			selectRef.current.classList.remove('active')
		} else {
			selectRef.current.classList.add('active')
		}
	}

	return (
		<div className={clsx(styles.select, className)} ref={selectRef}>
			<IconButton
				className={styles.button}
				onClick={e => {
					e.preventDefault()
					handleClick()
					onClick(selectRef.current)
				}}
				svg={
					isColor ? (
						<ColorSvg style={{ fill: defaultValue, stroke: defaultValue }} />
					) : (
						<BackgroundSvg
							style={{ fill: defaultValue, stroke: defaultValue }}
						/>
					)
				}
			/>

			<div className={styles.list} ref={listRef}>
				{colors.map(el => (
					<IconButton
						key={el.name}
						className={styles.item}
						onClick={e => {
							e.preventDefault()

							highlightSelection(styleProp, el[styleProp])
						}}
						svg={
							isColor ? (
								<ColorSvg
									style={{ fill: el[styleProp], stroke: el[styleProp] }}
								/>
							) : (
								<BackgroundSvg
									style={{ fill: el[styleProp], stroke: el[styleProp] }}
								/>
							)
						}
					/>
				))}
			</div>
		</div>
	)
}
