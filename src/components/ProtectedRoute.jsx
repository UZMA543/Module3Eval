 import { Navigate} from 'react-router-dom';

 const ProtectedRoute =({ children}) =>{
    const is = localStorage.getItem('isAuthenticated');
    if (!is) {
        return <Navigate to="/Login" replace/>;
    }
    return children;
 }
 export default ProtectedRoute;