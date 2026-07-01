import {Routes, Route} from 'react-router-dom';
import CashierQueue from '../cashier/cashierqueue';
import ToDoApp from '../ToDoApp/TodoApp';
import App from '../App';

export default function MainContent(){

	return<> <div style={{backgroundColor : "skyblue",
							width:'80%', height: '100vh'}}>
		<h3>MainContent</h3>

		<Routes>
			<Route path='/app' element={<App/>}/>
			<Route path='/todoapp' element={<ToDoApp/>}/>
			<Route path='/' element='<p>Home</p> <p>Profile</p>'/>
			<Route path='/cashier' element={<CashierQueue/>}/>
		</Routes>
		</div>
	</>
}