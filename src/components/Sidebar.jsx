import { useState } from "react";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return(
        <div>
            <h1>Add Resturant</h1>
            <button onClick={toggleSidebar}>{isOpen ? 'Close Sidebar' : 'Open Sidebar'}</button>
            {isOpen && (
                <div className="sidebar">
                    <form>
                        <input type="text" placeholder="Restaurant name" />
                        <input type="text" placeholder="Address" />
                        <input type="text" placeholder="type" />
                        <input type="text" placeholder="parking availability" />
                        <button type="submit">Add Restaurant</button>
                    </form>
                </div>
            )}
        </div>

    )
};
export default Sidebar;
    