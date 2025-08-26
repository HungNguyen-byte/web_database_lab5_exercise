import React from "react";

const ListItem = React.memo(({ item, onDelete }) => {
    console.log("Rendering:", item.text);

    return (
        <li>
            {item.text}
            <button onClick={() => onDelete(item.id)}>Delete</button>
        </li>
    );
});

export default ListItem;
