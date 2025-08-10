import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FunctionalUserComponent } from './functional-user.component';

describe('FunctionalUserComponent', () => {
  let component: FunctionalUserComponent;
  let fixture: ComponentFixture<FunctionalUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FunctionalUserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FunctionalUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
