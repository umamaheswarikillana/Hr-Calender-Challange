import { Routes } from '@angular/router';
import { Login } from './login/login';
import { HrDashboard } from './Hr/hr-dashboard/hr-dashboard';
import { HrTrainings } from './Hr/hr-trainings/hr-trainings';
import { HrManagetrainings } from './Hr/hr-managetrainings/hr-managetrainings';
import { EmplTrainings } from './employee/empl-trainings/empl-trainings';

export const routes: Routes = [
    { path: '', component: Login },

    {
        path: 'hr',
        children: [
            { path: 'dashboard', component: HrDashboard },
            { path: 'trainings', component: HrTrainings },
            { path: 'managetr', component: HrManagetrainings }
        ]
    },

    {
        path: 'employee',component:EmplTrainings
    },

    { path: '**', redirectTo: '' }
];
