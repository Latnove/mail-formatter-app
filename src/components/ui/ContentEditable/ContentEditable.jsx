import clsx from 'clsx'
import styles from './ContentEditable.module.css'

export const ContentEditable = ({ className, ref, onMouseUp }) => {
	const handleKeyDown = e => {
		if (e.key === 'Tab') {
			e.preventDefault()

			const selection = window.getSelection()
			const range = selection.getRangeAt(0)

			let currentNode = range.startContainer

			let firstSpan = currentNode

			while (firstSpan && firstSpan.parentNode) {
				if (firstSpan.parentNode.tagName === 'SPAN') {
					firstSpan = firstSpan.parentNode
				} else {
					break
				}
			}

			if (firstSpan && firstSpan.tagName === 'SPAN') {
				const emptyNode = document.createTextNode('\u200B')
				firstSpan.parentNode.insertBefore(emptyNode, firstSpan.nextSibling)

				range.setStart(emptyNode, 1)
				range.collapse(true)
			}
		}
	}

	const handleClick = e => {
		const anchorEl = e.target.closest('a[href]')
		if (anchorEl && anchorEl.tagName === 'A') {
			window.open(anchorEl.href, '_blank')
		}
	}

	const handleInput = e => {
		if (e.target.innerHTML === '<br>') {
			e.target.innerHTML = ''
		}
	}

	return (
		<div
			ref={ref}
			className={clsx(className, styles.contentEditable)}
			contentEditable='true'
			onKeyDown={handleKeyDown}
			onClick={handleClick}
			onInput={handleInput}
			onMouseUp={onMouseUp}
			onKeyUp={onMouseUp}
			suppressContentEditableWarning
		></div>
	)
}
