import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { SupabaseService } from '../services/supabase.service';

export const canActivate: CanActivateFn = async () => {
  const supa = inject(SupabaseService);
  const router = inject(Router);

  const { data } = await supa.getSession();
  if (data.session) {
    return true;
  } else {
    router.navigateByUrl('/login');
    return false;
  }
};
