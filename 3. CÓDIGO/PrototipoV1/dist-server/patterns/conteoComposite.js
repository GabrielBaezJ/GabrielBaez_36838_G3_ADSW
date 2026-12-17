function round2(n) {
    return Math.round(n * 100) / 100;
}
export class LineaConteoHoja {
    rawItem;
    producto;
    constructor(rawItem, producto) {
        this.rawItem = rawItem;
        this.producto = producto;
    }
    validar() {
        const errores = [];
        const nombre = this.producto?.nombre || this.rawItem.nombre || this.rawItem.productoId || 'Desconocido';
        const nums = [
            Number(this.rawItem.paquetes || 0),
            Number(this.rawItem.unidades || 0),
            Number(this.rawItem.peq || 0),
            Number(this.rawItem.gr || 0),
            Number(this.rawItem.ingresar || 0),
            Number(this.rawItem.egresar || 0),
        ];
        if (nums.some((n) => Number.isNaN(n) || n < 0)) {
            errores.push(`"${nombre}" contiene cantidades negativas o inválidas.`);
        }
        return { valido: errores.length === 0, errores };
    }
    calcularItemNormalizado() {
        const factor = this.producto?.unidadesPorPaquete || 1;
        const paquetes = Number(this.rawItem.paquetes || 0);
        const unidades = Number(this.rawItem.unidades || 0);
        const peq = Number(this.rawItem.peq || 0);
        const gr = Number(this.rawItem.gr || 0);
        const modo = this.producto?.modoConteo || this.rawItem.modoConteo || 'UNIDAD';
        let cantidadTotal = 0;
        switch (modo) {
            case 'PAQUETE_UNIDAD':
            case 'PAQUETE_BOTELLA':
                cantidadTotal = round2(paquetes * factor + unidades);
                break;
            case 'PORCION_GRAMO':
                cantidadTotal = round2(unidades * factor);
                break;
            case 'CANASTA_PEQ_GR':
                cantidadTotal = round2(peq + gr);
                break;
            default:
                cantidadTotal = round2(unidades);
        }
        return {
            productoId: this.rawItem.productoId,
            nombre: this.producto?.nombre || this.rawItem.nombre || '',
            modoConteo: modo,
            paquetes,
            unidades,
            peq,
            gr,
            cantidadTotal,
            ingresar: Number(this.rawItem.ingresar || 0),
            egresar: Number(this.rawItem.egresar || 0),
        };
    }
}
export class ConteoTurnoGrupo {
    lineas = [];
    agregarLinea(linea) {
        this.lineas.push(linea);
    }
    validar() {
        if (this.lineas.length === 0) {
            return { valido: false, errores: ['El conteo del turno debe contener al menos una línea de producto.'] };
        }
        const errores = [];
        for (const linea of this.lineas) {
            const res = linea.validar();
            if (!res.valido) {
                errores.push(...res.errores);
            }
        }
        return { valido: errores.length === 0, errores };
    }
    obtenerItemsNormalizados() {
        return this.lineas.map((l) => l.calcularItemNormalizado());
    }
}
