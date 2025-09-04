import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompatibilityListComponent } from './compatibility-list.component';

describe('CompatibilityListComponent', () => {
  let component: CompatibilityListComponent;
  let fixture: ComponentFixture<CompatibilityListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompatibilityListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompatibilityListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
