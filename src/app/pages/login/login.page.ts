import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonItem, IonLabel, IonInput, IonButton, IonText
} from '@ionic/angular/standalone';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonItem, IonLabel, IonInput, IonButton, IonText
  ],
})
export class LoginPage {
  email = '';
  password = '';
  loading = false;
  errorMsg = '';

  constructor(private supabase: SupabaseService, private router: Router) {}

  async onSubmit() {
    this.loading = true; this.errorMsg = '';
    try {
      await this.supabase.signIn(this.email.trim(), this.password.trim());
      // limpiar inputs
      this.email = '';
      this.password = '';
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (e: any) {
      this.errorMsg = e?.message ?? 'Error al iniciar sesión';
    } finally {
      this.loading = false;
    }
  }

  async accesoRapido() {
    this.loading = true; this.errorMsg = '';
    try {
      await this.supabase.signIn('cintiadanielazanoni@gmail.com', '123456');
      this.email = '';
      this.password = '';
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch {
      this.errorMsg = 'No se pudo acceder rápidamente';
    } finally {
      this.loading = false;
    }
  }
}
