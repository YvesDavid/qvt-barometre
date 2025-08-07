
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Survey {
  id?: number;
  title: string | null;
  description?: string | null;
  createdBy?: string;  // IRI de l’utilisateur créateur
}

@Injectable({
  providedIn: 'root'
})
export class SurveyService {
  private readonly API = '/api/surveys';

  constructor(private http: HttpClient) {}

  // (3) Méthodes CRUD exposées en tant qu’Observables

  list(): Observable<Survey[]> {
    return this.http.get<Survey[]>(this.API);
  }

  get(id: number): Observable<Survey> {
    return this.http.get<Survey>(`${this.API}/${id}`);
  }

  create(survey: Survey): Observable<Survey> {
    return this.http.post<Survey>(this.API, survey);
  }

  update(survey: Survey): Observable<Survey> {
    if (!survey.id) {
      throw new Error('SurveyService.update: survey.id est requis');
    }
    return this.http.put<Survey>(`${this.API}/${survey.id}`, survey);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
