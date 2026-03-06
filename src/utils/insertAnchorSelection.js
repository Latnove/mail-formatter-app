import styles from '../components/ui/ContentEditable/ContentEditable.module.css'
import { removeElementWithCopyChilds } from './removeElementWithCopyChilds'

export const insertAnchorSelection = link => {
	const sel = window.getSelection()

	if (!sel.rangeCount) return

	const range = sel.getRangeAt(0)
	let anchor = document.createDocumentFragment()

	if (link) {
		anchor = document.createElement('a')
		anchor.href = link
		anchor.setAttribute('target', '_blank')
		anchor.classList.add(styles.anchor)
	}

	const contents = range.extractContents()
	const childNodes = contents.childNodes

	childNodes.forEach(node => {
		if (node.nodeType === Node.ELEMENT_NODE) {
			const links = node.querySelectorAll('a')

			links.forEach(el => removeElementWithCopyChilds(el))

			if (node.tagName === 'A') {
				removeElementWithCopyChilds(node)
			}
		}
	})

	anchor.appendChild(contents)
	range.insertNode(anchor)
}
