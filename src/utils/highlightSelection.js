import { removeElementWithCopyChilds } from './removeElementWithCopyChilds'

export const highlightSelection = (style, value) => {
	const sel = window.getSelection()
	if (!sel.rangeCount) return

	const range = sel.getRangeAt(0)
	const contents = range.extractContents()

	const childs = contents.querySelectorAll('*')

	const isCleanValues = [
		[...contents.childNodes].filter(el => el.nodeName === '#text').length > 0
			? false
			: true,
	]

	childs.forEach(el => {
		if (el.tagName === 'SPAN') {
			const hasOtherStyles = Array.from(el.style).some(
				prop => prop !== style && el.style[prop] !== 'inherit',
			)

			if (el.style[style] === value) {
				isCleanValues.push(true)
			} else {
				isCleanValues.push(false)
			}

			if (!hasOtherStyles) {
				removeElementWithCopyChilds(el)
			} else {
				el.style[style] = null
			}
		} else if (el.tagType === 3) {
			el.style[style] = 'inherit'
		}
	})

	contents.childNodes.forEach(el => {
		if (el.nodeType === 1 && el.tagName === 'SPAN') {
			el.style[style] = value
		} else {
			const span = document.createElement('span')
			span.style[style] = value

			el.parentNode.insertBefore(span, el)
			span.appendChild(el)
		}
	})

	range.insertNode(contents)
}
