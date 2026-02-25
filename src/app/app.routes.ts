import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { Phase1StandaloneComponent } from './components/phase-1-standalone/phase-1-standalone.component';
import { Phase2SignalsComponent } from './components/phase-2-signals/phase-2-signals.component';
import { Phase3ConditionComponent } from './components/phase-3-condition/phase-3-condition.component';
import { Phase4SignalBaseComponent } from './components/phase-4-signal-base/phase-4-signal-base.component';
import { Phase5DependencyComponent } from './components/phase-5-dependency/phase-5-dependency.component';
import { Phase7OptimizationComponent } from './components/phase-7-optimization/phase-7-optimization.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'phase-1', component: Phase1StandaloneComponent },
    { path: 'phase-2', component: Phase2SignalsComponent },
    { path: 'phase-3', component: Phase3ConditionComponent },
    { path: 'phase-4', component: Phase4SignalBaseComponent },
    { path: 'phase-5', component: Phase5DependencyComponent },
    { path : 'phase-7', component: Phase7OptimizationComponent}
];
