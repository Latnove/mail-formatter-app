import clsx from 'clsx'
import { useContext, useRef, useState } from 'react'
import imageEmail1Src from '../../../assets/images/email1.png'
import imageEmail2Src from '../../../assets/images/email2.png'
import { SelectionContext } from '../../../contexts/SelectionContext'
import { CircleButton } from '../Button/CircleButton/CircleButton'
import { ContentEditable } from '../ContentEditable/ContentEditable'
import { EditorText } from '../EditorText/EditorText'
import { UploadFile } from '../UploadFile/UploadFile'
import { EmailFormInput } from './EmailFormInput/EmailFormInput'
import { MailBottom } from './MailBottom'
import styles from './MailForm.module.css'

const MAX_TITLE_LENGTH = 80

const emails = [
	{ image: imageEmail1Src, email: 'test@gmail.com' },
	{
		image: imageEmail2Src,
		email: 'test1231@gmail.com',
	},
	{
		image: imageEmail2Src,
		email: 'qweqweq@gmail.com',
	},
	{
		image: imageEmail2Src,
		email: 'gfdgdfgdfg@gmail.com',
	},
]

export const MailForm = () => {
	const [title, setTitle] = useState('')
	const contentEditableRef = useRef(null)
	const [files, setFiles] = useState([])
	const { value: savedSelection, save } = useContext(SelectionContext)

	const handleCleanContentEditable = () => {
		setFiles([])
		contentEditableRef.current.textContent = ''
	}

	const handleEmoji = emoji => {
		const selection = window.getSelection()

		const range = !savedSelection?.range
			? selection.getRangeAt(0)
			: savedSelection.range

		selection.removeAllRanges()
		selection.addRange(range)

		range.deleteContents()

		const textNode = document.createTextNode(emoji)
		range.insertNode(textNode)

		range.setStartAfter(textNode)
		range.collapse(true)

		selection.removeAllRanges()
		selection.addRange(range)
	}

	const handleUploadFiles = () => {
		const input = document.createElement('input')
		input.type = 'file'
		input.multiple = true

		input.onchange = e => {
			setFiles(Array.from(e.target.files))
			console.log(e)
		}

		input.click()
	}

	const handleDeleteFile = file => {
		setFiles(prev => prev.filter(el => el !== file))
	}

	const handleTemplate = template => {
		contentEditableRef.current.innerHTML = template
	}

	const handleCopyAsHtml = async () => {
		const html = contentEditableRef.current.innerHTML

		const blob = new Blob([html], { type: 'text/html' })

		await navigator.clipboard.write([
			new ClipboardItem({
				'text/html': blob,
			}),
		])
	}

	return (
		<form className={styles.form}>
			<div className={styles.formContainer}>
				<div className={styles.top}>
					<CircleButton color={'#FF5C60'} />
					<CircleButton color={'#FAC800'} />
					<CircleButton color={'#35C759'} />
				</div>

				<div className={styles.inputContainer}>
					<EmailFormInput
						className={styles.emailSelect}
						onSelect={() => {}}
						data={emails}
						defaultValue={emails[0]}
					/>
				</div>

				<div className={styles.inputContainer}>
					<input
						name='title'
						className={styles.input}
						maxLength={MAX_TITLE_LENGTH}
						value={title}
						placeholder='Your Title:'
						onChange={e => setTitle(e.target.value)}
						required
					/>

					<div className={styles.leftLength}>
						{MAX_TITLE_LENGTH - title.length}
					</div>
				</div>
			</div>

			<EditorText contentEditableRef={contentEditableRef} />

			<div className={styles.contentEditableContainer}>
				<ContentEditable
					className={styles.contentEditable}
					ref={contentEditableRef}
					onMouseUp={save}
				/>
			</div>

			{files && (
				<div className={clsx(styles.files, styles.formContainer)}>
					<div className={styles.fileList}>
						{files.map(el => (
							<UploadFile key={el.name} file={el} onDelete={handleDeleteFile} />
						))}
					</div>
				</div>
			)}

			<MailBottom
				onClean={handleCleanContentEditable}
				onEmoji={handleEmoji}
				onUploadFiles={handleUploadFiles}
				onTemplate={handleTemplate}
				onCopyAsHtml={handleCopyAsHtml}
			/>
		</form>
	)
}
