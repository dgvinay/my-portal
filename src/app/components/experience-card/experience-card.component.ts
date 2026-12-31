import { NgFor, NgStyle } from '@angular/common';
import { AfterViewChecked, ChangeDetectorRef, Component, ElementRef, Input } from '@angular/core';
import { IWorkExperience } from '../../interfaces/work-experience';

@Component({
  selector: 'app-experience-card',
  standalone: true,
  imports: [NgStyle, NgFor],
  templateUrl: './experience-card.component.html',
  styleUrl: './experience-card.component.css'
})

export class ExperienceCardComponent implements AfterViewChecked {
  vlineHeight = '0px';

  @Input() exp!: IWorkExperience;

  constructor(private elRef: ElementRef, private cdr: ChangeDetectorRef) {}

  ngAfterViewChecked() {
    this.updateVline();
  }

  updateVline() {
    const nativeEl = this.elRef.nativeElement as HTMLElement;
    const endYear = nativeEl.querySelector('.experience-card-end-year') as HTMLElement | null;
    const startYear = nativeEl.querySelector('.experience-card-start-year') as HTMLElement | null;

    if (!endYear || !startYear) {
      if (this.vlineHeight !== '0px') {
        this.vlineHeight = '0px';
        this.cdr.markForCheck();
      }
      return;
    }

    const endYearBottom = endYear.offsetTop + endYear.offsetHeight;
    const startYearTop = startYear.offsetTop;
    const height = Math.max(0, startYearTop - endYearBottom);
    const newHeight = `${Number.isFinite(height) ? height : 0}px`;

    if (this.vlineHeight !== newHeight) {
      this.vlineHeight = newHeight;
      this.cdr.markForCheck();
    }
  }
}
