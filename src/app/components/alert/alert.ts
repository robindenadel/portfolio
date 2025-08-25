import { Component, inject } from '@angular/core';
import { AlertService } from '../../services/alert-service';
import {MatCardModule} from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { NgClass } from '@angular/common';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-alert',
  imports: [MatCardModule, MatIconModule, NgClass, MatIconButton],
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class Alert {
  service: AlertService = inject(AlertService);
}
