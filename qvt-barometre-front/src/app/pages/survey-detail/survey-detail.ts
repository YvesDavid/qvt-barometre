// src/app/survey-detail.component.ts
import { Component, OnInit }      from '@angular/core';
import { CommonModule }           from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule,
         FormGroup, FormControl, Validators } from '@angular/forms';
import { SurveyService, Survey }  from '../../services/survey.service';
import { AuthGuard }              from '../../guards/authGuard';

@Component({  
  selector: 'app-survey-detail',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  template: `
    <h2>Détail du Survey</h2>
    <div *ngIf="survey">
      <p><strong>Title:</strong> {{ survey.title }}</p>
      <p><strong>Description:</strong> {{ survey.description }}</p>

      <button (click)="editMode = true">✏️ Éditer</button>

      <form *ngIf="editMode" [formGroup]="form" (ngSubmit)="save()">
        <label>
          Titre  
          <input formControlName="title">
        </label>
        <label>
          Description  
          <textarea formControlName="description"></textarea>
        </label>
        <button type="submit" [disabled]="form.invalid">✅ Sauvegarder</button>
        <button type="button" (click)="editMode = false">✖️ Annuler</button>
      </form>
    </div>
    <p *ngIf="!survey">Chargement…</p>
  `
})
export class SurveyDetail implements OnInit {
  survey?: Survey;
  editMode = false;
  form = new FormGroup({
    title:       new FormControl('', Validators.required),
    description: new FormControl('')
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: SurveyService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.svc.get(id).subscribe({
      next: data => {
        this.survey = data;
        this.form.patchValue(data);
      },
      error: () => this.router.navigate(['/surveys'])
    });
  }

  save() {
    if (!this.survey) return;
    const updated: Survey = {
      ...this.survey,
      ...this.form.value
    };
    this.svc.update(updated).subscribe({
      next: res => {
        this.survey = res;
        this.editMode = false;
      },
      error: err => alert('Échec de la mise à jour : ' + err.message)
    });
  }
}
