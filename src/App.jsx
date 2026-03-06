import { MailForm } from './components/ui/MailForm/MailForm'
import { SelectionProvider } from './contexts/SelectionProvider'
import './templates.css'

function App() {
	return (
		<>
			<SelectionProvider>
				<MailForm />
			</SelectionProvider>
		</>
	)
}

export default App
