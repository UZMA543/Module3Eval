import usestate from 'react-usestateref';

const ResturantCard = ({ resturant }) => {
    const [data, setData, dataRef] = usestate({
        name: resturant.name || '',
        cuisine: resturant.cuisine || '',
        location: resturant.location || ''
    });

    const handleChange = (e) => {
        setData({ ...dataRef.current, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Resturant Data Submitted:', dataRef.current);
    };

    return (
        <div className='resturant-card'>
            <h3>{resturant.name}</h3>
            <p>Cuisine: {resturant.cuisine}</p>
            <p>Location: 
                {resturant.location}</p>
            <form onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label>Name:</label>
                    <input
                        type='text'
                        name='name'
                        value={data.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className='form-group'>
                    <label>Cuisine:</label>
                    <input
                        type='text'
                        name='cuisine'
                        value={data.cuisine}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className='form-group'>
                    <label>Location:</label>
                    <input
                        type='text'
                        name='location'
                        value={data.location}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type='submit'>Update Resturant</button>
            </form>
        </div>
    );
};

export default ResturantCard;