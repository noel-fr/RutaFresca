
import MenuScreen from "../componentes/MenuScreen";

export default function InicioScreen({ navegar }) {

    const opciones = [
        {
            simbolo: "R",
            titulo: "Soy repartidor",
            descripcion: "Gestiona tu ruta y entregas",
            destino: "Repartidor",
        },
        {
            simbolo: "T",
            titulo: "Soy tendero",
            descripcion: "Consulta tu pedido y avisos",
            destino: "Tendero",
        },
        {
            simbolo: "IM",
            titulo: "Importar datos",
            descripcion: "Carga los archivos de intercambio",
            destino: "Importar",
        },
    ];

    const herramientas = [
        {
            simbolo: "ED",
            titulo: "Pruebas de estructuras",
            descripcion: "Verificar pila y cola enlazadas",
            destino: "Pruebas",
        },
        {
            simbolo: "O",
            titulo: "Experimento Big O",
            descripcion: "Analizar la complejidad temporal",
            destino: "BigO",
        },
    ];

    return (
        <MenuScreen
            etiqueta="DISTRIBUCIÓN INTELIGENTE"
            titulo="RutaFresca"
            subtitulo="Conectando negocios y entregas"
            opciones={opciones}
            herramientas={herramientas}
            navegar={navegar}
        />
    );
}
