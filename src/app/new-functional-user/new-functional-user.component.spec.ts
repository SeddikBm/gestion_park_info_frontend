import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewFunctionalUserComponent } from './new-functional-user.component';

describe('NewFunctionalUserComponent', () => {
  let component: NewFunctionalUserComponent;
  let fixture: ComponentFixture<NewFunctionalUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewFunctionalUserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewFunctionalUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
