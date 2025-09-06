import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonItem, IonLabel, IonInput, IonButton, IonText
} from '@ionic/angular/standalone';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  standalone: true,
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonItem, IonLabel, IonInput, IonButton, IonText],
})
export class RegisterPage {
  loading = false;
  msg = '';
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  // 3 accesos rápidos (debes haber creado estos usuarios en Supabase o se crean al vuelo)
  quickUsers = [
    { email: 'demo1@prueba.com', pass: '123456' },
    { email: 'demo2@prueba.com', pass: '123456' },
    { email: 'demo3@prueba.com', pass: '123456' },
  ];

  constructor(private fb: FormBuilder, private supa: SupabaseService, private router: Router) {}

  get f() { return this.form.controls; }

  async submit() {
    this.msg = ''; this.loading = true;
    if (this.form.invalid) { this.loading = false; return; }
    try {
      await this.supa.signUp(this.f.email.value!, this.f.password.value!);
      this.msg = 'Revisa tu correo para confirmar la cuenta.';
    } catch (e: any) {
      this.msg = e?.message ?? 'No se pudo registrar';
    } finally {
      this.loading = false;
    }
  }

  async quickAccess(u: {email: string; pass: string}) {
    this.msg = ''; this.loading = true;
    try {
      // intenta login; si falla por usuario inexistente, crea y luego entra
      try {
        await this.supa.signIn(u.email, u.pass);
      } catch {
        await this.supa.signUp(u.email, u.pass);
        await this.supa.signIn(u.email, u.pass);
      }
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (e: any) {
      this.msg = e?.message ?? 'No se pudo acceder';
    } finally {
      this.loading = false;
    }
  }
}
