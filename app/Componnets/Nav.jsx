//crie um componente nav e export ele para as duas telas
//  que temos atualmente
//TAgs: nav, ul, li, button


export default function Navegacao(){
    return(
            //Coloque uma cor no nav e coloque os elemntos no centro do nav


        <nav  className="bg-blue-200 flex justify-center h-20">
            <ul className="  flex justify-center   gap-10 p-10">
                <li className="">Produtos</li>
                <li>Usuario</li>
                <li>Fale conosco</li>
            </ul>
            <button className="rounded-md static left-20">Login</button>
        </nav>
    )
}