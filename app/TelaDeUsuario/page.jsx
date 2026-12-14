import Button from "../Componnets/Button";
import Navegacao from "../Componnets/Nav"
//Criando a função que ira ter como retorno o HTML(o visual do site)
export default function TelaDeUsuario(){

    //Dentro do return eu colo as TAGS HTML
    return(
        <>
        <Navegacao></Navegacao>
        <div className="w-100 h-100 bg-rose-700 rounded-md m-30 p-4 flex flex-col gap-10 items-center " >
                <img src="" alt="imagem ainda nao escolhida" />
                <h1>Coloque seu nome:</h1>
                <p>Descriçao biografica</p>
            <Button></Button>


            
        </div>
        </>





    )
}