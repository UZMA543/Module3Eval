 import useEffect, { useState } from 'react';
 
 const Dashboard = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('https://api.example.com/resturants')
            .then(response => response.json())
            .then(data => setData(data))
            .catch(error => console.error('Error fetching data:', error));

    }, []);

    return (
        <div>
            <h1>Dashboard</h1>
            <ul>
                {data.map(item => (
                    <li key={item.id}>{item.name}</li>
                ))}
            </ul>
        </div>
    );
} 

    export default Dashboard;