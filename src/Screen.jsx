import React from 'react';
import Table from "./Table.jsx";
import Button from "./Button.jsx";

function Screen({data}) {
    return (
        <div>
            <Table data={data}></Table>
            <Button></Button>
        </div>
    );
}

export default Screen;