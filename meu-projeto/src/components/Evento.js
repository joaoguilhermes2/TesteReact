/* Eventos onClick, onChange e onSubmit */

function Evento({numero}){

    function meuEvento(){
        console.log(`Opa, fui ativado1 ${numero}`)
    }

    return(
        <div>
            <p>Clique para disparar um evento</p>
            <button onClick={meuEvento}>Ativar!</button>
        </div>
    )
}

export default Evento