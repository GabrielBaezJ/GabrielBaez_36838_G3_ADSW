import crypto from 'node:crypto';
export class ProductoHoja {
    producto;
    constructor(producto) {
        this.producto = producto;
    }
    getId() {
        return this.producto.id;
    }
    getNombre() {
        return this.producto.nombre;
    }
    listarProductos() {
        return [this.producto];
    }
}
export class CategoriaGrupo {
    categoria;
    children = [];
    constructor(categoria) {
        this.categoria = categoria;
    }
    getId() {
        return this.categoria.id;
    }
    getNombre() {
        return this.categoria.nombre;
    }
    agregar(componente) {
        this.children.push(componente);
    }
    listarProductos() {
        return this.children.flatMap((child) => child.listarProductos());
    }
}
export class CategoriaService {
    db;
    constructor(db) {
        this.db = db;
    }
    construirArbol() {
        const data = this.db.read();
        return data.categorias.map((cat) => {
            const grupo = new CategoriaGrupo(cat);
            for (const prod of data.productos) {
                if (prod.categoriaId === cat.id && prod.activo) {
                    grupo.agregar(new ProductoHoja(prod));
                }
            }
            const productos = grupo.listarProductos();
            return {
                ...cat,
                productosVinculados: productos.length,
                productos,
            };
        });
    }
    crear(nombre, descripcion) {
        const nom = nombre.trim();
        if (!nom)
            throw new Error('El nombre de categoría es obligatorio.');
        const data = this.db.read();
        if (data.categorias.some((c) => c.nombre.toLowerCase() === nom.toLowerCase())) {
            throw new Error('Ya existe una categoría con ese nombre.');
        }
        let created;
        this.db.update((d) => {
            created = { id: `cat-${crypto.randomBytes(4).toString('hex')}`, nombre: nom, descripcion: descripcion.trim(), activa: true };
            d.categorias.push(created);
        });
        return created;
    }
    actualizar(id, input) {
        const data = this.db.read();
        const cat = data.categorias.find((c) => c.id === id);
        if (!cat)
            throw new Error('Categoría no encontrada.');
        if (input.activa === false) {
            const grupo = new CategoriaGrupo(cat);
            data.productos
                .filter((p) => p.categoriaId === id && p.activo)
                .forEach((p) => grupo.agregar(new ProductoHoja(p)));
            const vinculados = grupo.listarProductos();
            if (vinculados.length > 0) {
                throw new Error(`No se puede inactivar la categoría mientras tenga ${vinculados.length} insumo(s) activo(s).`);
            }
        }
        let updated;
        this.db.update((d) => {
            const c = d.categorias.find((x) => x.id === id);
            if (input.nombre?.trim())
                c.nombre = input.nombre.trim();
            if (input.descripcion !== undefined)
                c.descripcion = input.descripcion.trim();
            if (input.activa !== undefined)
                c.activa = Boolean(input.activa);
            updated = { ...c };
        });
        return updated;
    }
}
