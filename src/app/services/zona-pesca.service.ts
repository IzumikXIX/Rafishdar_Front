import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ZonaPesca } from '../models/rafishdar.models';


@Injectable({ providedIn: 'root' })
export class ZonaPescaService {
  private url = `${environment.apiUrl}/zonas-pesca`;
  constructor(private http: HttpClient) {}

  listar(): Observable<ZonaPesca[]> { return this.http.get<ZonaPesca[]>(this.url); }
  buscarPorId(id: number): Observable<ZonaPesca> { return this.http.get<ZonaPesca>(`${this.url}/${id}`); }
  listarTop3(especieId: number, mes: number): Observable<ZonaPesca[]> {
    const params = new HttpParams().set('mes', String(mes));
    return this.http.get<ZonaPesca[]>(`${this.url}/top3/especie/${especieId}`, { params });
  }
  listarCercanas(distanciaMaxima: number): Observable<ZonaPesca[]> {
    const params = new HttpParams().set('distanciaMaxima', String(distanciaMaxima));
    return this.http.get<ZonaPesca[]>(`${this.url}/cercanas`, { params });
  }
  insertar(zona: ZonaPesca): Observable<ZonaPesca> { return this.http.post<ZonaPesca>(this.url, zona); }
  actualizar(zona: ZonaPesca): Observable<ZonaPesca> {
    if (!zona.id) throw new Error('El ID de la zona de pesca es obligatorio para actualizar.');
    const { id, nombreZona, latitud, longitud, distanciaCostaKm, radioAreaKm } = zona;
    return this.http.put<ZonaPesca>(`${this.url}/${id}`, { nombreZona, latitud, longitud, distanciaCostaKm, radioAreaKm });
  }
  eliminar(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
}
