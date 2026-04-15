import { Injectable } from '@angular/core';

export interface Servicio {
  id: number;
  nombre: string;
  descripcion: string;
  descripcionCompleta: string;
  imagen: string;
  categoria: string;
}

@Injectable({
  providedIn: 'root'
})
export class ServiciosService {
  private readonly STORAGE_KEYS = {
    favoritos: 'servihub_favoritos',
    eliminados: 'servihub_eliminados',
    creados: 'servihub_creados'
  };

  private readonly serviciosBase: Servicio[] = [
    {
      id: 1,
      nombre: 'Diseño de Apps',
      descripcion: 'Aplicaciones móviles intuitivas y atractivas que tus usuarios amarán usar todos los días.',
      descripcionCompleta: 'Diseñamos y desarrollamos aplicaciones móviles nativas e híbridas con enfoque en experiencia de usuario, prototipado, interfaz visual, pruebas y publicación.',
      imagen: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80',
      categoria: 'Tecnología'
    },
    {
      id: 2,
      nombre: 'Desarrollo Web',
      descripcion: 'Creamos sitios web modernos, rápidos y adaptables para empresas y emprendimientos.',
      descripcionCompleta: 'Construimos landing pages, sitios corporativos y plataformas web con diseño responsive, buena estructura visual y navegación intuitiva.',
      imagen: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      categoria: 'Tecnología'
    },
    {
      id: 3,
      nombre: 'Marketing Digital',
      descripcion: 'Impulsa tu marca con estrategias enfocadas en visibilidad y conversión.',
      descripcionCompleta: 'Desarrollamos campañas para redes sociales, posicionamiento, anuncios y optimización digital orientada a resultados medibles.',
      imagen: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      categoria: 'Comercial'
    },
    {
      id: 4,
      nombre: 'Capacitación Tecnológica',
      descripcion: 'Programas de formación práctica para estudiantes, empresas y equipos de trabajo.',
      descripcionCompleta: 'Ofrecemos talleres, cursos y mentorías en herramientas digitales, desarrollo web, productividad y transformación tecnológica.',
      imagen: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
      categoria: 'Educativo'
    },
    {
      id: 5,
      nombre: 'Experiencias Turísticas',
      descripcion: 'Descubre experiencias organizadas con enfoque cultural y tecnológico.',
      descripcionCompleta: 'Conectamos a los usuarios con recorridos, actividades y propuestas turísticas organizadas con información clara y visual.',
      imagen: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      categoria: 'Turístico'
    },
    {
      id: 6,
      nombre: 'Consultoría Comercial',
      descripcion: 'Mejora procesos y fortalece tu propuesta de valor con asesoría especializada.',
      descripcionCompleta: 'Brindamos asesoría para optimizar procesos comerciales, ventas, atención al cliente y estrategia empresarial.',
      imagen: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      categoria: 'Comercial'
    }
  ];

  private leerStorage<T>(clave: string, valorPorDefecto: T): T {
    try {
      const dato = localStorage.getItem(clave);
      return dato ? JSON.parse(dato) : valorPorDefecto;
    } catch {
      return valorPorDefecto;
    }
  }

  private guardarStorage(clave: string, valor: unknown): void {
    localStorage.setItem(clave, JSON.stringify(valor));
  }

  obtenerServicios(): Servicio[] {
    const eliminados = this.leerStorage<number[]>(this.STORAGE_KEYS.eliminados, []).map(Number);
    const creados = this.leerStorage<Servicio[]>(this.STORAGE_KEYS.creados, []);

    return [...this.serviciosBase, ...creados].filter(
      (servicio) => !eliminados.includes(Number(servicio.id))
    );
  }

  obtenerServicioPorId(id: number): Servicio | undefined {
    return this.obtenerServicios().find(
      (servicio) => Number(servicio.id) === Number(id)
    );
  }

  obtenerFavoritosIds(): number[] {
    return this.leerStorage<number[]>(this.STORAGE_KEYS.favoritos, []).map(Number);
  }

  obtenerFavoritos(): Servicio[] {
    const favoritosIds = this.obtenerFavoritosIds();
    return this.obtenerServicios().filter((servicio) =>
      favoritosIds.includes(Number(servicio.id))
    );
  }

  esFavorito(id: number): boolean {
    return this.obtenerFavoritosIds().includes(Number(id));
  }

  toggleFavorito(id: number): boolean {
    const favoritos = this.obtenerFavoritosIds();
    const idNumero = Number(id);

    if (favoritos.includes(idNumero)) {
      const actualizados = favoritos.filter((favoritoId) => favoritoId !== idNumero);
      this.guardarStorage(this.STORAGE_KEYS.favoritos, actualizados);
      return false;
    }

    favoritos.push(idNumero);
    this.guardarStorage(this.STORAGE_KEYS.favoritos, favoritos);
    return true;
  }

  eliminarServicio(id: number): void {
    const idNumero = Number(id);

    const creados = this.leerStorage<Servicio[]>(this.STORAGE_KEYS.creados, []);
    const creadosActualizados = creados.filter(
      (servicio) => Number(servicio.id) !== idNumero
    );

    if (creados.length !== creadosActualizados.length) {
      this.guardarStorage(this.STORAGE_KEYS.creados, creadosActualizados);
    } else {
      const eliminados = this.leerStorage<number[]>(this.STORAGE_KEYS.eliminados, []).map(Number);
      if (!eliminados.includes(idNumero)) {
        eliminados.push(idNumero);
        this.guardarStorage(this.STORAGE_KEYS.eliminados, eliminados);
      }
    }

    const favoritos = this.obtenerFavoritosIds().filter(
      (favoritoId) => favoritoId !== idNumero
    );
    this.guardarStorage(this.STORAGE_KEYS.favoritos, favoritos);
  }

  crearServicio(datos: Omit<Servicio, 'id'>): void {
    const creados = this.leerStorage<Servicio[]>(this.STORAGE_KEYS.creados, []);

    const nuevoServicio: Servicio = {
      id: Date.now(),
      ...datos
    };

    creados.push(nuevoServicio);
    this.guardarStorage(this.STORAGE_KEYS.creados, creados);
  }
}