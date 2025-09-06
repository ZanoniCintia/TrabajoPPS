import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular/standalone';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  standalone: true,
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  imports: [CommonModule, IonContent],
})
export class SplashPage implements OnInit {
  constructor(private router: Router, private supa: SupabaseService) {}

  async ngOnInit() {
    // Duración/animación (1.6s). Luego decide a dónde ir.
    setTimeout(async () => {
      const { data } = await this.supa.getSession();
      this.router.navigateByUrl(data.session ? '/home' : '/login', { replaceUrl: true });
    }, 1600);
  }
}
