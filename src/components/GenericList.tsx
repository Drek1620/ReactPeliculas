import Cargando from "./Cargando";

export default function GenericList<T>(props: GenericListProps<T>){

    if(!props.list){
        return props.loadingUI ? props.loadingUI : <Cargando />;
    }else if(props.list.length === 0){
        return props.emptyListUI ? props.emptyListUI : 'No hay elementos para mostrar';
    }else {
        return props.children;
    }
}

interface GenericListProps<T>{
    list: T[] | undefined;
    children: React.ReactNode;
    emptyListUI?: React.ReactNode;
    loadingUI?: React.ReactNode;
}