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
        <div className="resturant-card">
            <h2>Resturant menu</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Resturant Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={data.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Cuisine:</label>
                    <input
                        type="text"
                        name="cuisine"
                        value={data.cuisine}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Location:</label>
                    <input
                        type="text"
                        name="location"
                        value={data.location}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Update Resturant</button>
            </form>



         
        </div>    );
}

export default ResturantCard;