import { Routes } from '@angular/router';
import { Results } from './pages/results/results';
import { Dashboard } from './pages/dashboard/dashboard';
import { Survey } from './pages/survey/survey';
import { Admin } from './pages/admin/admin';
import { MultiChart } from './pages/multiChart/multiChart';
import { Login } from './pages/login/login';
import { AuthGuard } from './guards/authGuard';
import { SurveyDetail } from './pages/survey-detail/survey-detail';



export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'admin', component: Admin },
  { path: 'results', component: Results, canActivate: [AuthGuard] },
  { path: 'multiChart', component: MultiChart },
  { path: 'login', component: Login },
  { path: 'survey', component: Survey },
  //{ path: 'surveys', component: SurveyList, canActivate: [AuthGuard] },
  { path: 'surveys/:id', component: SurveyDetail, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'surveys', pathMatch: 'full' },
  { path: '**', redirectTo: 'surveys' },
];
