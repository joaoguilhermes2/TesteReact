import Item from "./Item"

function List(){
    return(
        <> {/* Isso é o 'Fragment' */}
            <h1>Minha Lista</h1>
            <ul>
                <Item marca="Ferrari" />
                <Item marca="Fiat" />
            </ul>
        </>
    )
}

export default List