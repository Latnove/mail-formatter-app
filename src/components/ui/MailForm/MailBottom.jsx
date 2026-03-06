import { useState } from 'react'
import AiSvg from '../../../assets/images/ai-mi-algorithm-svgrepo-com.svg?react'
import BasketSvg from '../../../assets/images/basket-alt-2-svgrepo-com.svg?react'
import EmojiSvg from '../../../assets/images/emoji-funny-circle-svgrepo-com.svg?react'
import FileSvg from '../../../assets/images/file-link-svgrepo-com.svg?react'
import TemplateSvg from '../../../assets/images/license-svgrepo-com.svg?react'
import ReceiptSvg from '../../../assets/images/receipt-alt-1-svgrepo-com.svg?react'
import MoreSvg from '../../../assets/images/three-dots-vertical-svgrepo-com.svg?react'
import { template1, template2, template3 } from '../../../assets/template'
import { CorneredButton } from '../Button/CorneredButton/CorneredButton'
import { IconButtonPlaceholder } from '../Button/IconButtonPlaceholder/IconButtonPlaceholder'
import { SvgWithTextButton } from '../Button/SvgWithTextButton/SvgWithTextButton'
import { EmojiPicker } from '../EmojiPicker/EmojiPicker'
import styles from './MailForm.module.css'

export const MailBottom = ({
	onClean,
	onEmoji,
	onUploadFiles,
	onTemplate,
	onCopyAsHtml,
}) => {
	const [activies, setActivies] = useState({
		emoji: false,
		template: false,
		more: false,
	})

	const handleTemplate = template => {
		updateActivies()
		onTemplate(template)
	}

	const updateActivies = key => {
		setActivies(prev => ({
			...Object.fromEntries(
				Object.entries(prev).map(el => {
					el[1] = el[0] === key ? !el[1] : false

					return el
				}),
			),
		}))
	}

	return (
		<div className={styles.formBottom}>
			<div className={styles.formBottomContainer}>
				<IconButtonPlaceholder
					svg={<BasketSvg />}
					placeholder={'Delete all'}
					onClick={e => {
						e.preventDefault()
						updateActivies()
						onClean()
					}}
				/>

				<IconButtonPlaceholder
					svg={<MoreSvg style={{ width: '14px', height: '14px' }} />}
					placeholder={'More features'}
					onClick={e => {
						e.preventDefault()
						updateActivies('more')
					}}
					className={styles.more}
				>
					{activies.more && (
						<div className={styles.list}>
							<div className={styles.listContainer}>
								<SvgWithTextButton
									onClick={() => {
										updateActivies()
										onCopyAsHtml()
									}}
									svg={<ReceiptSvg className={styles.svg} />}
									className={styles.template}
								>
									Copy as HTML
								</SvgWithTextButton>

								<SvgWithTextButton
									onClick={() => {
										updateActivies()
									}}
									svg={<AiSvg className={styles.svg} />}
									className={styles.template}
								>
									Write with AI
								</SvgWithTextButton>
							</div>
						</div>
					)}
				</IconButtonPlaceholder>

				<IconButtonPlaceholder
					svg={<TemplateSvg />}
					placeholder={'Use template'}
					onClick={e => {
						e.preventDefault()
						updateActivies('template')
					}}
				>
					{activies.template && (
						<div className={styles.list}>
							<div className={styles.listContainer}>
								{[template1, template2, template3].map(el => (
									<SvgWithTextButton
										key={el.title}
										onClick={() => {
											handleTemplate(el.template)
										}}
										className={styles.template}
										svg={<ReceiptSvg className={styles.svg} />}
									>
										{el.title}
									</SvgWithTextButton>
								))}
							</div>
						</div>
					)}
				</IconButtonPlaceholder>

				<IconButtonPlaceholder
					svg={<EmojiSvg />}
					placeholder={'Send emoji'}
					onClick={e => {
						e.preventDefault()
						updateActivies('emoji')
					}}
				>
					{activies.emoji && (
						<EmojiPicker
							className={styles.emoji}
							onSelect={emoji => {
								onEmoji(emoji)
							}}
						/>
					)}
				</IconButtonPlaceholder>

				<IconButtonPlaceholder
					svg={<FileSvg />}
					placeholder={'Upload files'}
					onClick={e => {
						e.preventDefault()
						updateActivies()
						onUploadFiles()
					}}
				/>

				<CorneredButton
					onClick={() => {}}
					isPrimary={true}
					className={styles.sendButton}
				>
					Send now
				</CorneredButton>
			</div>
		</div>
	)
}
