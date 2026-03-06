import { useContext, useEffect, useRef, useState } from 'react'
import BoldSvg from '../../../assets/images/bold-svgrepo-com.svg?react'
import ItalicSvg from '../../../assets/images/italic-svgrepo-com.svg?react'
import ThroughSvg from '../../../assets/images/line-through-strike-svgrepo-com.svg?react'
import UnderlineSvg from '../../../assets/images/underline-svgrepo-com.svg?react'
import { SelectionContext } from '../../../contexts/SelectionContext'
import { computeBlockParentOfSelection } from '../../../utils/computeBlockParentOfSelection'
import { computeDefaultStylesOfSelection } from '../../../utils/computeDefaultStylesOfSelection'
import { AnchorPicker } from '../AnchorPicker/AnchorPicker'
import { ColorPicker } from '../ColorPicker/ColorPicker'
import { FontStylePicker } from '../FontStylePicker/FontStylePicker'
import { HtmlPicker } from '../HtmlPicker/HtmlPicker'
import styles from './EditorText.module.css'

const editStyles = [
	{ style: 'font-weight', value: '700', svgIcon: <BoldSvg /> },
	{ style: 'font-style', value: 'italic', svgIcon: <ItalicSvg /> },
	{ style: 'text-decoration', value: 'underline', svgIcon: <UnderlineSvg /> },
	{ style: 'text-decoration', value: 'line-through', svgIcon: <ThroughSvg /> },
]

const wrappers = {
	'#text': 'Text',
	p: 'Pharagraph',
	h1: 'Heading 1',
	h2: 'Heading 2',
	h3: 'Heading 3',
}

export const EditorText = ({ contentEditableRef }) => {
	const [isActive, setIsActive] = useState(false)
	const [defaultValues, setDefaultValues] = useState(null)
	const [defaultWrapper, setDefaultWrapper] = useState(null)
	const editorRef = useRef(null)
	const { value: savedSelection, save, restore } = useContext(SelectionContext)

	const handleClick = parent => {
		document.querySelectorAll(`.${styles.item}`).forEach(el => {
			if (el !== parent) {
				el.classList.remove('active')
				el.style.width = 'initial'
				el.style.width = 'initial'
			}
		})

		handleSelectionChange()
	}

	const handleComputePosition = range => {
		if (!range || !editorRef.current) return

		const toolbar = editorRef.current

		toolbar.classList.add(styles.show)

		const parent = toolbar.offsetParent
		if (!parent) return

		const rangeRect = range.getBoundingClientRect()
		const parentRect = parent.getBoundingClientRect()

		const width = toolbar.offsetWidth
		const height = toolbar.offsetHeight

		const leftPos =
			rangeRect.left - parentRect.left + rangeRect.width / 2 - width / 2

		const topPos = rangeRect.top - parentRect.top - height - 10

		toolbar.style.transform = `translate(${leftPos}px, ${topPos}px)`
	}

	const handleBlockParent = range => {
		const block = computeBlockParentOfSelection(
			range.startContainer,
			Object.keys(wrappers),
		)
		if (block === null) return '#text'
		return block.tagName.toLowerCase()
	}

	const handleSelectionChange = event => {
		if (event !== null) {
			const el = event?.target?.activeElement
			if (!el || el !== contentEditableRef.current) return
		}

		const sel = window.getSelection()

		if (savedSelection && savedSelection.range.toString()) {
			handleComputePosition(savedSelection.range)
			setDefaultValues(computeDefaultStylesOfSelection(savedSelection.range))
			setDefaultWrapper(handleBlockParent(savedSelection.range))
			setIsActive(true)
		} else if (sel.toString()) {
			const range = sel.getRangeAt(0)
			handleComputePosition(range)
			setDefaultValues(computeDefaultStylesOfSelection(range))
			setDefaultWrapper(handleBlockParent(range))
			setIsActive(true)
		} else {
			setIsActive(false)
		}
	}

	useEffect(() => {
		handleSelectionChange(null)
	}, [isActive])

	useEffect(() => {
		document.addEventListener('selectionchange', handleSelectionChange)
		return () => {
			document.removeEventListener('selectionchange', handleSelectionChange)
		}
	}, [savedSelection])

	useEffect(() => {
		const handleClick = e => {
			if (!e.target.closest(`.${styles.container}`)) {
				restore()
				if (window.getSelection().isCollapsed) setIsActive(false)
			}
		}

		document.addEventListener('click', handleClick)

		return () => document.removeEventListener('click', handleClick)
	}, [])

	return (
		<>
			{isActive && (
				<div className={styles.container} ref={editorRef}>
					<div className={styles.editListContainer}>
						<HtmlPicker
							onSelectionChange={handleSelectionChange}
							className={styles.item}
							defaultValue={defaultWrapper}
							wrappers={wrappers}
						/>
					</div>

					<div className={styles.editListContainer}>
						{editStyles.map(({ style, value, svgIcon }) => (
							<FontStylePicker
								key={value}
								style={style}
								value={value}
								className={styles.item}
								onClick={handleClick}
								svg={svgIcon}
								defaultValue={
									defaultValues && defaultValues[style] === value
										? defaultValues[style]
										: null
								}
							/>
						))}
					</div>

					<div className={styles.editListContainer}>
						<ColorPicker
							isColor={true}
							className={styles.item}
							onClick={handleClick}
							onUpdateEditorPos={handleComputePosition}
							defaultValue={defaultValues.color}
						/>
						<ColorPicker
							isColor={false}
							className={styles.item}
							onClick={handleClick}
							onUpdateEditorPos={handleComputePosition}
							defaultValue={defaultValues['background-color']}
						/>
					</div>

					<div className={styles.editListContainer}>
						<AnchorPicker
							className={styles.item}
							onClick={handleClick}
							defaultValue={defaultValues.link}
							onFocus={save}
							onBlur={restore}
						/>
					</div>
				</div>
			)}
		</>
	)
}
