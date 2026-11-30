import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { Embarcacion } from '../models/rafishdar.models';


@Injectable({ providedIn: 'root' })
export class EmbarcacionService {
  private url = `${environment.apiUrl}/embarcaciones`;
  constructor(private http: HttpClient) {}

  listarTodas(): Observable<Embarcacion[]> { return this.http.get<Embarcacion[]>(this.url); }
  listarPorUsuario(usuarioId: number): Observable<Embarcacion[]> { return this.http.get<Embarcacion[]>(`${this.url}/usuario/${usuarioId}`); }
  buscarPorId(id: number): Observable<Embarcacion> { return this.http.get<Embarcacion>(`${this.url}/${id}`); }
  existeMatricula(matricula: string): Observable<boolean> { return this.http.get<boolean>(`${this.url}/matricula/${encodeURIComponent(matricula)}/existe`); }
  insertar(embarcacion: Embarcacion): Observable<Embarcacion> { return this.http.post<Embarcacion>(this.url, embarcacion); }
  actualizar(embarcacion: Embarcacion): Observable<Embarcacion> {
    if (!embarcacion.id) return throwError(() => new Error('El ID de la embarcación es obligatorio para actualizar.'));
    const { id, nombre, matricula, capacidadToneladas } = embarcacion;
    return this.http.put<Embarcacion>(`${this.url}/${id}`, { nombre, matricula, capacidadToneladas });
  }
  eliminar(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
}
