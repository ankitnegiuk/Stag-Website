import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivacyPolicyWebsiteComponent } from './privacy-policy-website.component';

describe('PrivacyPolicyWebsiteComponent', () => {
  let component: PrivacyPolicyWebsiteComponent;
  let fixture: ComponentFixture<PrivacyPolicyWebsiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivacyPolicyWebsiteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrivacyPolicyWebsiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
