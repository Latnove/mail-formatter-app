export const saveSelection = function () {
	const sel = window.getSelection()
	if (!sel || sel.rangeCount === 0) return null
	const range = sel.getRangeAt(0)
	return {
		startContainer: range.startContainer,
		startOffset: range.startOffset,
		endContainer: range.endContainer,
		endOffset: range.endOffset,
		range,
	}
}

export const restoreSelection = function (value) {
	if (!value) return
	const sel = window.getSelection()
	if (!sel) return
	const range = document.createRange()
	range.setStart(value.startContainer, value.startOffset)
	range.setEnd(value.endContainer, value.endOffset)
	sel.removeAllRanges()
	sel.addRange(range)
}
