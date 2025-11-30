import {ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {debounceTime} from 'rxjs/operators';
import {MatFormField, MatLabel, MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';
import {MatInput} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-product-filter',
  templateUrl: './product-filter.component.html',
  styleUrls: ['./product-filter.component.scss'],
  standalone: true,
  imports: [
    MatFormField,
    ReactiveFormsModule,
    MatLabel,
    MatSelect,
    MatOption,
    MatButton,
    MatInput,
    MatIcon
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductFilterComponent implements OnInit {
  @Input() categories: string[] = [];
  @Input() initial = {q: '', category: ''};
  @Output() filtersChange = new EventEmitter<{ q: string; category: string; sort?: string }>();

  form: FormGroup;
  private fb = inject(FormBuilder);

  constructor() {
    this.form = this.fb.group({
      q: [''],
      category: [''],
      sort: ['']
    });
  }

  ngOnInit() {
    this.form.patchValue(this.initial);
    this.form.valueChanges.pipe(debounceTime(300)).subscribe(v => this.filtersChange.emit(v));
  }

  clear() {
    this.form.reset({q: '', category: '', sort: ''});
  }
}
