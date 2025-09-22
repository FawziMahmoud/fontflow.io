
import { Routes } from '@angular/router';
import { SplitViewComponent } from '../split-view/split-view.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'split',
    pathMatch: 'full',
  },
  {
    path: 'split',
    component: SplitViewComponent,
  },
  {
    path: 'editor',
    loadChildren: () =>
      import('../editor/editor.routes').then((m) => m.EDITOR_ROUTES),
  },
  {
    path: 'preview',
    loadChildren: () =>
      import('../preview/preview.routes').then((m) => m.PREVIEW_ROUTES),
  },
  {
    path: 'cookie-policy',
    loadChildren: () =>
      import('./cookie-policy-page/cookie-policy-page.routes').then(
        (m) => m.COOKIE_POLICY_ROUTES
      ),
  },
];
