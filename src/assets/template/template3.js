import styles from '../../components/ui/ContentEditable/ContentEditable.module.css'

export const template3 = {
	title: 'Специальное предложение',
	template: `
    <h1 style="color:#D1242F;">
      Специальная акция
    </h1>

    <p>
      Только для вас действует персональная скидка.
    </p>

    <h3>
      <span style="background-color:#F5B6B9; color:#D1242F; font-weight:700;">
        Скидка 30% на премиум
      </span>
    </h3>

    <p>
      Предложение действует ограниченное время.
    </p>

    <p>
      <a href="#" class="${styles.anchor}">
        Активировать предложение
      </a>
    </p>
  `,
}
