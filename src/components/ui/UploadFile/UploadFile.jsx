import { useState } from 'react'
import DeleteSvg from '../../../assets/images/delete-file-svgrepo-com.svg?react'
import FileSvg from '../../../assets/images/file-check-svgrepo-com.svg?react'
import { formatFileSize } from '../../../utils/formatFileSize'
import styles from './UploadFile.module.css'

export const UploadFile = ({ file, onDelete }) => {
	const [isHover, setIsHover] = useState(false)

	const getFileName = name => {
		name = name.replaceAll(' ', '_')
		if (name.length > 16) {
			const fileExtention = name.split('.').at(-1)
			const lastLength = 5
			return (
				name.slice(0, 16 - lastLength - 4 - fileExtention.length) +
				'...' +
				name.slice(
					name.length - fileExtention.length - 1 - lastLength,
					name.length - fileExtention.length - 1,
				) +
				'.' +
				fileExtention
			)
		}

		return name
	}

	return (
		<div className={styles.file}>
			<button
				className={styles.button}
				onClick={e => {
					e.preventDefault()
					onDelete(file)
				}}
				onMouseOver={() => setIsHover(true)}
				onMouseOut={() => setIsHover(false)}
			>
				{isHover ? (
					<DeleteSvg className={styles.svg} />
				) : (
					<FileSvg className={styles.svg} />
				)}
			</button>
			<span className={styles.name}>{getFileName(file.name)}</span>

			<span className={styles.size}>{formatFileSize(file.size)}</span>
		</div>
	)
}
