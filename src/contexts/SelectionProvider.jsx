import { useState } from 'react'
import { restoreSelection, saveSelection } from '../utils/selection'
import { SelectionContext } from './SelectionContext'

export const SelectionProvider = ({ children }) => {
	const [value, setValue] = useState(null)

	const save = () => {
		setValue(saveSelection())
	}

	const restore = () => {
		restoreSelection(value)

		setValue(null)
	}

	return (
		<SelectionContext.Provider value={{ value, save, restore }}>
			{children}
		</SelectionContext.Provider>
	)
}
