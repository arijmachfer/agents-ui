import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AgentDto } from '../models/agent.model';

@Injectable({
  providedIn: 'root'
})
export class AgentService {
  private apiUrl = 'http://localhost:8080/api/v1/agents';

  constructor(private http: HttpClient) {}

  getAgents(): Observable<AgentDto[]> {
    return this.http.get<AgentDto[]>(this.apiUrl);
  }
}
