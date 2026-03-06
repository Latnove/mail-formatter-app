import clsx from 'clsx'
import { wrapExtractedContentToTag } from '../../../utils/wrapExtractedContentToTag'
import { Select } from '../Select/Select'
import styles from './HtmlPicker.module.css'

export const HtmlPicker = ({
	onSelectionChange,
	className,
	defaultValue,
	wrappers,
}) => {
	const findTag = text => {
		return Object.entries(wrappers)
			.filter(([, value]) => value === text)
			.map(el => el[0])?.[0]
	}

	const handleSelect = text => {
		const tag = findTag(text) || null

		if (!tag) return

		wrapExtractedContentToTag(tag, Object.keys(wrappers))
		onSelectionChange()
	}

	return (
		<div className={clsx(className, styles.item)}>
			<Select
				data={Object.values(wrappers)}
				defaultValue={wrappers[defaultValue]}
				onSelect={handleSelect}
				onClick={() => {
					onSelectionChange()
				}}
			/>
		</div>
	)
}
