import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentDto } from '../../models/agent.model';
import {AgentService} from '../../services/agent';


@Component({
  selector: 'app-agents-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agents-list.html',
  styleUrls: ['./agents-list.scss']
})
export class AgentsListComponent implements OnInit {
  agents: AgentDto[] = [];
  loading = true;
  error: string | null = null;

  constructor(private agentService: AgentService) {}

  ngOnInit(): void {
    this.agentService.getAgents().subscribe({
      next: (data) => {
        this.agents = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Erreur de chargement des agents';
        this.loading = false;
      }
    });
  }

  isVerified(agent: AgentDto): boolean {
    return !!agent.userInfo?.emailPecVerified;
  }

  statusIsActive(agent: AgentDto): boolean {
    return agent.userInfo?.status === 'ACTIVE';
  }

  prettyRole(role: string): string {
    switch (role) {
      case 'ROLE_USER': return 'User';
      case 'ROLE_MODERATOR': return 'Moderator';
      case 'ROLE_ADMIN': return 'Admin';
      default: return role;
    }
  }
  trackByUserId(index: number, item: AgentDto): string | number {
    return item.userId || index;
  }

  trackByRole(index: number, item: any): string | number {
    return item.name || index;
  }

}
