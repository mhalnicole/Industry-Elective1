import {Link} from 'react-router-dom';

export default function Sidebar(){
	return<><div style={{backgroundColor : "violet", width:'20%'}}>
		<h3>Sidebar</h3>

			<p><Link to = '/app'>Student Information</Link></p>
			<p><Link to = '/todoapp'>To Do List</Link></p>
			<p><Link to = '/cashier'>Cashier Queue</Link></p>
			<p><Link to = '/'>Logout</Link></p>

		</div>
	</>
}