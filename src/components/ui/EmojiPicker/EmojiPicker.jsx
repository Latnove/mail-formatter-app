import 'emoji-picker-element'
import { useEffect, useRef } from 'react'

export const EmojiPicker = ({ onSelect, className }) => {
	const pickerRef = useRef(null)

	useEffect(() => {
		const picker = pickerRef.current

		const handleEmojiClick = event => {
			onSelect(event.detail.unicode)
		}

		picker.addEventListener('emoji-click', handleEmojiClick)

		return () => {
			picker.removeEventListener('emoji-click', handleEmojiClick)
		}
	}, [onSelect])

	return (
		<div className={className}>
			<emoji-picker
				ref={pickerRef}
				className={'light'}
				style={{ '--border-radius': '16px' }}
			></emoji-picker>
		</div>
	)
}
