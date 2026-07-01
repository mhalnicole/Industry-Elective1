import Sidebar from './Sidebar';
import MainContent from './MainContent';
import {BrowserRouter} from 'react-router-dom';


export default function RoutingActivity(){
	return<><div style={{display:'flex'}}>
		<BrowserRouter>
		<Sidebar/>
		<MainContent/>
		</BrowserRouter>
		</div>
	</>
}