import { computeBlockParentOfSelection } from './computeBlockParentOfSelection'

const rangeBlockChildsWithMarkers = (range, sel, callback) => {
	const startMarker = document.createElement('span')
	const endMarker = document.createElement('span')

	startMarker.style.display = 'none'
	endMarker.style.display = 'none'

	const r1 = range.cloneRange()
	r1.collapse(true)
	r1.insertNode(startMarker)

	const r2 = range.cloneRange()
	r2.collapse(false)
	r2.insertNode(endMarker)

	callback()

	const newRange = document.createRange()
	newRange.setStartAfter(startMarker)
	newRange.setEndBefore(endMarker)

	startMarker.remove()
	endMarker.remove()

	sel.removeAllRanges()
	sel.addRange(newRange)
}

export const wrapExtractedContentToTag = (tag, wrappers) => {
	const sel = window.getSelection()
	if (!sel.rangeCount) return

	const range = sel.getRangeAt(0)
	if (range.collapsed) return

	const block = computeBlockParentOfSelection(range.startContainer, wrappers)

	if (tag === '#text') {
		if (!block) return

		const parent = block.parentNode
		if (!parent) return

		if (range.startContainer === block || range.endContainer === block) {
			if (!block || !block.parentNode) return

			rangeBlockChildsWithMarkers(range, sel, () => {
				while (block.firstChild) {
					parent.insertBefore(block.firstChild, block)
				}

				block.remove()
			})

			return
		}

		rangeBlockChildsWithMarkers(range, sel, () => {
			const fragment = document.createDocumentFragment()

			while (block.firstChild) {
				fragment.appendChild(block.firstChild)
			}

			const next = block.nextSibling
			block.remove()

			if (next) {
				parent.insertBefore(fragment, next)
			} else {
				parent.appendChild(fragment)
			}
		})

		return
	}

	if (!wrappers.includes(tag)) return

	if (block) {
		if (block.tagName.toLowerCase() === tag) return

		const newBlock = document.createElement(tag)

		while (block.firstChild) {
			newBlock.appendChild(block.firstChild)
		}

		block.replaceWith(newBlock)

		const newRange = document.createRange()
		newRange.selectNodeContents(newBlock)

		sel.removeAllRanges()
		sel.addRange(newRange)

		return
	}

	const fragment = range.extractContents()
	const wrapper = document.createElement(tag)

	Array.from(fragment.childNodes).forEach(node => {
		if (
			node.nodeType === Node.ELEMENT_NODE &&
			wrappers.includes(node.tagName.toLowerCase())
		) {
			while (node.firstChild) {
				wrapper.appendChild(node.firstChild)
			}
		} else {
			wrapper.appendChild(node)
		}
	})

	range.insertNode(wrapper)

	const newRange = document.createRange()
	newRange.selectNodeContents(wrapper)

	sel.removeAllRanges()
	sel.addRange(newRange)
}
