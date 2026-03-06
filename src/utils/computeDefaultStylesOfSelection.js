export const computeDefaultStylesOfSelection = range => {
	if (!range || range.collapsed) return null

	const styleKeys = [
		'color',
		'backgroundColor',
		'fontWeight',
		'fontStyle',
		'textDecoration',
	]

	const collected = {}
	styleKeys.forEach(k => (collected[k] = []))
	collected.link = []

	const root =
		range.commonAncestorContainer.nodeType === Node.TEXT_NODE
			? range.commonAncestorContainer.parentNode
			: range.commonAncestorContainer

	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null)

	let textNode

	while ((textNode = walker.nextNode())) {
		const startCmp = range.comparePoint(textNode, 0)
		const endCmp = range.comparePoint(textNode, textNode.length)

		if (startCmp > 0 && endCmp > 0) continue
		if (startCmp < 0 && endCmp < 0) continue

		const startOffset =
			textNode === range.startContainer ? range.startOffset : 0

		const endOffset =
			textNode === range.endContainer ? range.endOffset : textNode.length

		const selectedPart = textNode.nodeValue.slice(startOffset, endOffset)

		if (!selectedPart.trim()) continue

		const element = textNode.parentElement
		if (!element) continue

		const computed = window.getComputedStyle(element)

		styleKeys.forEach(key => {
			collected[key].push(computed[key])
		})

		const linkEl = element.closest('a')

		if (linkEl?.getAttribute('href')) {
			collected.link.push(linkEl.getAttribute('href'))
		} else {
			collected.link.push(null)
		}
	}

	const result = {}

	Object.entries(collected).forEach(([key, values]) => {
		if (!values.length) {
			result[key] = null
			return
		}

		const unique = [...new Set(values)]
		result[key] = unique.length === 1 ? unique[0] : null
	})

	return normalizeDefaultStyleValues(result)
}

function normalizeDefaultStyleValues(result) {
	const defaults = {
		backgroundColor: ['rgba(0, 0, 0, 0)', 'transparent'],
		color: ['rgb(0, 0, 0)'],
		fontStyle: ['normal'],
		fontWeight: ['400', 400, 'normal'],
		textDecoration: ['none'],
	}

	const normalized = {}

	Object.entries(result).forEach(([key, value]) => {
		let finalValue = value

		if (defaults[key]?.includes(value)) {
			finalValue = null
		}

		const kebabKey = toKebabCase(key)
		normalized[kebabKey] = finalValue
	})

	return normalized
}

function toKebabCase(str) {
	return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}
