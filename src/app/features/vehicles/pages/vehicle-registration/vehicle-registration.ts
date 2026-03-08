import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-vehicle-registration',
  // IMPORTANTE: Aquí le decimos a Angular que este componente usará condicionales (CommonModule) y formularios reactivos (ReactiveFormsModule)
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehicle-registration.html',
  styleUrl: './vehicle-registration.scss'
})
export class VehicleRegistration {
  // Inyectamos el FormBuilder para crear nuestro formulario de forma limpia
  private fb = inject(FormBuilder);

  // Definimos la estructura del formulario y sus validaciones
  registrationForm: FormGroup = this.fb.group({
    brand: ['', [Validators.required, Validators.minLength(3)]],
    model: ['', Validators.required],
    type: ['Carro', Validators.required],
    mileage: ['', [Validators.required, Validators.min(0)]],
    plate: ['', [Validators.required, this.plateFormatValidator]]
  });

  // Validador Personalizado para el formato de la placa (ej. ABC-123)
  plateFormatValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value as string;
    if (!value) return null;

    // Validamos: 3 letras, guión opcional, 2 o 3 caracteres alfanuméricos
    const isValid = /^[a-zA-Z]{3}-?[0-9a-zA-Z]{2,3}$/.test(value);

    return isValid ? null : { invalidPlate: true };
  }

  // Método que se ejecuta al enviar el formulario
  onSubmit() {
    if (this.registrationForm.valid) {
      console.log('Datos listos para enviar al backend:', this.registrationForm.value);
      alert('Vehículo registrado exitosamente en el sistema.');

      // Reseteamos el formulario y dejamos el select de tipo en "Carro" por defecto
      this.registrationForm.reset({ type: 'Carro' });
    } else {
      // Si el usuario intenta guardar con errores, marcamos todos los campos como "tocados" para que se pinten de rojo
      this.registrationForm.markAllAsTouched();
    }
  }
}
