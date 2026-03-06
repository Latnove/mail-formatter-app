export const removeElementWithCopyChilds = el => {
	if (!el || !el.parentNode) return

	const parent = el.parentNode

	Array.from(el.childNodes).forEach(child => {
		parent.insertBefore(child.cloneNode(true), el)
	})

	parent.removeChild(el)
}
