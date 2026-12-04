import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputNumber } from 'primeng/inputnumber';
import { ButtonDirective } from 'primeng/button';
import { JsonPipe } from '@angular/common';

interface Form {
  volume: FormControl<number | null>;
}

@Component({
  imports: [ReactiveFormsModule, FloatLabelModule, InputNumber, ButtonDirective, JsonPipe],
  selector: 'app-root',
  template: `
    <main style="padding: 2rem; max-width: 400px;">
      <h2>PrimeNG InputNumber FloatLabel Reproduction</h2>

      <form [formGroup]="form">
        <p-float-label variant="on">
          <p-input-number inputId="volume" formControlName="volume" fluid />
          <label for="volume">Volume</label>
        </p-float-label>
      </form>

      <div style="display: flex; gap: 1rem; margin-top: 1rem;">
        <button pButton type="button" (click)="populate()">Populate</button>

        <button pButton type="button" (click)="clear()">Clear</button>
      </div>

      <p>Form value: {{ this.form.controls.volume.value | json }}</p>

      <h3>Reproduction Steps</h3>
      <ol>
        <li>Manually delete the value from the input until it is empty.</li>
        <li>
          Observe that the FloatLabel remains floated above the input instead of returning to its
          original position.
        </li>
      </ol>

      <h3>Expected Behavior</h3>
      <p>
        When the input is empty, the FloatLabel should return to its original position inside the
        input.
      </p>

      <h3>Actual Behavior</h3>
      <p>
        After clearing a value populated initially with ngOnInit, the FloatLabel remains floated
        even though the input is empty and the Angular form control value is <code>null</code>.
      </p>
    </main>
  `,
})
export class App implements OnInit {
  private readonly fb = new FormBuilder();

  form!: FormGroup<Form>;

  ngOnInit(): void {
    this.form = this.fb.group<Form>({
      volume: this.fb.control<number | null>(7495),
    });
  }

  populate(): void {
    this.form.patchValue({ volume: 7495 });
  }

  // works as expected
  clear(): void {
    this.form.patchValue({ volume: null });
  }
}
