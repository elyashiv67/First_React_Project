import "./Row.module.css"
function Row({data}) {
    return (
        <>
            <tr >
                <td>{data.movie}</td>
                <td>{data.rating}</td>
                <td>{data.actors.join(" , ")}</td>
            </tr>
        </>
    )

}
export default Row