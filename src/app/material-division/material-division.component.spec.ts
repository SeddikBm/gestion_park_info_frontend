import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialDivisionComponent } from './material-division.component';

describe('MaterialDivisionComponent', () => {
  let component: MaterialDivisionComponent;
  let fixture: ComponentFixture<MaterialDivisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MaterialDivisionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialDivisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
