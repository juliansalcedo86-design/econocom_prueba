import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/service/auth.service';
import { Router } from '@angular/router';

// ✅ Tipado fuerte
interface LoginRequest {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  // ✅ Formulario reactivo
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  // ✅ Getter para facilitar acceso en HTML
  get f() {
    return this.form.controls;
  }

  // ✅ Método login mejorado
  login() {
    this.errorMsg = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched(); // 🔥 muestra errores en UI
      this.errorMsg = 'Completa correctamente los campos';
      return;
    }

    this.loading = true;

    const data: LoginRequest = {
      email: this.form.value.email!,
      password: this.form.value.password!
    };

    this.auth.login(data).subscribe({
      next: (res: any) => {
        this.auth.saveToken(res.token);
        console.log('Token:', res.token);

        this.router.navigate(['/home']);
      },
      error: (err) => {
        if (err.status === 401) {
          this.errorMsg = 'Usuario o contraseña incorrectos';
        } else {
          this.errorMsg = 'Error del servidor';
        }
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}