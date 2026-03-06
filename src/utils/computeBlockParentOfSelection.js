export const computeBlockParentOfSelection = (node, tags) => {
	while (node && node.nodeType === 3) {
		node = node.parentNode
	}

	while (node) {
		if (node.nodeType === 1 && tags.includes(node.tagName.toLowerCase())) {
			return node
		}
		if (node.hasAttribute?.('contenteditable')) break
		node = node.parentNode
	}

	return null
}
