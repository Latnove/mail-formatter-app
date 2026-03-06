import styles from '../../components/ui/ContentEditable/ContentEditable.module.css'

export const template2 = {
	title: 'Код подтверждения',
	template: `
    <h2 style="color:#137C6B;">
      Подтверждение операции
    </h2>

    <p>
      Используйте код подтверждения:
    </p>

    <h1>
      <span style="background-color:#BFE4DA; color:#137C6B; font-weight:700;">
        739214
      </span>
    </h1>

    <p style="color:#1F6FEB;">
      Код действует 10 минут.
    </p>

    <p>
      <a href="#" class="${styles.anchor}">
        Подтвердить действие
      </a>
    </p>
  `,
}
