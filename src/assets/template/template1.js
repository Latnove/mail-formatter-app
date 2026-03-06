import styles from '../../components/ui/ContentEditable/ContentEditable.module.css'

export const template1 = {
	title: 'Добро пожаловать',
	template: `
    <h1 style="color:#1F6FEB;">
      Добро пожаловать
    </h1>

    <p>
      Здравствуйте,
      <span style="font-weight:700; color:#7B4FC9;">
        Алексей
      </span>.
    </p>

    <p>
      Мы рады видеть вас среди пользователей сервиса.
    </p>

    <p>
      <span style="background-color:#C6DAFF; color:#1F6FEB;">
        Ваш аккаунт успешно создан.
      </span>
    </p>

    <p>
      <a href="#" class="${styles.anchor}">
        Перейти в личный кабинет
      </a>
    </p>
  `,
}
