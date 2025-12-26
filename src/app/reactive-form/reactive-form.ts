import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface EmployeeForm {
  name: FormControl<string | null>;
  email: FormControl<string | null>;
  phone: FormControl<string | null>;
  gender: FormControl<string | null>;
  salary: FormControl<number | null>;
}

@Component({
  selector: 'app-reactive-form',
  standalone: true, // ✅ standalone component
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrls: ['./reactive-form.css'],
})
export class ReactiveForm {
  form = new FormGroup<EmployeeForm>({
    name: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@tag97(\.[a-zA-Z]{2,})?$/),
    ]),
    phone: new FormControl(null, [
      Validators.required,
      Validators.pattern('^[6-9]\\d{9}$'),
    ]),
    gender: new FormControl(null, [Validators.required]),
    salary: new FormControl(null, [Validators.required]),
  });

  onSubmit() {
    if (this.form.valid) {
      console.log('Form submitted');
      console.log(this.form.value);

      // ✅ Clear form after submit
      this.form.reset();
    }
  }
}
