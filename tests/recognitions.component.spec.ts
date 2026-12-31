import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionsComponent } from '../src/app/components/recognitions/recognitions.component';

describe('RecognitionsComponent', () => {
  it('creates', async () => {
    await TestBed.configureTestingModule({ imports: [RecognitionsComponent] }).compileComponents();
    const fixture: ComponentFixture<RecognitionsComponent> = TestBed.createComponent(RecognitionsComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
